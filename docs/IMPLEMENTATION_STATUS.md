# Implementation status

This page distinguishes repository artifacts from capabilities that have been demonstrated in a running system.

## What exists in this repository

- Repository working agreements in `AGENTS.md`.
- .NET 10 SDK baseline in `global.json`.
- Initial domain and trust-boundary architecture in [Architecture](ARCHITECTURE.md).
- A native OpenClaw plugin manifest, package definition, TypeScript tool adapter, and strict type-check configuration in [openclaw-plugin](../openclaw-plugin/).
- A GitHub Actions workflow that downloads the active `development` source archive, installs adapter dependencies, and runs the TypeScript check plus focused Node tests on relevant pushes and pull requests.
- Documentation of the adapter's request boundary and operator configuration in [OpenClaw plugin adapter](OPENCLAW_PLUGIN.md).
- A source-grounded [Profiles integration boundary](PROFILES_INTEGRATION.md) describing how a trusted host may use Profiles without confusing identity mapping, disclosure, authentication, and authorization.
- Documentation navigation in [Documentation index](README.md).

## Implemented in source, not yet runtime-verified

- Registration of the `workshop_invoke` tool through OpenClaw's plugin SDK.
- Operator-configured host endpoint and bearer token (not model-controlled arguments).
- HTTPS enforcement for non-loopback host endpoints.
- Request and response size limits, redirect rejection, and a bounded request timeout.
- Operator endpoint parsing requires both endpoint and token, enforces HTTPS except explicit loopback HTTP development hosts, and rejects unsupported schemes, URL credentials, and fragments.
- Host responses must declare a JSON media type and decode as valid UTF-8 JSON objects; empty, malformed, null, scalar, and array payloads fail closed.
- Structured forwarding of host outcomes and explicit transport/configuration failures.
- Sanitized transport errors that do not echo low-level exception details to the agent.

The latest plugin-validation run [#49970751838](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49970751838) completed successfully against source commit `9593868c539b00814d2fed28a4433820d1c5893b5341b0ee3d42f54f62f017aa`. It passed the TypeScript check and expanded Node tests for the extracted host transport: versioned request construction and operator bearer header, preflight request-size rejection, JSON media-type and object-response validation, preservation of host denial details on non-success HTTP status, declared response-size rejection, and sanitized network/timeout outcomes. These checks do not prove that the plugin loads in a live Gateway or successfully invokes a Workshop host.

## Validation status

The first two GitHub Actions runs failed during checkout, before Node setup, dependency installation, or TypeScript checking. The second run established the root cause: the repository's Git server reports SHA-256 object format, while the standard checkout action initialized a SHA-1 client (`mismatched algorithms: client sha1; server sha256`). The workflow now downloads the public `development` source archive over HTTPS and extracts it into the runner workspace, avoiding Git object negotiation entirely. Its first attempt then exposed a workflow working-directory ordering issue: the archive step ran before `openclaw-plugin/` existed while the job defaulted to that directory. The archive step now runs from the workspace root. The archive and dependency-install steps now complete. The first actual TypeScript check found that the OpenClaw SDK requires a `label` property on registered tools; the adapter was missing it. The adapter now supplies `label: "Workshop capability"`. The corrected adapter passed the GitHub Actions TypeScript check on commit `8f52b489ea0b0aaeda7046477041a8851dd4d15067192a3dab2fa831703f8a1b` (run [#49964366554](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49964366554)). This validates compilation against the pinned OpenClaw SDK dependency set; it does not prove Gateway loading, host authorization, or end-to-end invocation.

## Not yet implemented or demonstrated

- Generic authenticated Workshop capability endpoint and canonical OpenClaw request/response contract. ServerApp is the strongest existing host-side candidate, but its current listener exposes only liveness and the CiAi artifact-notice receiver; it has no generic capability registry/invocation route.
- Host-side identity, capability registry, authorization, and execution integration.
- Profiles binding-store integration, authenticated principal resolution, and purpose-limited observer-context handoff.
- Focused automated tests now cover JSON media types and object parsing, operator endpoint policy, transport request shape and bearer-header placement, request-size rejection before network I/O, response-size rejection, structured non-success host outcomes, and sanitized timeout/transport failures. These tests exercise the adapter boundary with mocked fetch responses; they do not prove host-side authorization or live capability execution.
- A committed npm lockfile; dependency installation is not yet lockfile-reproducible.
- OpenClaw Gateway runtime inspection and actual tool invocation.
- Success and denied-request end-to-end proofs.
- Evidence propagation from a real Workshop execution.
- Reproducible clean-checkout demonstration.
- StoryBuilder-coordinated immersive Pages experience.

## Acceptance evidence required

- [ ] OpenClaw plugin SDK and Gateway versions are pinned and compatible.
- [x] CI type-check completes successfully against the pinned OpenClaw SDK baseline.
- [x] Focused adapter response and endpoint-policy tests pass in CI.
- [ ] Automated adapter tests pass from a clean checkout with lockfile-pinned dependencies.
- [x] Mocked transport tests cover bounded requests/responses, structured host denials, timeout normalization, and sanitized transport errors.
- [ ] Runtime inspection confirms `workshop_invoke` is registered in the running Gateway.
- [ ] A real OpenClaw agent can invoke a host-registered capability.
- [ ] The host—not the agent—makes the authorization decision.
- [ ] Unknown and unauthorized requests fail closed.
- [ ] Success and failure are returned as structured outcomes.
- [ ] Evidence identifies the capability and execution result without leaking secrets.
- [ ] Profile-derived agent context uses a host-authenticated observer and least-disclosure representation.
- [ ] Setup and demonstration instructions work from a clean checkout.

## Publication and deployment

NuGet publication, GitHub release creation, ClawHub publication, and Pages deployment are not authorized by this status document. They require explicit owner approval. The active development source is the `development` branch.
