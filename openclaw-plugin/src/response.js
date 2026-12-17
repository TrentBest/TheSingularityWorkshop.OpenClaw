const TOKEN = /^[!#$%&'*+.^_\`|~0-9a-z-]$/i;

function skipWhitespace(value, index) {
  while (value[index] === " " || value[index] === "\t") index++;
  return index;
}

function readToken(value, index) {
  const start = index;
  while (index < value.length && TOKEN.test(value[index])) index++;
  return { value: value.slice(start, index), index };
}

function readQuotedString(value, index) {
  index++;
  while (index < value.length) {
    const code = value.charCodeAt(index);
    if (value[index] === '"') return index + 1;
    if (value[index] === "\\") {
      index++;
      if (index >= value.length) return -1;
      const escaped = value.charCodeAt(index);
      if (!(escaped === 9 || (escaped >= 32 && escaped <= 126) || (escaped >= 128 && escaped <= 255))) return -1;
      index++;
      continue;
    }
    const valid = code === 9 || code === 32 || code === 33
      || (code >= 35 && code <= 91)
      || (code >= 93 && code <= 126)
      || (code >= 128 && code <= 255);
    if (!valid) return -1;
    index++;
  }
  return -1;
}

export function isJsonMediaType(header) {
  if (typeof header !== "string" || header.length === 0) return false;

  let index = skipWhitespace(header, 0);
  const type = readToken(header, index);
  if (!type.value || header[type.index] !== "/") return false;
  const subtype = readToken(header, type.index + 1);
  if (!subtype.value) return false;

  const normalizedSubtype = subtype.value.toLowerCase();
  const mediaTypeIsJson = type.value.toLowerCase() === "application"
    && (normalizedSubtype === "json"
      || (normalizedSubtype.endsWith("+json") && normalizedSubtype.length > 5));

  index = skipWhitespace(header, subtype.index);
  while (index < header.length) {
    if (header[index] !== ";") return false;
    index = skipWhitespace(header, index + 1);

    const parameter = readToken(header, index);
    if (!parameter.value) return false;
    index = skipWhitespace(header, parameter.index);
    if (header[index] !== "=") return false;
    index = skipWhitespace(header, index + 1);

    if (header[index] === '"') {
      index = readQuotedString(header, index);
      if (index < 0) return false;
    } else {
      const parameterValue = readToken(header, index);
      if (!parameterValue.value) return false;
      index = parameterValue.index;
    }
    index = skipWhitespace(header, index);
  }

  return mediaTypeIsJson;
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
