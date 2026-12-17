export function isJsonMediaType(header) {
  const mediaType = header?.split(";")[0]?.trim().toLowerCase();
  return mediaType === "application/json"
    || (mediaType?.startsWith("application/") === true && mediaType.endsWith("+json"));
}

export function parseHostResponse(raw) {
  try {
    if (!raw) throw new Error("Empty host response.");
    return JSON.parse(raw);
  } catch {
    return {
      status: "failed",
      error: {
        code: "INVALID_HOST_RESPONSE",
        message: "The host returned an empty or invalid JSON response."
      }
    };
  }
}
