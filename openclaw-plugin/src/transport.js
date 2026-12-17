import { isJsonMediaType, parseHostResponse } from "./response.js";

const MAX_REQUEST_BYTES = 64 * 1024;
const MAX_RESPONSE_BYTES = 256 * 1024;
const REQUEST_TIMEOUT_MS = 15_000;

class ResponseTooLargeError extends Error {}
class InvalidHostEncodingError extends Error {}

async function cancelBody(body) {
  if (body) await body.cancel().catch(() => {});
}

function jsonText(value) {
  return JSON.stringify(value, null, 2);
}

async function readBounded(response) {
  const declaredLength = Number(response.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_RESPONSE_BYTES) {
    await cancelBody(response.body);
    throw new ResponseTooLargeError("Host response exceeded the configured size limit.");
  }

  if (!response.body) return "";
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_RESPONSE_BYTES) {
        await reader.cancel().catch(() => {});
        throw new ResponseTooLargeError("Host response exceeded the configured size limit.");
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
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new InvalidHostEncodingError("Host response was not valid UTF-8.");
  }
}

function failed(code, message) {
  return { status: "failed", error: { code, message } };
}

export async function invokeConfiguredHost({ endpoint, token, capabilityId, input, fetchImpl = fetch }) {
  let requestBody;
  try {
    requestBody = JSON.stringify({
      contractVersion: "1",
      capabilityId,
      input
    });
  } catch {
    return {
      status: "rejected",
      error: { code: "INVALID_REQUEST", message: "The capability request could not be serialized as JSON." }
    };
  }

  if (typeof requestBody !== "string") {
    return {
      status: "rejected",
      error: { code: "INVALID_REQUEST", message: "The capability request could not be serialized as JSON." }
    };
  }

  if (new TextEncoder().encode(requestBody).byteLength > MAX_REQUEST_BYTES) {
    return {
      status: "rejected",
      error: { code: "REQUEST_TOO_LARGE", message: "The capability request exceeds the size limit." }
    };
  }

  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
        accept: "application/json"
      },
      body: requestBody,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      redirect: "error"
    });

    if (!isJsonMediaType(response.headers.get("content-type"))) {
      await cancelBody(response.body);
      return failed("INVALID_HOST_RESPONSE", "The host response did not declare a JSON media type.");
    }

    const hostBody = parseHostResponse(await readBounded(response));
    return response.ok
      ? hostBody
      : { status: "failed", httpStatus: response.status, hostOutcome: hostBody };
  } catch (error) {
    if (error instanceof ResponseTooLargeError) {
      return failed("HOST_RESPONSE_TOO_LARGE", "The host response exceeded the configured size limit.");
    }
    if (error instanceof InvalidHostEncodingError) {
      return failed("INVALID_HOST_RESPONSE", "The host response was not valid UTF-8 JSON.");
    }
    return error instanceof Error && error.name === "TimeoutError"
      ? failed("HOST_REQUEST_TIMEOUT", "The host request timed out.")
      : failed("HOST_REQUEST_FAILED", "The host request could not be completed. Check the operator-managed host configuration and service health.");
  }
}
