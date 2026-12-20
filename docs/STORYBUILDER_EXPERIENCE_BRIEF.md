# OpenClaw SURPS Shop / Adventure Forge — StoryBuilder experience brief

## Owner-directed destination change (2026-12-17)

The original Agent Runtime Dock is retained as an inspectable technical exhibit, but it is no longer the primary visitor destination. The owner has redirected this Pages experience toward the **Singularity Games Shop / SURPS Shop**, using the existing SURPS shop experience and content catalogue as the product reference. Hermit is invited to help create, curate, prepare, and use SURPS material through bounded creator workflows.

The content journey is deliberately bottom-up:
1. **Quest:** one small, complete objective with player-facing hook, choices, stakes, selected SURPS book/MicroBundle revisions, and explicit adjudication boundaries.
2. **Adventure:** compose accepted quests into a coherent scenario with shared cast, places, clues, branches, and consequences.
3. **Campaign:** compose adventures into persistent chronology and continuity with open threads and accepted events.

This direction is tracked in [OpenClaw #2](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/issues/2), [SURPS #21](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/21), and [Hermit #8](https://github.com/TrentBest/TheSingularityWorkshop.Hermit/issues/8).

Ownership is unchanged: SURPS owns roleplaying ontology, rules, book views, MicroBundles, and adjudication semantics; StoryBuilder owns canonical quest/adventure/campaign narrative identity, chronology, scenes/beats, participant choices, and accepted continuity; Hermit drafts and proposes as one persistent bounded companion/creator's guide; trusted hosts and domain evaluators own authorization, persistence, adjudication, and committed consequences. Generated text is not canonical, is not evidence, and cannot directly mutate campaign state.

The existing SURPS shop contract describes the current illustrated 2D catalogue/tabletop proof and the future walkable shop gates. OpenClaw must consume its canonical catalogue and selection contracts rather than copy SURPS content into a second ledger. Until StoryBuilder assigns the required canonical records and exports the scene/beat handoff, use only clearly marked drafts/proposals. Pages work is authorized on `development`; deployment still requires its actual build, artifact, manual publish gate, and public-route verification. No NuGet/release publication or `master` change is authorized.

**Status:** implemented non-canonical Pages prototype; not canonical StoryBuilder scene content  
**Experience owner:** TheSingularityWorkshop.OpenClaw  
**Narrative and continuity owner:** StoryBuilder  
**Navigation target:** Singularity Games Shop / Adventure Forge; current illustrated 2D prototype, with walkable first-person shop as the Workshop-owned 3D target  
**Pages status:** static prototype and exact-artifact validation workflow implemented; deployment is gated by an owner-authorized `[publish-pages]` commit on `development`; no completed 3D scene runtime or live host invocation is claimed


## First playable CORE release handoff (2026-12-19)

The competition/release scope is the smallest coherent, independently playable SURPS CORE book—not the entire SURPS domain. SURPS tracks that work in [issue #22](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/22), selecting **CORE Spying + The Missing Ledger** as the first scenario candidate. The current SURPS Pages destination exposes the [graph-driven Missing Ledger player aid](https://trentbest.github.io/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/docs/experiences/missing-ledger/); its exact Pages run [#50595349330](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/actions/runs/50595349330) passed both build and deploy jobs at source `6974afbac9b9b0359560bf40087a445e12984b03`.

This is a local tabletop playtest aid, not a synchronized session or automated digital evaluator. A human referee adjudicates uncertain actions; the CORE Spying 2d6 procedure remains scoped to its LOD 0 playtest module and is not a universal SURPS resolution mechanic. OpenClaw's responsibility is discovery, bounded orchestration, and the Hermit/StoryBuilder consumer path. It must link to and consume SURPS-owned rules and scenario contracts, not copy the graph or create a second rules engine. The OpenClaw Pages catalogue/graph snapshot remains separately pinned to the SURPS revision declared by its own Pages workflow; do not confuse that embedded snapshot with the current SURPS playtest destination.
## Purpose

Welcome visitors into the Singularity Games Shop as a place to discover SURPS books and prepare roleplaying content. The first OpenClaw-owned consumer surface is the Adventure Forge: select exact SURPS book/MicroBundle revisions, prepare one small quest proposal, and show how accepted quests grow into adventures and campaigns. Hermit is one persistent bounded companion/creator's guide with its own LLM/domain definition and repository-owned runtime behavior; this brief does not imply that OpenClaw owns or replaces Hermit's agent definition or runtime. StoryBuilder owns canonical narrative identities and continuity; SURPS owns rules, books, and MicroBundles; trusted hosts and domain evaluators own authorization, adjudication, and committed consequences. The Agent Runtime Dock remains an inspectable technical exhibit behind the creator workflow. The long-term experience is a walkable Workshop-owned 3D shop in which users can interact with embodied agents—not a chat panel placed inside a 3D scene.

The experience must teach the shared authority rule: **Hermit may propose; SURPS owns rules; StoryBuilder owns narrative canon; the trusted host owns authorization and committed execution.**

## Role in the shared Workshop universe

**One-sentence role:** OpenClaw is the Workshop's **Agent Runtime Dock**: it supplies the external agent runtime and a narrow, operator-configured request surface into Workshop capabilities while the trusted host retains authority over caller identity, capability policy, execution, and evidence. Hermit is a separate Workshop creator-agent workstream with its own LLM/domain definition and repository-owned runtime behavior. Both agent workstreams may consume Workshop-owned capabilities through the trusted host once its contract exists; no runtime coupling is assumed here. The primary visitor destination is the SURPS Singularity Games Shop / Adventure Forge; the Agent Runtime Dock is a secondary technical exhibit. The long-term destination is a spatial, multi-agent environment built with Workshop-owned technology, where agents have meaningful presence and users can interact with them through more than text.

**Authoritative domain data owned here:** the OpenClaw plugin manifest and adapter implementation; the versioned outbound request envelope; operator-side endpoint configuration rules; transport bounds and failure normalization; adapter tests; and exact-revision validation evidence. This repository does not own Workshop capability definitions, authenticated principal records, authorization decisions, execution records, Profiles data, StoryBuilder canon, or the host's authoritative evidence.

**Visitor passage:** Workshop arrival → Singularity Games Shop entrance → browse source-backed SURPS books and inspect exact MicroBundle provenance → prepare a local quest proposal in the Adventure Forge → hand draft work to Hermit's bounded creator workflow when connected → compose accepted quests into adventures and campaigns through StoryBuilder-owned canon → inspect the OpenClaw Agent Runtime Dock as a technical exhibit → return to the Workshop systems map. ServerApp is now the owner-selected trusted host boundary (decision recorded in [ServerApp #31](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/31)); its service-principal and capability contract is still pending. Until that contract and host implementation exist, the Trust Gate and Capability Foundry remain labelled conceptual/Planned exhibits, not runnable live stations. The immersive multi-agent environment is the north-star experience, not current runtime evidence.

This contribution follows the shared-universe coordination directive in [StoryBuilder issue #21](https://github.com/TrentBest/StoryBuilder/issues/21): repositories retain implementation and domain authority while sharing one coherent visitor world. The existing technical integration work remains [OpenClaw issue #1](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/issues/1) and [ServerApp issue #31](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/31); these are the existing coordination items, not a reason to create a duplicate workstream.

## Canonical StoryBuilder handoff

This brief consumes, but does not replace, StoryBuilder's shared contracts:

- [Authored scene/beat contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/AUTHORED_SCENE_BEAT_CONTRACT.md)
- [Normative authored-scene-beat.v1 schema](https://github.com/TrentBest/StoryBuilder/blob/development/contracts/authored-scene-beat.v1.schema.json)
- [Cinematic Pages Experience Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/CINEMATIC_PAGES_EXPERIENCE_CONTRACT.md)
- [Repository Cinematic and Navigation Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/REPOSITORY_CINEMATIC_AND_NAVIGATION_CONTRACT.md)
- [Jazz Hands Visual Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/JAZZ_HANDS_VISUAL_CONTRACT.md)
- [Repository Experience Brief template](https://github.com/TrentBest/StoryBuilder/blob/development/docs/REPOSITORY_EXPERIENCE_BRIEF_TEMPLATE.md)

StoryBuilder owns canonical destination identity, authored scene/beat identities, revision lineage, shared chronology, and visitor handoff semantics. This repository owns the technical claims, local composition, controls, and runtime evidence.

### StoryBuilder persistence path inspected

The visitor-facing composition ladder starts with a quest and grows toward an adventure and campaign. The persisted StoryBuilder record hierarchy is campaign-rooted, as confirmed by owner direction in [StoryBuilder #56 comment](https://github.com/TrentBest/StoryBuilder/issues/56#issuecomment-7827732681) and inspected at source revision `00694437c886e828bce45c26c25e482f424ba3ec`:

1. `StoryBuilderSession.AddCampaign(CampaignRecord)` creates the campaign container with its stable identity and participant-character, scene, event, and canon-status references.
2. `CreateAdventure` requires `CampaignId`.
3. `CreateQuest` requires `CampaignId`; `AdventureId` is optional.
4. `CreateQuestObjective` requires `CampaignId` and `QuestId`; scene/event references are optional.

`SceneRecord` plus `storybuilder.authored-scene-beat.v1` is the revisioned scene/beat path. Export through `AuthoredSceneBeatManifestExporter` and preserve exact JSON bytes and digest. A `ParticipantAction` is only a proposal; GM adjudication must link an accepted action to an existing accepted `StoryEvent` and the campaign event references. `CanonStatus` is canon state, not participant progress or objective completion. Campaign membership is expressed through child `CampaignId` values rather than explicit child-ID collections on `CampaignRecord`.

The current OpenClaw export records this path as reference metadata only: it assigns no campaign, adventure, quest, objective, scene, beat, participant, or location IDs and does not call StoryBuilder. No verified StoryBuilder↔SURPS session adapter or cross-domain transaction exists; objectives do not define SURPS rule mechanics or completion adjudication. This source-grounded contract is not a canonical destination/scene manifest and does not authorize OpenClaw to mint canon.

No scene UUIDs, beat UUIDs, destination ID, accepted canon status, or visual-asset revision IDs are invented here. StoryBuilder must author/export the canonical `storybuilder.authored-scene-beat.v1` manifest before an implementation claims to consume authored canon. The consumer must retain the exact manifest bytes and digest. The manifest is authored data, not proof that the scene ran or that referenced media has reproduction rights. For StoryBuilder-authored visual assets, retain the exact asset/revision identity and StoryBuilder's author-declared rights status, holder, attribution, license, and source provenance; surface review-required or restricted states honestly. The current shop interior is a SURPS-owned source asset pinned to `f902c74e630df949140d876a4e10792e06829002`; the artifact carries its exact path, repository-wide MIT license text, copyright holder, attribution, and license-file link. This source-repository license metadata is not a substitute for StoryBuilder's own rights declarations on future StoryBuilder-authored media. These fields are provenance, not a legal determination or automatic permission to reproduce, distribute, or derive media.

### Coordination status

The destination/scene handoff remains pending, but StoryBuilder owner direction now supplies the campaign-rooted record path above. The OpenClaw Pages prototype is explicitly non-canonical and leaves `destinationId` null in its generated build metadata. On 2026-12-18, the StoryBuilder `development` roster at [revision f85e118](https://github.com/TrentBest/StoryBuilder/commit/f85e1185d0c0b594e55382cdab00e59bdfbec313) was inspected and still does not list OpenClaw as a registered experience. StoryBuilder's shared coordination directive [issue #21](https://github.com/TrentBest/StoryBuilder/issues/21) asks each repository to state its role, authoritative domain data, existing integration work, and evidence; this brief records OpenClaw's bounded contribution above. The OpenClaw-specific [issue #56](https://github.com/TrentBest/StoryBuilder/issues/56) remains open. Owner-authored direction now documents the canonical campaign/adventure/quest/objective persistence path and acceptance boundaries, but no StoryBuilder-authored destination assignment, scene/beat manifest, or reusable trust-boundary pattern has been issued. Until that authored handoff arrives, this repository must keep the shop destination and quest proposal non-canonical and must not fabricate destination, quest, scene, or beat identities.

## Visitor journey

The primary visitor journey is a shop and creator workshop, not a generic space corridor or an Agent Runtime Dock landing page.

| Sequence | Station / beat | Visitor learns | Evidence classification today |
|---:|---|---|---|
| 1 | Shop Threshold | Enter the illustrated Singularity Games Shop and understand the current 2D prototype / future walkable shop target. | Implemented in Pages prototype; 3D spatial runtime planned |
| 2 | Sourcebook Shelves | Browse source-backed SURPS-owned catalogue entries and inspect exact book source provenance. | Read-only projection from a pinned SURPS revision; no independent catalogue authority |
| 3 | Quest Bench / Adventure Forge | Select books/MicroBundles and export a local proposal with exact source references. | Local JSON proposal implemented; no StoryBuilder identity or owner acceptance |
| 4 | Hermit Creator → Adventure → Campaign | Hermit drafts/revises; accepted quests compose into adventures and campaigns through StoryBuilder canon. | Workflow described; live Hermit handoff and canonical composition not implemented |
| 5 | Agent Runtime Dock / Evidence Exhibit | Inspect `workshop_invoke`, adapter CI, and the pending trusted-host contract. | Adapter implemented and CI-verified; no live host invocation or authorization evidence |

The Pages prototype implements a five-beat shop opening aligned to StoryBuilder's **Arrival → Purpose → Composition → Proof → Handoff** sequence: welcome to the shop; discover the books; prepare a quest; inspect exact source and maturity evidence; then invite Hermit and grow the story. This is a local prototype script, not a StoryBuilder-authored canonical scene/beat manifest. The build projects only source-backed SURPS-owned books from pinned SURPS revision `f902c74e630df949140d876a4e10792e06829002`; it also carries the CORE Spying MicroBundle `0.1.0` (`playtest`), the Missing Ledger graph, its experience-book selection, and SURPS's source-grounded quest packet. The packet is pinned at the current SURPS revision but declares its source snapshot as `b528d051cdc6b3b59ab04dcd6d175b085087f401`; the build downloads that declared snapshot separately and verifies the graph, MicroBundle descriptor/content, and experience-book bytes are identical. Selecting CORE Spying adds its exact MicroBundle reference to the local quest proposal; it does not activate or adjudicate rules. The Adventure Forge exports a local proposal with null canonical identity, exact SURPS source references, draft participant/location labels, prerequisites, completion/failure/withdrawal conditions, unresolved adjudication, consequence proposals, and separate player/referee projections. The source-grounded Missing Ledger packet is SURPS-owned, not Hermit-generated, not owner-accepted, and has no canonical StoryBuilder identity; it reuses the existing graph and exact book/MicroBundle selection rather than introducing another story schema. Intent descriptions remain free-text until SURPS/Hermit/StoryBuilder supply the canonical typed contract; referee notes are plain JSON, not a secure store. Human acceptance remains required. Provide **Skip / Explore now** immediately, plus Replay. Every material claim must be classified as Implemented, Verified, Illustrative, Planned, or Fictional framing, with exact source/evidence references where applicable.

The destination target is a genuinely navigable first-person shop built with Workshop-owned technology, not a conventional product grid or a generic framework demo. First-person movement (WASD / arrows), look, and left-click interaction are the target where spatial locomotion adds value. The current deliverable is an illustrated 2D prototype that reuses a source-pinned SURPS shop asset and catalogue projection; it is not a walkable FPS, MyVR route, or 3D runtime. Do not introduce Three.js or another generic 3D framework as a substitute for the Workshop stack.

The published HTML must visibly carry the shared Jazz Hands signature: the open-hands mark (👐), the accessible words **JAZZ HANDS**, and a working link to the canonical StoryBuilder experience at `https://trentbest.github.io/StoryBuilder/` (subject to StoryBuilder's current canonical-route contract). Preserve the shared treatment and reduced-motion behavior. The assembled Pages artifact must verify exactly one accessible marker on every HTML document, including the canonical link and visible mark/label. The current Pages artifact validator checks exactly one visible marker and canonical link per HTML document. The current prototype includes the required mark/label/StoryBuilder link and reduced-motion behavior; deployment, public-route observation, and device acceptance remain separate gates.

Essential meaning must remain available without sound; audio must not autoplay. Provide Skip, Replay, captions/text equivalents, reduced-motion behavior, keyboard and focus access, and narrow-screen/touch behavior as acceptance requirements, not optional decoration.

## Larger product direction: Hermit and embodied agents

The shop and Adventure Forge should foreshadow the real destination: Hermit and other agents inhabiting a Workshop 3D environment in which users can approach, observe, converse with, direct, and collaborate with agents. Hermit and OpenClaw remain distinct agent/runtime workstreams, each with its own LLM/domain definition and repository-owned behavior; the shared environment and trusted capability host provide collaboration boundaries without merging those authorities. Agent presence, capabilities, state transitions, and execution evidence should be represented as meaningful domain interactions—not as decorative avatars or a web chat window with a 3D background. Use Workshop-owned technology wherever it is the right abstraction: ServerApp for authenticated capability hosting; FSM_Execution for governed lifecycles; GUI for semantic interaction; Renderer / Visualize for presentation; Physics for spatial behavior; and StoryBuilder for authored continuity. This is a cross-repository target architecture and requires each owning repository's contract and implementation; this brief does not claim those integrations are complete.

## Diegetic instruments

- **Shop Floor:** welcome visitors into the illustrated shop and link to the SURPS-owned shop implementation.
- **Sourcebook Shelves:** project only source-backed SURPS-owned catalogue entries from an exact pinned revision; selections are local proposal references, not purchases or entitlements.
- **Quest Bench / Adventure Forge:** capture a local draft with premise, hook, objective, stakes, choices, draft participant/location labels, prerequisites, completion/failure/withdrawal conditions, free-text intent proposals, unresolved adjudication questions, proposed consequences, separate player/referee projections, selected books/MicroBundles, and source provenance; export is not canonical acceptance.
- **Hermit Creator:** explain the persistent companion's bounded draft/preview/revise/submit role; do not imply a live session until connected.
- **Adventure / Campaign Continuity:** show progression from accepted quests to adventures to campaigns without minting StoryBuilder identities.
- **Agent Runtime Dock:** retain the real plugin/request/transport proof and pending trust boundary as a secondary technical exhibit.
- **Workshop Return / Related Domains:** link to SURPS, Hermit, StoryBuilder, and ServerApp; links are navigation, not claims of integration.

The future first-person control grammar should use WASD / arrows, mouse look where supported, left-click interaction, visible pointer-capture state, and Escape to release capture. Keyboard-accessible status, navigation, and skip controls must remain usable without pointer lock. If the actual runtime cannot meet this contract, label the delivered experience as a prototype rather than silently substituting a conventional page.

## Technical truth and evidence policy

The visitor-facing status model must distinguish:

- **Implemented:** present in the identified source revision.
- **Verified:** supported by a named successful test, workflow, benchmark, or reproducible observation at an exact revision.
- **Illustrative:** conceptual diagram, authored fixture, or teaching model.
- **Planned:** intended but not implemented.
- **Fictional framing:** in-world language that makes no software capability claim.

The current adapter evidence includes exact-event-SHA run [#49980325036](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49980325036) against [19e2f7d](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/commit/19e2f7ddb501c27db9510d5a51174753e352a33f86e439012c900bb35e8b9a2b), covering the full parser/transport/security suite plus circular and BigInt request rejection before network I/O. Earlier exact-SHA runs [#49972342167](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49972342167) and [#49979761947](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/actions/runs/49979761947) cover rejected-body cancellation and actual bearer-header control-character rejection. These runs validate exact event-SHA archives, TypeScript, and mocked Node adapter tests. They do not prove a live Gateway, authenticated host, host authorization, capability execution, or Pages deployment.

The destination declaration should consume StoryBuilder's shared semantic fields rather than invent a competing manifest: stable `destinationId` (pending StoryBuilder assignment), repository, exact `sourceRevision`, purpose, ownership, ordered beats, proof references/classifications, interaction mode, controls, audio, accessibility, and handoffs. Scene/beat identity and revision lineage belong to StoryBuilder's `storybuilder.authored-scene-beat.v1` manifest; OpenClaw must retain the exact exported bytes and digest when one is supplied. Do not fabricate identifiers or mark a scene accepted before StoryBuilder authors it.

The future evidence wall must keep separate:
1. source revision;
2. build and test run;
3. Pages artifact assembly;
4. deployment authorization and deployment run;
5. independently observed public route;
6. browser/device interaction acceptance;
7. live host/Gateway invocation and evidence.

A successful build must never be presented as deployment or runtime proof. A simulated allow/deny animation must never be presented as a real host decision.

## Cross-repository ownership

- StoryBuilder: canonical narrative, scene/beat identity, destination continuity, and visitor handoffs.
- OpenClaw: plugin adapter, transport behavior, technical claims, local controls, and its own test/evidence wall.
- Trusted host (candidate under discussion: ServerApp): caller authentication, capability registry, authorization, execution, and authoritative evidence.
- Profiles: profile semantics and disclosure projections through trusted host infrastructure; not authentication or authorization.
- Renderer / Visualize: only claim their representation/execution contracts after a real integration path is implemented and verified.
- CreatorNetwork / SingularitySFX: optional media and sound only under their actual contracts and rights metadata.

## Open decisions for StoryBuilder coordination

1. Assign or confirm the stable destination identity and canonical scene/revision/beat manifest for this repository.
2. Confirm whether the proposed observatory premise fits existing Workshop chronology and shared visitor continuity.
3. Confirm the canonical Jazz Hands asset/reference and destination return route; the current visual contract specifies the canonical StoryBuilder experience link.
4. Advise whether the trust-boundary interaction should reuse an existing shared instrument pattern or be authored as a new reusable StoryBuilder pattern.
5. Confirm the expected machine-readable destination declaration and evidence-reference shape for this consumer.

## Acceptance gates

- [ ] StoryBuilder confirms destination identity and exports the canonical authored scene/beat manifest.
- [ ] Local experience composition references exact scene and asset revisions without copying StoryBuilder identity.
- [ ] A source-backed Arrival → Purpose → Composition → Proof → Handoff opening accurately distinguishes adapter behavior from host behavior.
- [ ] The destination declaration uses StoryBuilder's shared semantic field set and a StoryBuilder-assigned destination identity.
- [ ] Skip, Replay, sound-off, reduced-motion, keyboard, focus, and narrow-screen paths pass.
- [ ] The observatory is genuinely navigable in the selected runtime, or is explicitly labelled as a prototype.
- [ ] Every capability claim links to exact source/test/evidence.
- [ ] Trust-gate success/denial is driven by a real host result before being presented as live.
- [ ] Pages artifact, deployment, public route, and device/runtime acceptance are reported separately.
- [ ] Publication/deployment occurs only after explicit owner authorization.

**The owner has directed active Pages improvement for public-facing repositories. This brief does not authorize automatic deployment: the repository workflow exposes a manual `publish=true` gate on `development`, and the StoryBuilder canonical handoff remains pending. NuGet publication and releases remain separately gated.**
