export function parseConfiguredEndpoint(endpointValue, token) {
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
    return endpoint;
  } catch {
    return null;
  }
}
