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

The adapter rejects missing configuration, malformed bearer-token syntax (including whitespace and header-control characters), non-HTTPS remote endpoints, URL user-info/fragments, redirects, oversized requests/responses, requests exceeding its timeout, and inputs that cannot be serialized as JSON (including circular references and `BigInt`) before network I/O. It cancels rejected response bodies when the declared content length exceeds the cap or the response media type is not JSON; it also cancels a stream when the bytes actually read cross the cap. Endpoint parsing, RFC 6750 bearer-token character validation (including rejection of actual whitespace and header-control characters), and the HTTPS/loopback-only HTTP policy are extracted into a pure helper and covered by focused unit tests. Host responses must declare `application/json` or a syntactically valid `application/*+json` media type; the parser validates the complete media-type field, including token and quoted-string parameters, before accepting it. Responses must also contain valid UTF-8 JSON objects; empty, malformed, `null`, scalar, and array JSON payloads are surfaced as invalid-host-response outcomes.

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

The latest complete exact-event-SHA validation is [run #50199650681](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50199650681) against workflow/lockfile commit [4430d24](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/4430d24bcf8484638a5481bc295b4c0780cf1cf587d665d96acc23f6e075aaad). It downloaded the exact event source archive, installed the committed dependency graph with `npm ci`, type-checked the adapter, and passed the complete response/transport Node test suite. The tested source includes actual tab, CR/LF, and NUL bearer-token rejection cases, plus circular-reference and `BigInt` input serialization rejection before network I/O. This is compile-time and mocked adapter evidence, not live Gateway verification. No Workshop host endpoint, credential, OpenClaw Gateway, or end-to-end test environment has been connected in this repository.

## Choose your next step

- Implement or identify the authenticated Workshop host endpoint and freeze its request/response contract.
- The expanded response and transport tests run in CI with `npm test`; keep adding focused coverage as host-contract seams are agreed.
- The lockfile is committed at `openclaw-plugin/package-lock.json`; CI uses `npm ci --ignore-scripts --no-audit --no-fund`, verified by exact-event-SHA run [#50199650681](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50199650681).
- Run OpenClaw's runtime inspection against a pinned Gateway and prove the tool is registered.
- Complete a host-backed success and denied-request demonstration before calling the integration operational.


## Reproducible dependency installation

The plugin's reviewed npm lockfile is committed alongside `package.json` as `openclaw-plugin/package-lock.json` (lockfile v3, 478 package entries). The validation workflow uses `npm ci --ignore-scripts --no-audit --no-fund` from the plugin directory. Exact-event-SHA run [#50199650681](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50199650681) passed `npm ci`, TypeScript validation, and the complete response/transport test suite against commit [4430d24](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/4430d24bcf8484638a5481bc295b4c0780cf1cf587d665d96acc23f6e075aaad). Lockfile-based clean installation is verified for that exact revision.

## Transport test coverage

The Node test suite exercises the actual transport implementation with injected fetch responses: versioned request body and operator bearer header, rejection of circular and `BigInt` inputs before network I/O, redirect rejection configuration, request-size rejection before network I/O, non-JSON response rejection (including body-cancellation assertion), declared oversized-response rejection (including body-cancellation assertion), streamed oversized-response rejection (including stream-cancellation assertion), invalid UTF-8 rejection, structured non-success host outcomes, timeout normalization, and sanitized transport failures. Strict JSON media-type parsing is also covered: valid vendor suffix types and quoted parameters (including quoted semicolons) are accepted, while malformed subtype tokens, missing parameter values, unterminated quoted strings, and control characters are rejected. Exact-event-SHA run [#49973638090](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49973638090) passed against implementation commit [9de5e3a](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/9de5e3ad806c53e8f3fce3151d1e419abfce584b52544ab3fdca4b098f1bb204), and run [#49973642421](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49973642421) passed against test commit [be9778a](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/be9778aeb35c623aac359ba13080d860142df5fd34c8283a64e0656f06ab2950). Both exact-SHA runs completed the Node test suite and TypeScript check successfully. The streamed-response cancellation and invalid-UTF-8 tests passed in exact-event-SHA CI run [#49971225009](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49971225009). The complete media-type parser and its quoted-parameter/control-character regression cases passed exact-event-SHA run [#49978380030](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49978380030) against [9c0d60f](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/9c0d60f12430c5e2df6c253e5498b5ecdb714aa540fbf83d3f5647034e9d9e67). RFC 6750 bearer-token validation, including actual tab, CR/LF, and NUL rejection cases, passed exact-event-SHA run [#49979761947](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49979761947) against [ef17b93](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/ef17b93f24c4ea941c4966432bea2fee2b3c8a97342c134e37f21ff7b6b659a6). The additional cancellation assertions for declared-oversized and non-JSON bodies are included in commit [71aa86e](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/71aa86e368c526ad91465a541e2e525803443cef63e0d50643d02d2b64880753), and passed its exact-SHA validation run [#49972342167](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49972342167). These are adapter-level tests, not a substitute for host-backed authorization or end-to-end Gateway acceptance tests.
