import test from "node:test";
import assert from "node:assert/strict";
import { isJsonMediaType, parseHostResponse } from "../src/response.js";

test("accepts application/json with optional parameters", () => {
  assert.equal(isJsonMediaType("application/json; charset=utf-8"), true);
});

test("accepts structured application JSON media types", () => {
  assert.equal(isJsonMediaType("application/problem+json"), true);
});

test("rejects non-JSON and missing media types", () => {
  assert.equal(isJsonMediaType("text/json"), false);
  assert.equal(isJsonMediaType("text/plain"), false);
  assert.equal(isJsonMediaType(null), false);
});

test("parses valid host JSON without reshaping it", () => {
  const outcome = { status: "rejected", error: { code: "NOT_ALLOWED" } };
  assert.deepEqual(parseHostResponse(JSON.stringify(outcome)), outcome);
});

test("converts empty and malformed host bodies into explicit failures", () => {
  for (const raw of ["", "{not-json"]) {
    assert.deepEqual(parseHostResponse(raw), {
      status: "failed",
      error: {
        code: "INVALID_HOST_RESPONSE",
        message: "The host returned an empty or invalid JSON response."
      }
    });
  }
});
