# Cross-destination Hermit and OpenClaw architecture

**Status:** owner-directed architecture and coordination contract; not a claim of a connected multi-Pages runtime.

## Experience promise

A visitor meets Hermit in the SURPS Singularity Games Shop and can choose to continue with the same companion into another Workshop repository's Pages experience. The destination changes; Hermit's identity and the visitor-approved continuity do not. Each destination remains responsible for its own world, domain truth, scene, controls, and capabilities.

The visitor must be able to decline, pause, return to the previous destination, or end the tour. Anonymous visitors receive ephemeral continuity by default. Durable preferences or cross-device continuity require an explicit host-authorized mechanism and appropriate consent.

## Hierarchical agent responsibilities

The owner-directed division is deliberately hierarchical so that there is one strategic agentic decision loop:

| Layer | Responsibility | Must not do |
|---|---|---|
| **OpenClaw** | Higher-level agentic decision-making across destinations and longer-running tasks: interpret the visitor's broad goal, plan the next useful step, choose among host-advertised capabilities, coordinate work, and decide when to hand off or ask the visitor. | Invent permissions, execute domain mutations directly, impersonate Hermit's character/embodiment, or bypass host policy. |
| **Hermit** | The persistent visitor-facing companion and lower-level local behavior: embodied presence, attention, turn-taking, local conversation, navigation/interaction intent, contextual explanation, and translation of observed visitor actions into bounded proposals. | Run a competing cross-destination strategic planner, claim unobserved state, or directly commit domain consequences. |
| **Destination experience** | Owns local scene, navigation shell, available interactions, domain context, and the capability/observation catalog it can truthfully expose. | Assume every repository Pages site is connected or grant cross-site authority. |
| **StoryBuilder** | Canonical character/narrative identity, authored arrival/departure/return beats, destination scene/beat manifests, and continuity of accepted story events. | Authenticate visitors, authorize tools, or store private host session state. |
| **Trusted host / ServerApp** | Visitor and agent principals, consent, short-lived destination handoffs, capability authorization, persistence, lifecycle, audit, and evidence. | Treat a model proposal or a Pages manifest as authorization. |
| **Owning Workshop domains** | SURPS rules/adjudication; FSM_UserIO semantics; FSM_API state; Gestures motion procedures; Renderer/Visualize manifestation; Physics physical truth; each destination's own domain behavior. | Delegate their authority to either agent runtime. |

Hermit may still perform deterministic local behavior and narrowly scoped reactive selection. OpenClaw owns the higher-level cross-destination plan. A single visitor request must not start two independent LLM planners that compete to choose the next strategic action.

## Workshop AI technologies

Use the Workshop's Ai-branded packages as complementary mechanisms, only where the selected workflow needs them. Do not replace them with generic prompt-plus-JSON glue, and do not add every package as an unconditional dependency.

- **HeadlessAi** — bounded provider invocation through a configured adapter. Credentials and provider profiles remain in the trusted host.
- **ProtocolAi** — application-owned vocabulary and stable protocol-qualified identities for known concepts; unknown literals remain explicit.
- **GrammarAi** — typed knowledge/proposal structures and structural validation.
- **CommandAi** — bounded, correlated, inert command proposals and declared address-space exchanges. A valid proposal is not permission or execution.
- **CiAi** — development/CI evidence and policy evaluation only; not game adjudication or a source of fabricated runtime evidence.

