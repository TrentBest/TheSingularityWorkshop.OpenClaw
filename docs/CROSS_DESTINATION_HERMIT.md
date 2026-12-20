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


## Source-pinned continuity contracts and second-destination checkpoint (2026-12-20)

This section records the current owner contracts discovered after the initial architecture proposal. It narrows the two-destination plan; it does not claim a connected runtime.

### Keep four kinds of state separate

1. **Experiences visitor passport v1** — Experiences owns the browser-local helper at `docs/site/shared/workshop-passport.js` and its contract at `docs/VISITOR_PASSPORT_AND_STRUCTURAL_DRIFT.md`. The current inspected Experiences source is `45844b5d07a403df623af806df652b56df261dd6`; the contract and helper blob revisions are `1ecc82ca73f3fa0ea47af4ec1fe390b968f84fe7` and `30a6083bfa87ad8a635588e71fc2a9ed591151a4`. Its `singularity.workshop.visitor-passport.v1` localStorage record may contain the semantic visit stamp `singularity-bunnies`. It is visitor-controlled, same-origin browser memory, and a presentation hint only. It is not a person identity, companion relationship, authenticated session, cross-device store, or permission.
2. **Hermit companion relationship v1** — Hermit owns `hermit.companion-travel.v1` in `src/hermit-companion-travel.js`, implemented in commit `2e0cab80ea9034b5d4a01310615ee9b0e2ce8e51` (current inspected development head `c75cbe5a6b44ac72f45dd86d9d331f9e92d82af5`). The immutable profile carries stable identity `hermit`, relationship `unmet|met`, `firstMetAt` Experience/encounter reference, `follow|paused` preference, and a monotonic revision. It contains no visitor identity, session token, avatar/rig handle, executable behavior, secret, or capability grant. The pure transition/resolver contract decides presence eligibility; it does not instantiate Hermit or persist state. Durable owner-scoped persistence and compare-and-swap remain host responsibilities; the existing continuity store is process-local demo memory.
3. **StoryBuilder narrative canon** — StoryBuilder owns canonical Experience/destination identity, first-contact/arrival/departure/return beat IDs, authored intent, and accepted continuity. The generic `storybuilder.authored-scene-beat.v1` schema exists, but the inspected StoryBuilder `development` tree at `8aa05515ebf33211ee7f0ded1ea325cfd38d5538` contains no Bunnies-specific authored scene/beat manifest. StoryBuilder #48 and #57 remain the coordination points. OpenClaw must wait for the owner-authored manifest bytes, stable IDs, revision, and digest; the source-book record path is not a substitute.
4. **Host identity and authority** — ServerApp remains the owner-selected trusted host candidate in [ServerApp #31](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/31). Its generic cross-destination handoff, authenticated OpenClaw service principal, consent enforcement, durable continuity CAS, capability authorization, execution, and evidence contract are not yet demonstrated. A passport stamp or Hermit relationship profile cannot stand in for any of them.

The passport may help a destination choose an optional presentation-only trace. The Hermit profile says whether the visitor has met Hermit and wants him to follow. StoryBuilder says what the canonical encounter/arrival means. The host decides who is present, what is allowed, and what is persisted. None can grant authority to another.

### Resolve the planner boundary

OpenClaw owns the higher-level agentic plan across destinations and longer-running tasks: choose the next destination, coordinate handoff, select among host-advertised capabilities, and decide when to ask the visitor. Hermit owns the local companion: presence, attention, turn-taking, embodied interaction, visitor-facing interest elicitation, and bounded proposals. Hermit's existing `hermit.repository-guide.v1` validator and deterministic recommendation/ranking helper (first implementation commit `30a3be2d44b7e70d028b250c30b0d70e57fda64b`) can supply ranked, source-pinned candidates and explanations; it is not a second LLM planner or authorization source. OpenClaw makes the strategic route decision from verified host-supplied evidence. The browser never crawls GitHub or receives repository credentials.

### Second destination selected: SingularityBunnies (candidate, not yet accepted)

The current second-destination candidate is [SingularityBunnies](https://github.com/TrentBest/SingularityBunnies), aligned with StoryBuilder #57 and Hermit #22. The inspected Bunnies development source is now `b49ee6715c089f6a67776365f9927868e0b06460`. The visitor journey is intended to continue from the SURPS Shop into the Living Field Station, where Hermit observes only actual Bunnies-supplied simulation facts and may offer a guided Workshop tour.

This candidate is **not yet ready to count as the second-destination proof**:

- The native Renderer → Visualize browser proof and Pages deployment now pass on exact Bunnies `development` head [`b49ee6715c089f6a67776365f9927868e0b06460`](https://github.com/TrentBest/SingularityBunnies/commit/b49ee6715c089f6a67776365f9927868e0b06460): build-and-test [#50604021384](https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021384), native proof [#50604021363](https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021363), and Pages deployment [#50604021385](https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021385). The deployment job passed browser rendering, native Renderer-frame WebGPU execution, artifact upload, deployment, and published-site verification.
- This clears the native browser proof gate, not the whole destination gate. The root visitor exhibit still uses the legacy Three.js path; the new proof surface is a flat XY diagnostic rabbit workload, not an articulated 3D habitat or host-owned FPS movement/collision/input lifecycle. No Three.js removal or production root-scene migration is claimed.
- StoryBuilder #57 requests the authored Living Field Station encounter, including the SURPS Shop emergence, visitor choice, observed-rabbit provenance, and return continuity. Stable Bunnies beat IDs, accepted manifest bytes/digest, and the authored return beat are still pending.
- No verified Bunnies host-mediated Hermit session, cross-site companion persistence, or return handoff exists yet.

The destination is selected for coordination, not silently declared complete. The Workshop-owned Renderer/Visualize browser WebGPU proof and Pages deployment are now green at the pinned Bunnies revision. Remaining acceptance gates are: migrate the root exhibit from Three.js to the Workshop-native interactive presentation path; deliver the StoryBuilder-authored and owner-accepted arrival/departure/return manifest; connect the Experiences/host continuity seam; implement ServerApp's consent-bound handoff and capability policy; and demonstrate a reproducible SURPS Shop → Bunnies → SURPS Shop run with negative authorization tests.

### Current consumer pins

| Owner | Contract/source | Inspected revision | OpenClaw use |
|---|---|---|---|
| Hermit | `hermit.companion-travel.v1` | `2e0cab80ea9034b5d4a01310615ee9b0e2ce8e51` | Consume the data contract only; no local persistence or avatar spawn |
| Experiences | Visitor Passport v1 | `45844b5d07a403df623af806df652b56df261dd6` | Treat `singularity-bunnies` as optional browser-local discovery hint only |
| StoryBuilder | `storybuilder.authored-scene-beat.v1` generic schema | `8aa05515ebf33211ee7f0ded1ea325cfd38d5538` | Await Bunnies-specific authored manifest and digest |
| Bunnies | Living Field Station candidate | `b49ee6715c089f6a67776365f9927868e0b06460` | Native Renderer → Visualize browser proof and Pages deploy pass; root legacy exhibit and host/narrative handoff remain open |
| ServerApp | Host handoff/capability contract | Tracked in #31 | No live host integration yet |

