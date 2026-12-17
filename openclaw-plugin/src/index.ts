import { Type } from "typebox";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";

const MAX_REQUEST_BYTES = 64 * 1024;
const MAX_RESPONSE_BYTES = 256 * 1024;
const REQUEST_TIMEOUT_MS = 15_000;

type HostOutcome = {
  status: "succeeded" | "rejected" | "failed";
  capabilityId?: string;
  result?: unknown;
  error?: { code: string; message: string };
  evidence?: unknown;
};

function jsonText(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

function configuredHost(): { endpoint: URL; token: string } | null {
  const endpointValue = process.env.WORKSHOP_CAPABILITY_ENDPOINT;
  const token = process.env.WORKSHOP_CAPABILITY_TOKEN;
  if (!endpointValue || !token) return null;

  try {
    const endpoint = new URL(endpointValue);
    const localHost = endpoint.hostname === "localhost"
      || endpoint.hostname === "127.0.0.1"
      || endpoint.hostname === "[::1]";
    if (endpoint.protocol !== "https:" && !(endpoint.protocol === "http:" && localHost)) {
      return null;
    }
    if (endpoint.username || endpoint.password || endpoint.hash) return null;
    return { endpoint, token };
  } catch {
    return null;
  }
}

async function readBounded(response: Response): Promise<string> {
  const declaredLength = Number(response.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_RESPONSE_BYTES) {
    throw new Error("Host response exceeded the configured size limit.");
  }

  if (!response.body) return "";
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_RESPONSE_BYTES) {
        await reader.cancel();
        throw new Error("Host response exceeded the configured size limit.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export default definePluginEntry({
  id: "workshop-capabilities",
  name: "The Singularity Workshop Capabilities",
  description: "Request a host-authorized Workshop capability and return its structured outcome.",
  register(api) {
    api.registerTool({
      name: "workshop_invoke",
      label: "Workshop capability",
      description:
        "Request one Workshop capability by its registered identifier. The trusted Workshop host—not the agent—validates and authorizes the request. Only invoke capabilities that are relevant to the user's task.",
      parameters: Type.Object({
        capabilityId: Type.String({ minLength: 1, maxLength: 128 }),
        input: Type.Record(Type.String(), Type.Unknown()),
      }, { additionalProperties: false }),
      async execute(_toolCallId, params) {
        const host = configuredHost();
        if (!host) {
          const outcome = {
            status: "unavailable",
            error: {
              code: "HOST_CONFIGURATION_MISSING",
              message: "The operator must configure a secure Workshop capability endpoint and token."
            }
          };
          return { content: [{ type: "text", text: jsonText(outcome) }], details: outcome };
        }

        const requestBody = JSON.stringify({
          contractVersion: "1",
          capabilityId: params.capabilityId,
          input: params.input
        });

        if (new TextEncoder().encode(requestBody).byteLength > MAX_REQUEST_BYTES) {
          const outcome = {
            status: "rejected",
            error: { code: "REQUEST_TOO_LARGE", message: "The capability request exceeds the size limit." }
          };
          return { content: [{ type: "text", text: jsonText(outcome) }], details: outcome };
        }

        try {
          const response = await fetch(host.endpoint, {
            method: "POST",
            headers: {
              "authorization": `Bearer ${host.token}`,
              "content-type": "application/json",
              "accept": "application/json"
            },
            body: requestBody,
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
            redirect: "error"
          });

          const mediaType = response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
          const isJson = mediaType === "application/json"
            || (mediaType?.startsWith("application/") === true && mediaType.endsWith("+json"));
          if (!isJson) {
            throw new Error("Host response did not declare a JSON media type.");
          }

          const raw = await readBounded(response);
          let hostBody: unknown;
          try {
            if (!raw) throw new Error("Empty host response.");
            hostBody = JSON.parse(raw);
          } catch {
            hostBody = {
              status: "failed",
              error: { code: "INVALID_HOST_RESPONSE", message: "The host returned an empty or invalid JSON response." }
            };
          }

          const outcome = response.ok
            ? hostBody
            : {
                status: "failed",
                httpStatus: response.status,
                hostOutcome: hostBody
              };

          return {
            content: [{ type: "text", text: jsonText(outcome) }],
            details: outcome
          };
        } catch (error) {
          const outcome: HostOutcome = {
            status: "failed",
            error: {
              code: "HOST_REQUEST_FAILED",
              message: error instanceof Error && error.name === "TimeoutError"
                ? "The host request timed out."
                : "The host request could not be completed. Check the operator-managed host configuration and service health."
            }
          };
          return { content: [{ type: "text", text: jsonText(outcome) }], details: outcome };
        }
      }
    });
  }
});
