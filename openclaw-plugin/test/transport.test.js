import test from "node:test";
import assert from "node:assert/strict";
import { invokeConfiguredHost } from "../src/transport.js";

const endpoint = new URL("https://workshop.example/capabilities");
const base = {
  endpoint,
  token: "operator-secret",
  capabilityId: "profiles.describe",
  input: { profileId: "profile-123" }
};

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...headers }
  });
}

test("sends the versioned request to the fixed endpoint with operator bearer token", async () => {
  let observed;
  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async (url, init) => {
      observed = { url, init };
      return jsonResponse({ status: "succeeded", result: { label: "Example" } });
    }
  });

  assert.deepEqual(observed.url, endpoint);
  assert.equal(observed.init.method, "POST");
  assert.equal(observed.init.headers.authorization, "Bearer operator-secret");
  assert.equal(observed.init.headers["content-type"], "application/json");
  assert.equal(observed.init.headers.accept, "application/json");
  assert.equal(observed.init.redirect, "error");
  assert.deepEqual(JSON.parse(observed.init.body), {
    contractVersion: "1",
    capabilityId: "profiles.describe",
    input: { profileId: "profile-123" }
  });
  assert.deepEqual(outcome, { status: "succeeded", result: { label: "Example" } });
});


test("rejects non-serializable input without throwing or making a network call", async () => {
  const circular = {};
  circular.self = circular;
  let called = false;

  for (const input of [circular, { amount: 1n }]) {
    const outcome = await invokeConfiguredHost({
      ...base,
      input,
      fetchImpl: async () => { called = true; throw new Error("must not run"); }
    });

    assert.deepEqual(outcome, {
      status: "rejected",
      error: {
        code: "INVALID_REQUEST",
        message: "The capability request could not be serialized as JSON."
      }
    });
  }

  assert.equal(called, false);
});

test("rejects oversized requests before making a network call", async () => {
  let called = false;
  const outcome = await invokeConfiguredHost({
    ...base,
    input: { payload: "x".repeat(70 * 1024) },
    fetchImpl: async () => { called = true; throw new Error("must not run"); }
  });

  assert.equal(called, false);
  assert.deepEqual(outcome, {
    status: "rejected",
    error: { code: "REQUEST_TOO_LARGE", message: "The capability request exceeds the size limit." }
  });
});

test("rejects non-JSON host responses and cancels their bodies", async () => {
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode("not json"));
    },
    cancel() {
      cancelled = true;
    }
  });
  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => new Response(body, {
      headers: { "content-type": "text/plain" }
    })
  });
  assert.equal(cancelled, true);
  assert.deepEqual(outcome, {
    status: "failed",
    error: { code: "INVALID_HOST_RESPONSE", message: "The host response did not declare a JSON media type." }
  });
});

test("fails closed for malformed host JSON", async () => {
  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => new Response("{bad", {
      headers: { "content-type": "application/json" }
    })
  });
  assert.deepEqual(outcome, {
    status: "failed",
    error: {
      code: "INVALID_HOST_RESPONSE",
      message: "The host returned an empty, invalid, or non-object JSON response."
    }
  });
});

test("preserves structured host denial on non-success HTTP status", async () => {
  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => jsonResponse({
      status: "rejected",
      error: { code: "CAPABILITY_NOT_AUTHORIZED" }
    }, 403)
  });
  assert.deepEqual(outcome, {
    status: "failed",
    httpStatus: 403,
    hostOutcome: {
      status: "rejected",
      error: { code: "CAPABILITY_NOT_AUTHORIZED" }
    }
  });
});

test("preserves a host authorization denial returned with HTTP success", async () => {
  const denial = {
    status: "rejected",
    error: {
      code: "CAPABILITY_NOT_AUTHORIZED",
      message: "The authenticated Gateway principal is not allowed to invoke this capability."
    },
    evidence: { decisionId: "host-decision-fixture-001" }
  };
  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => jsonResponse(denial, 200)
  });

  assert.deepEqual(outcome, denial);
});

test("rejects declared oversized responses and cancels their bodies", async () => {
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode("{}"));
    },
    cancel() {
      cancelled = true;
    }
  });
  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => new Response(body, {
      headers: {
        "content-type": "application/json",
        "content-length": String(300 * 1024)
      }
    })
  });
  assert.equal(cancelled, true);
  assert.equal(outcome.status, "failed");
  assert.equal(outcome.error.code, "HOST_RESPONSE_TOO_LARGE");
});

test("sanitizes transport errors and distinguishes timeouts", async () => {
  const networkFailure = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => { throw new Error("private endpoint details"); }
  });
  assert.equal(networkFailure.error.code, "HOST_REQUEST_FAILED");
  assert.equal(networkFailure.error.message.includes("private endpoint"), false);

  const timeout = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => { const error = new Error("deadline"); error.name = "TimeoutError"; throw error; }
  });
  assert.equal(timeout.error.code, "HOST_REQUEST_TIMEOUT");
});

test("cancels a streamed response when its actual bytes exceed the limit", async () => {
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(200 * 1024));
      controller.enqueue(new Uint8Array(100 * 1024));
    },
    cancel() {
      cancelled = true;
    }
  });

  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => new Response(body, {
      headers: { "content-type": "application/json" }
    })
  });

  assert.equal(cancelled, true);
  assert.deepEqual(outcome, {
    status: "failed",
    error: {
      code: "HOST_RESPONSE_TOO_LARGE",
      message: "The host response exceeded the configured size limit."
    }
  });
});

test("rejects invalid UTF-8 host response bytes distinctly", async () => {
  const outcome = await invokeConfiguredHost({
    ...base,
    fetchImpl: async () => new Response(new Uint8Array([0xff, 0xfe]), {
      headers: { "content-type": "application/json" }
    })
  });

  assert.deepEqual(outcome, {
    status: "failed",
    error: {
      code: "INVALID_HOST_RESPONSE",
      message: "The host response was not valid UTF-8 JSON."
    }
  });
});
