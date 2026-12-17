import { Type } from "typebox";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { invokeConfiguredHost } from "./transport.js";
import { parseConfiguredEndpoint } from "./security.js";

function jsonText(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

function configuredHost(): { endpoint: URL; token: string } | null {
  const endpointValue = process.env.WORKSHOP_CAPABILITY_ENDPOINT;
  const token = process.env.WORKSHOP_CAPABILITY_TOKEN;
  const endpoint = parseConfiguredEndpoint(endpointValue, token);
  return endpoint && token ? { endpoint, token } : null;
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

        const outcome = await invokeConfiguredHost({
          endpoint: host.endpoint,
          token: host.token,
          capabilityId: params.capabilityId,
          input: params.input
        });

        return {
          content: [{ type: "text", text: jsonText(outcome) }],
          details: outcome
        };
      }
    });
  }
});
