# Implementation status

This page distinguishes repository artifacts from capabilities that have been demonstrated in a running system.

## What exists in this repository

- Repository working agreements in `AGENTS.md`.
- .NET 10 SDK baseline in `global.json`.
- Initial domain and trust-boundary architecture in [Architecture](ARCHITECTURE.md).
- A native OpenClaw plugin manifest, package definition, TypeScript tool adapter, and strict type-check configuration in [openclaw-plugin](../openclaw-plugin/).
- A GitHub Actions workflow that downloads the codeload archive for the exact triggering push commit or pull-request head SHA, installs adapter dependencies from the committed `openclaw-plugin/package-lock.json` using `npm ci`, and runs the TypeScript check plus focused Node tests on relevant events.
- Documentation of the adapter's request boundary and operator configuration in [OpenClaw plugin adapter](OPENCLAW_PLUGIN.md).
- A source-grounded [Profiles integration boundary](PROFILES_INTEGRATION.md) describing how a trusted host may use Profiles without confusing identity mapping, disclosure, authentication, and authorization.
- Documentation navigation in [Documentation index](README.md).
- A source-grounded, explicitly non-canonical [SURPS Singularity Games Shop Pages prototype](../site/index.html) with a five-beat opening, pinned SURPS sourcebook catalogue, CORE Spying MicroBundle and Missing Ledger graph projections, local quest-proposal bench, quest → adventure → campaign progression, provenance display, accessible controls, and StoryBuilder return link. The Agent Runtime Dock remains an inspectable technical exhibit within the shop.
- A Pages artifact builder and validator in `scripts/`, including per-HTML Jazz Hands marker/link validation and explicit checks that the destination remains non-canonical and does not claim live host invocation.
- A Pages workflow that downloads the exact OpenClaw source archive and a pinned SURPS development archive, assembles a read-only catalogue/graph/MicroBundle projection with dual-source provenance, validates JavaScript syntax and non-canonical authority boundaries, uploads the exact artifact, and exposes a separate manual-only deployment job through CiAi's reusable deployer pinned to immutable SHA `1f47f5b2a3e806ba0ab70fcc2d5ca53e48bdabdf`. Deployment requires a relevant push to `development` whose head commit message contains `[publish-pages]`. This avoids relying on `workflow_dispatch`, which is unavailable while `master` is the default branch and the workflow exists only on `development`.

## Implemented in source, not yet runtime-verified

- Registration of the `workshop_invoke` tool through OpenClaw's plugin SDK.
- Operator-configured host endpoint and bearer token (not model-controlled arguments).
- HTTPS enforcement for non-loopback host endpoints.
- Request and response size limits, redirect rejection, and a bounded request timeout. Rejected non-JSON and declared-oversized response bodies are cancelled; streamed bodies are cancelled when the actual byte limit is crossed.
- Operator endpoint parsing requires both endpoint and an RFC 6750-compatible bearer token, rejects blank tokens and whitespace/header-control characters, enforces HTTPS except explicit loopback HTTP development hosts, and rejects unsupported schemes, URL credentials, and fragments.
- Host responses must declare a JSON media type and decode as valid UTF-8 JSON objects; empty, malformed, null, scalar, and array payloads fail closed.
- Structured forwarding of host outcomes and explicit transport/configuration failures.
- Capability input serialization failures (including circular references and `BigInt` values) are returned as a structured `INVALID_REQUEST` rejection before network I/O.
- Sanitized transport errors that do not echo low-level exception details to the agent.

