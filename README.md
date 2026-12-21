# The Singularity Workshop — OpenClaw

**A governed integration between OpenClaw's agent runtime and deterministic capabilities from The Singularity Workshop.**

OpenClaw can provide an agent runtime, tools, and interaction channels. The Workshop contributes domain-specific capabilities whose inputs, permissions, execution, and results can be made explicit and verifiable. This repository is the boundary between those worlds.

> **Current status:** a native OpenClaw plugin source adapter now registers `workshop_invoke` and forwards bounded requests to an operator-configured host. The authenticated Workshop host and live end-to-end invocation are not yet implemented or demonstrated. A reviewed `openclaw-plugin/package-lock.json` is committed, and exact-source CI [#50199650681](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50199650681) passed with `npm ci`, TypeScript validation, and the complete adapter test suite.

## What

This project is intended to let an external agent request a Workshop-owned capability through a narrow integration boundary, receive a structured result, and carry that result into a larger workflow.

The integration must preserve a clear separation:

- **OpenClaw** — external agent runtime and tool/channel integration.
- **This repository** — adapters and contracts at the OpenClaw/Workshop boundary.
- **Workshop capabilities** — authoritative domain behavior and deterministic operations where available.
- **Profiles** — provider-neutral entity/profile semantics, claims, disclosure policy, and observer-specific representations; consumed through trusted host infrastructure, not treated as an authentication or authorization service.
- **Host and execution infrastructure** — authentication, authorization, lifecycle, cancellation, and evidence.
- **Hermit and CreatorNetwork** — content creation and audience/publishing experiences; they are consumers, not responsibilities to recreate here.

## Why

An agent should not need to reimplement a domain to use it. It should be able to discover an explicitly exposed capability, submit a well-formed request, be authorized by the host, and receive a result with enough structure and provenance to be inspected.

The goal is not to replace OpenClaw or build a competing agent runtime. It is to make Workshop capabilities useful to OpenClaw while keeping domain authority and permissions outside the agent's control.

The larger product direction is Hermit and other agents meaningfully inhabiting Workshop-owned 3D environments across repository Pages destinations. The owner-directed hierarchy is OpenClaw for higher-level agentic planning and cross-destination orchestration, with Hermit as the persistent visitor-facing companion responsible for lower-level presence, attention, local interaction, and embodied intent. The visitor can meet Hermit in the SURPS Shop and continue with the same companion into other destinations when their hosts and StoryBuilder manifests support it. The trusted host and Workshop systems retain capability authority, lifecycle, spatial interaction, and evidence. This is the target direction, not a claim that a live multi-destination runtime already exists.

## How

The intended request path is:

1. The native OpenClaw plugin receives a capability request through `workshop_invoke`.
2. The adapter applies transport bounds and sends it only to the operator-configured host endpoint.
3. The trusted host authenticates the caller, resolves any provider-qualified identity binding, and—when relevant—uses Profiles to produce a purpose-limited observer representation.
4. The host resolves the capability from its own registry, authorizes it, and executes it through the appropriate Workshop-owned infrastructure.
5. The adapter returns a structured outcome, including failure information and evidence references where available.
6. The calling agent may use that outcome in a broader task, without being able to rewrite the underlying domain result or bypass host policy.

See [Architecture](docs/ARCHITECTURE.md), [Profiles integration boundary](docs/PROFILES_INTEGRATION.md), and [Host discovery](docs/HOST_DISCOVERY.md) for ownership boundaries, trust constraints, and the evidence-based assessment of the current host candidate.

## See it in a minute

The plugin adapter exists in source, but there is not yet a runnable end-to-end demonstration. The first acceptance proof will show an OpenClaw agent invoking one allowlisted Workshop capability, receiving a structured result, and using that result in a useful downstream task. The proof must include reproducible setup, the actual request and response, authorization behavior, and a negative test for a denied operation.

The [Singularity Games Shop / Adventure Forge](site/index.html) is now the primary Pages prototype. It presents a pinned, read-only projection of source-backed SURPS book records, the exact CORE Spying playtest MicroBundle, the Missing Ledger source-grounded quest packet and graph as explicitly non-canonical examples, and a local quest-proposal JSON export. The visitor path grows from quest to adventure to campaign; Hermit is shown as a bounded creator/companion, not a live session. The OpenClaw Agent Runtime Dock remains an inspectable technical exhibit. The illustrated 2D prototype does not claim a walkable 3D shop, live Hermit/SURPS session, canonical StoryBuilder identity, or live host invocation. Its welcome panel now links directly to SURPS's published Renderer → Visualize browser WebGPU shop. That destination consumes a source-pinned shop scene through Renderer policy and Visualize's browser backend; it is a build-time observer snapshot with host-side camera movement, not yet a live AnyApp/ServerApp session, dynamic observer service, Physics interaction host, checkout, or connected Hermit session. The Pages workflow builds against an exact OpenClaw source SHA and a pinned SURPS source SHA. Exact-source artifact build [#50210518790](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50210518790) passed source-grounded quest-packet lineage, StoryBuilder record-path, complete quest-field, dual-source provenance, Jazz Hands, and shop asset-license validation and uploaded the validated `github-pages` artifact; publication remains a separate owner-authorized push gate: a relevant `development` commit must carry `[publish-pages]` in its head commit message before CiAi's immutable reusable deployer runs.


**Playable SURPS handoff:** the current SURPS Pages destination publishes [The Missing Ledger playtest](https://trentbest.github.io/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/docs/experiences/missing-ledger/), including the graph-driven player path. SURPS Pages run [#50595349330](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/actions/runs/50595349330) passed both its build and deploy jobs at SURPS source `6974afbac9b9b0359560bf40087a445e12984b03`. This is a local tabletop aid with human-referee adjudication, not a synchronized host session or automated digital evaluator; CORE Spying remains a LOD 0 playtest module. The smallest playable CORE release is tracked in [SURPS #22](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/22). OpenClaw links to that SURPS-owned experience rather than copying its rules or scenario runtime.

**Traveling companion checkpoint:** [SingularityBunnies](https://github.com/TrentBest/SingularityBunnies) is the selected second-destination candidate after the SURPS Shop. Its `development` commit [`b49ee6715c089f6a67776365f9927868e0b06460`](https://github.com/TrentBest/SingularityBunnies/commit/b49ee6715c089f6a67776365f9927868e0b06460) now passes build-and-test [#50604021384](https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021384), native Renderer → Visualize browser WebGPU proof [#50604021363](https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021363), and Pages deployment [#50604021385](https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021385). The native proof is deployed, but the root visitor exhibit remains on its legacy Three.js path; this is not yet the accepted production destination or a connected Hermit journey. Hermit's data-only `hermit.companion-travel.v1` relationship contract and Experiences' separate browser-local Visitor Passport v1 remain distinct. StoryBuilder's Bunnies arrival/return manifest and ServerApp's consent-bound host handoff remain pending. See [the source-pinned cross-destination checkpoint](docs/CROSS_DESTINATION_HERMIT.md), [Hermit #22](https://github.com/TrentBest/TheSingularityWorkshop.Hermit/issues/22), [StoryBuilder #57](https://github.com/TrentBest/StoryBuilder/issues/57), and [Bunnies #8](https://github.com/TrentBest/SingularityBunnies/issues/8).

OpenClaw's corrected source-pinned companion board was deployed by exact-head Pages run [#50604670740](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/50604670740) at `development` source `cd0b45f836137b80c0f6a6a492abf733cbf7b2e8de8b4f8b0ecec3342e396572`; both the exact-source build/validation job and the separate immutable CiAi deploy job passed. Artifact `17357386762` (`github-pages`) is 32,577 bytes, SHA-256 `aa1434ccfedc35f9896778be3148cfdac26763ed526047aca586f66acb980ce6`. The configured visitor URL is `https://trentbest.github.io/TheSingularityWorkshop.OpenClaw/`; independent public-route retrieval remains unavailable to this verifier, so deployment success is confirmed but external HTTP/browser smoke verification is not claimed.

## Choose your next step

- Read [Architecture](docs/ARCHITECTURE.md) for the system boundary and initial proof.
- Read [Cross-destination Hermit](docs/CROSS_DESTINATION_HERMIT.md) for the proposed OpenClaw/Hermit hierarchy, Workshop AI package roles, and the first two-destination acceptance proof.
- Read [Profiles integration](docs/PROFILES_INTEGRATION.md) for the identity/disclosure boundary.
- Read [Host discovery](docs/HOST_DISCOVERY.md) for the current ServerApp assessment and host-contract gaps.
- Read [Implementation status](docs/IMPLEMENTATION_STATUS.md) for what exists versus what remains unverified.
- Read [StoryBuilder experience brief](docs/STORYBUILDER_EXPERIENCE_BRIEF.md) for the SURPS Shop / Adventure Forge visitor journey, Workshop-owned 3D target, and pending canonical StoryBuilder handoff.
- Read [Documentation index](docs/README.md) for the full documentation map.

## Development

All ongoing work belongs on `development`. `master` is reserved as the immutable snapshot of the latest owner-authorized publication. NuGet publication requires explicit owner authorization. Pages artifact builds are automated for visitor-source and visitor-documentation changes; deployment is a separate owner-authorized gate triggered only by a relevant `development` push whose head commit message contains `[publish-pages]`. The immutable CiAi deployer is pinned in `.github/workflows/pages.yml`; a successful artifact build alone is not a deployment.
