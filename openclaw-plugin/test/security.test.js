import test from "node:test";
import assert from "node:assert/strict";
import { parseConfiguredEndpoint } from "../src/security.js";

test("requires both operator-managed endpoint and token", () => {
  assert.equal(parseConfiguredEndpoint(undefined, "secret"), null);
  assert.equal(parseConfiguredEndpoint("https://host.example/capabilities", undefined), null);
  assert.equal(parseConfiguredEndpoint("", "secret"), null);
});

test("accepts HTTPS remote endpoints", () => {
  const endpoint = parseConfiguredEndpoint("https://host.example/capabilities", "secret");
  assert.equal(endpoint?.href, "https://host.example/capabilities");
});

test("accepts RFC 6750 bearer-token characters and padding", () => {
  for (const token of ["secret", "abc.DEF_123-~+/=="]) {
    assert.ok(parseConfiguredEndpoint("https://host.example/capabilities", token));
  }
});

test("rejects blank or unsafe bearer tokens before configuration is accepted", () => {
  for (const token of [
    "",
    " ",
    "secret with spaces",
    "secret" + String.fromCharCode(9) + "value",
    "secret" + String.fromCharCode(13, 10) + "Injected: true",
    "secret:colon",
    "token" + String.fromCharCode(0),
    "tökén"
  ]) {
    assert.equal(parseConfiguredEndpoint("https://host.example/capabilities", token), null);
  }
});

test("accepts HTTP only for explicit loopback development hosts", () => {
  for (const host of ["localhost", "127.0.0.1", "[::1]"]) {
    assert.ok(parseConfiguredEndpoint(`http://${host}:8080/capabilities`, "secret"));
  }
  assert.equal(parseConfiguredEndpoint("http://192.168.1.10/capabilities", "secret"), null);
});

test("rejects unsafe schemes, URL credentials, and fragments", () => {
  for (const value of [
    "ftp://host.example/capabilities",
    "file:///etc/passwd",
    "http://host.example/capabilities",
    "https://user:password@host.example/capabilities",
    "https://host.example/capabilities#fragment"
  ]) {
    assert.equal(parseConfiguredEndpoint(value, "secret"), null, value);
  }
});
