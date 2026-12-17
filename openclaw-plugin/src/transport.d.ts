export declare function invokeConfiguredHost(options: {
  endpoint: URL;
  token: string;
  capabilityId: string;
  input: Record<string, unknown>;
  fetchImpl?: typeof fetch;
}): Promise<unknown>;
