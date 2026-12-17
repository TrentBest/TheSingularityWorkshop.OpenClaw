import test from "node:test";
import assert from "node:assert/strict";
import { isJsonMediaType, parseHostResponse } from "../src/response.js";

test("accepts application/json with optional parameters", () => {
  assert.equal(isJsonMediaType("application/json; charset=utf-8"), true);
});

test("accepts structured application JSON media types", () => {
  assert.equal(isJsonMediaType("application/problem+json"), true);
});

test("accepts valid vendor structured-suffix JSON media types", () => {
  assert.equal(isJsonMediaType("application/vnd.workshop.capability+json"), true);
});

test("accepts valid quoted media-type parameters including semicolons", () => {
  assert.equal(isJsonMediaType('application/json; profile="https://example.test/a;b"; charset=utf-8'), true);
  assert.equal(isJsonMediaType(" application/json " + String.fromCharCode(9) + "; charset = utf-8 "), true);
});

test("rejects malformed media-type parameters and trailing separators", () => {
  for (const header of [
    "application/json;",
    "application/json; charset",
    "application/json; =utf-8",
    "application/json; charset=",
    'application/json; profile="unterminated',
    'application/json; profile="bad' + String.fromCharCode(1) + 'value"',
    "application/json, text/plain"
  ]) {
    assert.equal(isJsonMediaType(header), false, header);
  }
});

test("rejects non-JSON, malformed, and missing media types", () => {
  assert.equal(isJsonMediaType("text/json"), false);
  assert.equal(isJsonMediaType("text/plain"), false);
  assert.equal(isJsonMediaType("application/+json"), false);
  assert.equal(isJsonMediaType("application/foo bar+json"), false);
  assert.equal(isJsonMediaType(null), false);
});

test("parses valid host JSON objects without reshaping them", () => {
  const outcome = { status: "rejected", error: { code: "NOT_ALLOWED" } };
  assert.deepEqual(parseHostResponse(JSON.stringify(outcome)), outcome);
});

test("rejects empty, malformed, null, scalar, and array host bodies", () => {
  const expected = {
    status: "failed",
    error: {
      code: "INVALID_HOST_RESPONSE",
      message: "The host returned an empty, invalid, or non-object JSON response."
    }
  };
  for (const raw of ["", "{not-json", "null", "42", "\"text\"", "[]"]) {
    assert.deepEqual(parseHostResponse(raw), expected, raw);
  }
});
