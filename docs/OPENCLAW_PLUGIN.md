# OpenClaw plugin adapter

## What

The `openclaw-plugin/` directory contains the first runtime-specific adapter: a native OpenClaw plugin that registers one agent tool, `workshop_invoke`. OpenClaw's plugin SDK is the supported extension surface for adding agent tools without modifying OpenClaw core.

The adapter is intentionally small. It transports a capability request to an operator-configured Workshop host. It does not implement domain capabilities, decide user permissions, or claim that a host operation succeeded independently of the host response.

## Why

A native tool makes Workshop capabilities discoverable to an OpenClaw agent while preserving the Workshop's domain ownership. The tool is not a general-purpose HTTP client: the destination and credential are supplied by the operator through the plugin process environment, not by model-controlled arguments.

## How

### Runtime configuration

Set these environment variables in the OpenClaw Gateway process environment:

- `WORKSHOP_CAPABILITY_ENDPOINT` — fixed HTTPS endpoint for the trusted Workshop host. Plain HTTP is accepted only for loopback development.
- `WORKSHOP_CAPABILITY_TOKEN` — bearer credential issued and validated by that host.

Do not place credentials in prompts, tool arguments, source files, or committed configuration. Use the deployment's secret-management mechanism to inject the token.

The adapter rejects missing configuration, non-HTTPS remote endpoints, URL user-info/fragments, redirects, oversized requests/responses, and requests exceeding its timeout. Endpoint parsing and the HTTPS/loopback-only HTTP policy are extracted into a pure helper and covered by focused unit tests. Host responses must declare `application/json` or an `application/*+json` media type and contain valid UTF-8 JSON objects; empty, malformed, `null`, scalar, and array JSON payloads are surfaced as invalid-host-response outcomes.

### Request contract

The adapter sends JSON with contract version `1`:

```json
{
  "contractVersion": "1",
  "capabilityId": "operator-registered-capability",
  "input": {
    "example": "untrusted agent-proposed input"
  }
}
```

The host must treat every field as untrusted. It must authenticate the caller, resolve the capability from its own registry, validate the input against that capability's schema, make the authorization decision, enforce execution policy, and return the authoritative outcome. The agent cannot add capabilities or grant permissions by changing this request.

### Response behavior

The adapter returns the host's JSON response as tool text and structured details. A non-success HTTP response is represented as a failed tool outcome with its HTTP status and parsed host body. Missing configuration, non-JSON or invalid host responses, transport errors, timeout, and size-limit violations are surfaced as failures. Transport failure text is deliberately generic (with a distinct timeout message) so low-level exception details and potentially sensitive endpoint information are not reflected to the agent.

The host response schema is deliberately not frozen here. It must be agreed with the actual host owner before the first end-to-end acceptance proof; the adapter must not invent evidence identifiers or claim a success the host did not report.

### Current host-side candidate

Read [Host discovery](HOST_DISCOVERY.md) before configuring this adapter. ServerApp currently provides useful OIDC and Profiles-binding infrastructure, but its HTTP listener does not yet expose the generic capability invocation endpoint expected by this plugin. Do not point `WORKSHOP_CAPABILITY_ENDPOINT` at `/health/live` or the CiAi artifact-notice route; neither is a capability execution endpoint.

### OpenClaw compatibility

OpenClaw documents native plugins as manifest plus runtime module, with tool ownership declared in `contracts.tools`. Its plugin API is experimental. This package therefore pins a concrete development SDK baseline and must be tested against the exact OpenClaw Gateway version used for the acceptance proof. Update compatibility only after that proof passes.

## See it in a minute

The plugin source establishes tool registration and bounded outbound request behavior. The latest plugin-validation run [#49965594014](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49965594014) completed successfully against source commit `778b02a266c4843e0972cf82f543d7985fc695a54c4516fce6d67379bf0f2614`, passing the TypeScript check and focused Node tests for JSON media types, valid/invalid response payloads, and operator endpoint policy. Subsequent commits updated documentation only. This is compile-time and unit-test evidence only, not live Gateway verification. It is not yet a demonstrated live integration: no Workshop host endpoint, credential, OpenClaw Gateway, or end-to-end test environment has been connected in this repository.

## Choose your next step

- Implement or identify the authenticated Workshop host endpoint and freeze its request/response contract.
- The focused response and endpoint-policy tests run in CI with `npm test`; expand coverage to request bounds, timeout, and host denials as those seams are extracted.
- Commit an npm lockfile so CI dependency installation is reproducible.
- Run OpenClaw's runtime inspection against a pinned Gateway and prove the tool is registered.
- Complete a host-backed success and denied-request demonstration before calling the integration operational.


## Transport test coverage

The Node test suite exercises the actual transport implementation with injected fetch responses: versioned request body and operator bearer header, redirect rejection configuration, request-size rejection before network I/O, non-JSON response rejection, declared oversized response rejection, structured non-success host outcomes, timeout normalization, and sanitized transport failures. These are adapter-level tests, not a substitute for host-backed authorization or end-to-end Gateway acceptance tests.
