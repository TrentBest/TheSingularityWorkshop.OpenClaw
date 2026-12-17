export function isJsonMediaType(header) {
  const mediaType = header?.split(";")[0]?.trim().toLowerCase();
  return mediaType === "application/json"
    || (typeof mediaType === "string"
      && /^application\/[!#$%&'*+.^_`|~0-9a-z-]+\+json$/i.test(mediaType));
}

export function parseHostResponse(raw) {
  try {
    if (!raw) throw new Error("Empty host response.");
    const parsed = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Host response must be a JSON object.");
    }
    return parsed;
  } catch {
    return {
      status: "failed",
      error: {
        code: "INVALID_HOST_RESPONSE",
        message: "The host returned an empty, invalid, or non-object JSON response."
      }
    };
  }
}