JSON media-type parsing validates the complete field before accepting `application/json` or an `application/*+json` subtype. It accepts valid token and quoted-string parameters (including quoted semicolons) and rejects malformed subtype tokens, missing parameter values, unterminated quoted strings, and control characters. Exact-event-SHA CI run [#49973642421](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49973642421) passed against test commit [be9778a](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/be9778aeb35c623aac359ba13080d860142df5fd34c8283a64e0656f06ab2950), including the valid-vendor-type and malformed-subtype tests. The expanded complete-field parser, including quoted-parameter and control-character cases, passed exact-event-SHA run [#49978380030](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49978380030) against [9c0d60f](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/9c0d60f12430c5e2df6c253e5498b5ecdb714aa540fbf83d3f5647034e9d9e67).

The transport-hardening runs [#49970730354](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49970730354) and [#49970751838](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49970751838) completed successfully. They passed the TypeScript check and expanded Node tests for the extracted host transport: versioned request construction and operator bearer header, preflight request-size rejection, JSON media-type and object-response validation, preservation of host denial details on non-success HTTP status, declared response-size rejection, and sanitized network/timeout outcomes. Qualification: those workflow runs downloaded the moving `development` archive, so they did not prove that the triggering commit itself was tested. The workflow has since been corrected to download the archive for the exact event SHA. The corrected workflow's exact-event-SHA run [#49971225009](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49971225009) completed successfully. It validated the triggering source revision using the codeload archive. These checks also do not prove live Gateway loading or successful invocation of a Workshop host.

## Validation status

The repository's Git server uses SHA-256 object format, which caused the standard SHA-1 checkout client to fail. The workflow therefore avoids Git object negotiation and downloads the codeload archive for the exact event revision (`github.event.pull_request.head.sha || github.sha`), rather than the moving `development` branch. The latest complete parser, transport, endpoint-policy, bearer-token, and request-serialization test suite passed exact-event-SHA run [#49980325036](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49980325036) against source commit [19e2f7d](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/19e2f7ddb501c27db9510d5a51174753e352a33f86e439012c900bb35e8b9a2b). In addition to actual tab, CR/LF, and NUL bearer-token rejection cases, this revision verifies that circular and `BigInt` inputs are rejected as `INVALID_REQUEST` before any network call. Dependency installation now uses the committed lockfile via `npm ci`; exact-event-SHA run [#50199650681](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50199650681) passed the clean install, TypeScript check, and complete response/transport test suite against workflow commit [4430d24](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/4430d24bcf8484638a5481bc295b4c0780cf1cf587d665d96acc23f6e075aaad).

## Committed lockfile and clean-install verification

The exact-event-SHA validation run [#49980325036](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49980325036) exported artifact [17082089724](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49980325036) named `openclaw-lock-49980325036.zip`. The reviewed `package-lock.json` is lockfile version 3 with 478 package entries and SHA-256 `2bb554141cc7bbf4c970e2966a1cf696461c1114659acf7aca781f7668fafa54`. Its root package metadata matches the checked-in `package.json` manifest: `typebox@1.4.3`, `openclaw@2026.3.24-beta.2`, `typescript@^5.9.0`, `@types/node@^24.0.0`, and Node `>=24.16.0`. The resolved versions in this artifact are TypeScript `5.9.3` and `@types/node` `24.19.5`.

The reviewed CI-generated lockfile contents are committed at `openclaw-plugin/package-lock.json`. CI now uses `npm ci`. Exact-event-SHA run [#50199650681](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50199650681) passed against workflow commit [4430d24](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/4430d24bcf8484638a5481bc295b4c0780cf1cf587d665d96acc23f6e075aaad), including exact source archive retrieval, lockfile-pinned dependency installation, TypeScript check, and the complete adapter test suite.

## Not yet implemented or demonstrated

- Generic authenticated Workshop capability endpoint and canonical OpenClaw request/response contract. Owner direction selects ServerApp as the trusted host owner (decision recorded in [ServerApp issue #31](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/31)); its current listener exposes only liveness and the CiAi artifact-notice receiver, with no generic capability registry/invocation route or OpenClaw service-principal flow.
- Host-side identity, capability registry, authorization, and execution integration.
- Profiles binding-store integration, authenticated principal resolution, and purpose-limited observer-context handoff.
- Focused automated tests cover JSON media types and object parsing, operator endpoint and RFC 6750 bearer-token policy (including actual whitespace and header-control characters), transport request shape and bearer-header placement, request-size rejection before network I/O, declared and streamed response-size rejection, cancellation of rejected response bodies, invalid UTF-8, structured non-success host outcomes, and sanitized timeout/transport failures. Streamed-response cancellation and invalid-UTF-8 tests passed in exact-event-SHA run [#49971225009](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49971225009). The additional cancellation assertions for non-JSON and declared-oversized bodies passed exact-event-SHA run [#49972342167](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49972342167), against commit [71aa86e](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/71aa86e368c526ad91465a541e2e525803443cef63e0d50643d02d2b64880753). These tests exercise the adapter boundary with mocked fetch responses; they do not prove host-side authorization or live capability execution.

- OpenClaw Gateway runtime inspection and actual tool invocation.
- Success and denied-request end-to-end proofs.
- Evidence propagation from a real Workshop execution.
- Reproducible clean-checkout demonstration.
- StoryBuilder-coordinated canonical scene/beat manifest, stable destination identity, chronology placement, and reusable trust-boundary pattern. The current Pages scene is a clearly labelled prototype; the Workshop-owned immersive 3D runtime and embodied multi-agent experience remain future work. The shared StoryBuilder `development` roster at [revision f85e118](https://github.com/TrentBest/StoryBuilder/commit/f85e1185d0c0b594e55382cdab00e59bdfbec313) does not yet register OpenClaw; destination identity, canonical scene/beat manifest, chronology placement, and reusable trust-boundary pattern remain pending. OpenClaw's consumer coordination is tracked in [StoryBuilder #56](https://github.com/TrentBest/StoryBuilder/issues/56), with the repository's role/evidence handoff now reported to the shared [StoryBuilder #21](https://github.com/TrentBest/StoryBuilder/issues/21) index.

## Acceptance evidence required

- [ ] OpenClaw plugin SDK and Gateway versions are pinned and compatible.
- [x] CI type-check completes successfully against the pinned OpenClaw SDK baseline.
- [x] Focused adapter response, endpoint-policy, and request-serialization tests pass in CI, including complete JSON media-type and parameter syntax validation, RFC 6750 bearer-token syntax validation with actual header-control-character regression cases, and rejection of circular/`BigInt` inputs before network I/O (latest complete exact-SHA suite: [#49980325036](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49980325036)).
- [x] Automated adapter tests pass from a clean checkout with lockfile-pinned dependencies: committed `openclaw-plugin/package-lock.json` consumed by `npm ci` in exact-event-SHA run [#50199650681](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50199650681) against [4430d24](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/4430d24bcf8484638a5481bc295b4c0780cf1cf587d665d96acc23f6e075aaad).
- [x] Exact-event-SHA archive workflow completes successfully.
- [x] Mocked transport tests cover bounded requests, declared response limits, structured host denials, timeout normalization, and sanitized transport errors.
- [x] Streamed-response cancellation and invalid-UTF-8 outcome tests pass in exact-event-SHA CI run [#49971225009](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49971225009).
- [x] Declared-oversize and non-JSON response-body cancellation assertions pass in exact-event-SHA CI run [#49972342167](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49972342167).
- [ ] Runtime inspection confirms `workshop_invoke` is registered in the running Gateway.
- [ ] A real OpenClaw agent can invoke a host-registered capability.
- [ ] The host—not the agent—makes the authorization decision.
- [ ] Unknown and unauthorized requests fail closed.
- [ ] Success and failure are returned as structured outcomes.
- [ ] Evidence identifies the capability and execution result without leaking secrets.
- [ ] Profile-derived agent context uses a host-authenticated observer and least-disclosure representation.
- [ ] Setup and demonstration instructions work from a clean checkout.

## Publication and deployment

NuGet publication, GitHub release creation, ClawHub publication, and promotion of `master` still require separate explicit owner approval. Pages implementation and publication are authorized on `development), with deployment deliberately separated from build validation.

The latest completed exact-source Pages build is [#50210518790](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50210518790), for OpenClaw source `8591c2a03824ab2d50ff38eabb0d5ed938fc51894c6ab0886f0026baef7bf7c0`. It downloaded the exact OpenClaw and pinned SURPS archives, assembled the read-only shop projection, validated the Missing Ledger packet and graph lineage, CORE Spying MicroBundle, full quest worksheet, StoryBuilder record-path references, local-only/non-canonical boundaries, Jazz Hands, asset rights metadata, and uploaded the `github-pages` artifact (31,119 bytes). The build job passed; the deploy job was skipped because that commit did not contain the publication marker. This is artifact evidence, not deployment evidence.

The Pages workflow now also runs validation when the visitor-facing `README.md` or `docs/IMPLEMENTATION_STATUS.md` changes, so the public entrypoint and status claims are checked alongside the visitor source. Deployment runs only after a relevant push to `development` whose head commit message contains `[publish-pages]`; it uses CiAi's reusable deployer pinned to immutable SHA `1f47f5b2a3e806ba0ab70fcc2d5ca53e48bdabdf`. A push without that marker only builds and uploads the artifact. The public route must still be independently observed after a deployment run before it is called live or verified.

The current Quest Bench captures premise, player hook, objective, stakes, choice descriptions, draft participant/location labels, prerequisites, completion/failure/withdrawal conditions, free-text intent proposals, unresolved adjudication points, proposed consequences, separate player-facing/referee draft projections, and exact selected SURPS book/MicroBundle references. It exports only a local non-canonical proposal: participant/location labels are not identities; intent proposals are not a canonical typed-intent contract; referee notes are plain exported JSON, not a secure referee store; and no StoryBuilder identity or owner acceptance is assigned.

The StoryBuilder owner-authored record-path direction is documented in [StoryBuilder #56](https://github.com/TrentBest/StoryBuilder/issues/56#issuecomment-7827732681): campaign-rooted `AddCampaign → CreateAdventure → CreateQuest → CreateQuestObjective`, with revisioned scene/beat manifests and GM-adjudicated participant actions. This is a source-grounded persistence reference, not a StoryBuilder-authored destination assignment or authored scene/beat manifest. The destination/manifest handoff and reusable trust-boundary instrument pattern remain pending; no live StoryBuilder↔SURPS adapter or cross-domain transaction is claimed. Keep the shop and quest proposal non-canonical until the owning domain supplies those records.

Track the content ladder in [OpenClaw #2](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/issues/2), [SURPS #21](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/21), and [Hermit #8](https://github.com/TrentBest/TheSingularityWorkshop.Hermit/issues/8). Keep exactly `development` and `master`, work only on `development`, and leave `master` untouched.