The current Hermit integration map remains the package ownership reference: [Hermit AI technologies](https://github.com/TrentBest/TheSingularityWorkshop.Hermit/blob/development/docs/AI_TECHNOLOGIES.md). Package versions and API compatibility must be pinned from the actual consumer project files at implementation time; this document intentionally does not guess versions.

## Cross-destination visit flow

1. The visitor enters the SURPS Shop and meets Hermit in the destination's authored opening.
2. The visitor opts into a guided continuation. The source host asks the trusted host for a short-lived, destination-scoped handoff.
3. OpenClaw receives the visitor's broad goal, the approved continuity reference, and a revision-pinned catalog of destinations/capabilities. It chooses a next destination or asks a clarifying question.
4. The destination host verifies its own manifest and capability catalog, then loads the destination's StoryBuilder-authored arrival beat and local context.
5. Hermit manifests through that destination's own embodiment/presentation adapter and continues the interaction using the destination's actual observations and local capabilities.
6. A visitor may return to the previous destination. StoryBuilder continuity references connect authored narrative; the trusted host validates session handoff and records operational evidence.
7. The visitor may end the tour. Ephemeral session data expires according to host policy.

A destination catalog is discovery data, not an executable script. Descriptions, URLs, source SHAs, and capability labels are untrusted data until the trusted host verifies their source and policy. The browser must not receive OpenClaw credentials, provider keys, GitHub write credentials, or a general-purpose capability token.

## Manifest and handoff ownership

Do not create a second universal manifest schema in this repository.

- StoryBuilder owns canonical destination/scene/beat identity and revisioned narrative handoff.
- Each destination owner supplies its actual experience URL, domain context, source revision, and truthful local capability/observation catalog.
- Hermit consumes validated StoryBuilder scene/beat manifests through its existing consumer seam.
- OpenClaw consumes a trusted-host-supplied, revision-pinned destination/capability catalog to plan; it does not crawl arbitrary Pages sites or treat HTML as instructions.
- ServerApp (subject to its owner-confirmed contract) issues and validates short-lived handoff references, enforces visitor consent and agent scope, and records the operational exchange.

No destination IDs, scene IDs, visitor identity claims, capability permissions, or session tokens are to be fabricated by OpenClaw.

## First proof: two destinations

The minimum convincing proof is not “Hermit appears on every page.” It is one end-to-end, evidence-backed journey:

- **Destination A:** SURPS Shop, with its selected core-book/MicroBundle and first playable experience.
- **Destination B:** one repository Pages destination whose owner supplies a real local interaction and a StoryBuilder-authored arrival/return beat.
- The same Hermit identity is presented in both shells; visitor-approved continuity is preserved; local scene behavior is destination-specific.
- OpenClaw makes one visible higher-level decision to recommend/route the visitor and invokes only a host-authorized capability.
- Hermit's local interaction uses the destination's actual input and embodiment contracts.
- Negative tests prove that stale manifests, unknown destinations, denied capabilities, missing consent, expired handoffs, and unauthorized cross-destination returns fail closed.

The second destination should be selected from a repository with an actual, verifiable Pages experience, not chosen for appearance alone.

## Existing implementation versus gaps

Existing source-level foundations include:

- OpenClaw's native `workshop_invoke` plugin and bounded operator-configured host transport.
- Hermit's stable `HERMIT_IDENTITY`, replaceable-shell/host-selected-rig embodiment adapter, bounded capability registry/runtime, continuity protocol, source-pinned repository-guide catalog, and StoryBuilder scene/beat consumer.
- StoryBuilder's authored scene/beat contract and destination narrative ownership.
- FSM_UserIO semantic interaction contracts and the SURPS shop's experimental first-person WebGPU experience.

Still unproven or missing:

- a live ServerApp OpenClaw service-principal and capability invocation contract;
- a trusted, verified destination/capability catalog provider;
- a cross-destination short-lived handoff and consent flow;
- a common host adapter that loads Hermit into more than one repository Pages experience;
- StoryBuilder-authored, accepted cross-destination arrival/departure/return manifests;
- a two-destination end-to-end run with negative authorization tests.

Do not claim these as implemented until source, tests, and runtime evidence exist.

## Delivery order

1. Agree the strategic/local agent split with Hermit and StoryBuilder owners.
2. Select the second destination and verify its Pages/runtime contracts.
3. Agree the minimal ServerApp handoff/capability contract with OpenClaw.
4. Pin the first destination manifest, sourcebook/rules, and capability catalog.
5. Connect OpenClaw's strategic request to one bounded host capability using the Workshop AI package contracts selected for that workflow.
6. Connect Hermit's local interaction/embodiment through the destination's FSM_UserIO and presentation adapters.
7. Demonstrate SURPS Shop → second destination → return, including negative tests and exact source/runtime evidence.

All implementation remains on `development`. `master` remains immutable; NuGet, GitHub Release, and ClawHub publication remain owner-controlled.
