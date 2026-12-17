# OpenClaw Archive / Capability Observatory — StoryBuilder experience brief

**Status:** proposed consumer brief; not canonical StoryBuilder scene content  
**Experience owner:** TheSingularityWorkshop.OpenClaw  
**Narrative and continuity owner:** StoryBuilder  
**Navigation target:** first-person observatory, subject to actual runtime capability  
**Pages status:** not implemented; no Pages workflow, scene runtime, or deployment is claimed

## Purpose

Introduce OpenClaw as an external agent runtime and this repository as the narrow Workshop adapter boundary. Let visitors inspect how an agent request crosses into a trusted Workshop host, where identity, capability resolution, authorization, execution, and evidence belong.

The experience must teach one central rule: **the agent may request; only the trusted host may authorize and report execution.**

## Canonical StoryBuilder handoff

This brief consumes, but does not replace, StoryBuilder's shared contracts:

- [Authored scene/beat contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/AUTHORED_SCENE_BEAT_CONTRACT.md)
- [Normative authored-scene-beat.v1 schema](https://github.com/TrentBest/StoryBuilder/blob/development/contracts/authored-scene-beat.v1.schema.json)
- [Cinematic Pages Experience Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/CINEMATIC_PAGES_EXPERIENCE_CONTRACT.md)
- [Repository Cinematic and Navigation Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/REPOSITORY_CINEMATIC_AND_NAVIGATION_CONTRACT.md)
- [Jazz Hands Visual Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/JAZZ_HANDS_VISUAL_CONTRACT.md)
- [Repository Experience Brief template](https://github.com/TrentBest/StoryBuilder/blob/development/docs/REPOSITORY_EXPERIENCE_BRIEF_TEMPLATE.md)

StoryBuilder owns canonical destination identity, authored scene/beat identities, revision lineage, shared chronology, and visitor handoff semantics. This repository owns the technical claims, local composition, controls, and runtime evidence.

No scene UUIDs, beat UUIDs, destination ID, accepted canon status, or visual-asset revision IDs are invented here. StoryBuilder must author/export the canonical `storybuilder.authored-scene-beat.v1` manifest before an implementation claims to consume authored canon. The consumer must retain the exact manifest bytes and digest. The manifest is authored data, not proof that the scene ran or that referenced media has reproduction rights. For every referenced visual asset, retain the exact asset/revision identity and StoryBuilder's author-declared rights status, holder, attribution, license, and source provenance; surface review-required or restricted states honestly. These fields are provenance, not a legal determination or automatic permission to reproduce, distribute, or derive media.

### Coordination status

The handoff remains pending. On 2026-12-17, the StoryBuilder `development` roster at [revision 7e6a2bf](https://github.com/TrentBest/StoryBuilder/commit/7e6a2bff9b768f95236f92f82dc2e16066f7a597) was inspected and does not yet list OpenClaw as a registered experience. [StoryBuilder issue #56](https://github.com/TrentBest/StoryBuilder/issues/56) remains open; its ten comments are owner-authored requests and status updates, with no StoryBuilder-authored destination assignment, canonical manifest, or reusable trust-boundary pattern supplied yet. Until that authored handoff arrives, this repository must keep the observatory proposal non-canonical and must not fabricate destination or scene identities.

## Visitor journey

The proposed instrument is a capability observatory/archive, not a generic space corridor.

| Sequence | Station / beat | Visitor learns | Evidence classification today |
|---:|---|---|---|
| 1 | Threshold: Agent Runtime Dock | OpenClaw supplies the external agent runtime; it is not Workshop domain authority. | Implemented adapter architecture; cinematic scene planned |
| 2 | Adapter Instrument | `workshop_invoke` accepts a capability identifier and object input; endpoint and bearer token are operator-configured, not model arguments. | Implemented in source; exact-SHA CI verified for adapter tests |
| 3 | Trust Boundary / Host Gate | The host must authenticate the caller, resolve an allowlisted capability, validate input, and authorize independently. | Architecture/design contract; generic host route not implemented |
| 4 | Capability Foundry | A host-registered Workshop capability executes under domain ownership and bounded policy. | Planned; no live capability registry or invocation demonstrated |
| 5 | Evidence Archive / Visitor Handoff | Structured outcomes and evidence must come from the host; build, tests, deployment, and runtime proof are separate. | Adapter returns host response; real host evidence propagation not demonstrated |

The opening should follow StoryBuilder's canonical five-beat sequence: **Arrival → Purpose → Composition → Proof → Handoff**, targeting **20–45 seconds** unless this subject justifies another duration. For this repository: establish the OpenClaw runtime dock; explain the adapter's purpose and authority boundary; place it in the Workshop host/Profiles/Execution ecosystem without implying integrations; demonstrate the real `workshop_invoke` adapter behavior; then introduce the observatory controls and visitor's next action. Provide **Skip / Explore now** immediately, plus Replay. Every material claim must be classified as Implemented, Verified, Illustrative, Planned, or Fictional framing, with exact source/evidence references where applicable.

The destination target is a genuinely navigable spatial 3D observatory, not a conventional landing page dressed as science fiction. First-person movement (WASD / arrows), look, and left-click interaction are the default where spatial locomotion adds learning value. If the selected runtime cannot yet deliver that, label the experience as a prototype and record the missing runtime work; do not silently substitute a flat page.

The published HTML must visibly carry the shared Jazz Hands signature: the open-hands mark (👐), the accessible words **JAZZ HANDS**, and a working link to the canonical StoryBuilder experience at `https://trentbest.github.io/StoryBuilder/` (subject to StoryBuilder's current canonical-route contract). Preserve the shared treatment and reduced-motion behavior. The assembled Pages artifact must verify exactly one accessible marker on every HTML document, including the canonical link and visible mark/label. This repository currently has no Pages artifact or workflow, so this is an acceptance requirement—not a claim of implementation.

Essential meaning must remain available without sound; audio must not autoplay. Provide Skip, Replay, captions/text equivalents, reduced-motion behavior, keyboard and focus access, and narrow-screen/touch behavior as acceptance requirements, not optional decoration.

## Diegetic instruments

- **Runtime Dock:** identify OpenClaw and the supported native plugin surface.
- **Adapter Instrument:** show the actual versioned request envelope, operator-controlled destination, and transport bounds.
- **Trust Gate:** show distinct caller authentication, capability lookup, authorization, and execution stages. Until host-backed tests exist, this is explicitly a conceptual flow—not an interactive authorization decision.
- **Evidence Archive:** expose the exact source revision, CI run, test scope, and remaining gaps from repository-owned structured status.
- **Workshop Return / Related Domains:** link to the actual host candidate and StoryBuilder; links are navigation, not claims of integration.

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

**No Pages deployment, publication, or release is authorized by this brief.**
