# Architecture

## What

TheSingularityWorkshop.OpenClaw is an integration boundary between OpenClaw and capabilities owned by The Singularity Workshop. Its job is to translate between an external agent runtime's invocation model and explicit Workshop capability contracts.

It is not an agent framework, a replacement for OpenClaw, or a second implementation of Hermit's content-production workflow.

## Why

Agent runtimes are useful orchestration environments, but they should not become the authority for every domain operation they can request. A capability boundary allows an agent to ask for work while a trusted host retains control over what may execute, how it executes, and what evidence is returned.

This separation supports:
- least-privilege capability exposure;
- stable domain contracts independent of one agent runtime;
- explicit validation and failure semantics;
- host-controlled identity, authorization, and lifecycle;
- inspectable results rather than opaque claims of completion.

## How

### Ownership boundaries

| Concern | Owning component |
|---|---|
| External agent runtime, tools, and channels | OpenClaw |
| OpenClaw-specific integration adapters | This repository |
| Entity profiles, claims, disclosure, and observer-specific representations | Profiles |
| Authentication, principal establishment, and authorization enforcement | Trusted host / security infrastructure |
| Higher-level agentic planning and cross-destination orchestration | OpenClaw |
| Persistent visitor-facing companion, embodiment intent, local interaction and turn-taking | Hermit |
| Content-production and creator workflow implementation | Hermit, invoked within the OpenClaw strategic plan and governed by owning domains |
| Audience, creator identity, and publication delivery | CreatorNetwork |
| Narrative structure, scenes, and beats | StoryBuilder |
| Rendering and visual representation | Renderer and Visualize |
| Deterministic sound artifact generation | SingularitySFX |
| Governed operation execution, lifecycle, and evidence | FSM_Execution / authenticated host |
| MicroBundle composition and runtime | FSM_COS |
| Provider-neutral inference transport | HeadlessAi, where selected by the owning workflow |
| Repository development and software publication authority | CiAi |

These boundaries are design constraints, not claims that every integration is already implemented.

### Trust model

OpenClaw may request an operation. It must not be able to grant itself permission, expand the host's allowlist, impersonate an authorized principal, bypass lifecycle controls, or assert that an operation succeeded without a returned result.

The trusted host is responsible for:
1. authenticating the caller where required;
2. resolving provider-qualified identity bindings only after authentication;
3. evaluating Profiles disclosure policy for the authenticated observer and the specific context purpose;
4. resolving the requested capability against an explicit allowlist;
5. validating the request against the capability contract;
6. separately authorizing the capability invocation and any profile-context handoff;
7. enforcing cancellation, timeout, and resource limits;
8. returning a structured outcome and available evidence.

Profiles supplies domain semantics and projection behavior; it does not authenticate callers or enforce authorization across host boundaries. A profile identity binding is a mapping contract, not proof of authentication or account ownership. See [Profiles integration boundary](PROFILES_INTEGRATION.md) for the detailed invariants.

An adapter must fail closed when required identity, authorization, capability, or validation information is absent.

### Intended invocation flow

```text
OpenClaw agent
    |
    v
OpenClaw integration adapter
    |
    v
Trusted host establishes authenticated principal
    |
    +----> Profiles binding lookup + observer-specific projection
    |
    v
Capability validation + host authorization
    |
    v
Workshop-owned capability / governed execution
    |
    v
Structured outcome + evidence
    |
    v
OpenClaw agent continues its task
```

The first runtime adapter is a native OpenClaw plugin registering `workshop_invoke` through the OpenClaw plugin SDK. Its request transport is documented in [OpenClaw plugin adapter](OPENCLAW_PLUGIN.md). The plugin forwards a bounded request to a fixed operator-configured endpoint; it does not decide capability authorization or resolve profile identity.

Owner direction now selects [ServerApp](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp) to own the trusted capability-host boundary for OpenClaw/Hermit; the decision and requested contract work are recorded in [ServerApp issue #31](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/31). Its current source provides separate human and CiAi-producer OIDC schemes, a Profiles-backed external-identity binding adapter, and a loopback HTTP host for liveness plus the CiAi artifact-notice receiver. It does **not** yet expose a generic Workshop capability registry/invocation endpoint or an OpenClaw service-principal contract. The human OIDC/profile-resolution and read-versus-decision policy exist as host services, but there is no mapped human capability endpoint and no live issuer/token exchange evidence. See [Host discovery](HOST_DISCOVERY.md). The owner decision is architectural direction, not implementation or runtime proof; ServerApp and OpenClaw must agree the versioned contract before either side implements a speculative endpoint.

### First acceptance proof

The first vertical slice should:
1. expose one deliberately small Workshop-owned capability;
2. make it discoverable and invocable through a supported OpenClaw integration mechanism;
3. reject unknown and unauthorized capability requests;
4. return a typed success or failure outcome;
5. preserve evidence sufficient to identify what actually ran;
6. include a reproducible local setup and automated tests.

A suitable first capability should be deterministic, low-risk, and independent of content publishing. Once the boundary is proven, Hermit can consume it as one of its production capabilities without moving Hermit's editorial workflow into this repository. The larger product direction is an immersive, spatial multi-agent Workshop: OpenClaw supplies agent runtime behavior; ServerApp remains the trusted capability gate; Workshop-owned systems supply agent embodiment, interaction, rendering, physics, lifecycle, and evidence. The 3D environment must be a real interaction surface for one or more agents, not merely a decorative shell around chat. This is the target architecture, not a claim that the spatial runtime or live multi-agent host integration exists today.

### Profile-context acceptance proof

Before any profile-derived information is passed to an agent, demonstrate:
- a host-authenticated principal mapped to a profile through a protected binding store;
- a purpose-specific observer representation rather than a raw `Profile`;
- a negative case for an unknown subject, excluded observer, undisclosed claim, and missing authorization;
- no leakage of private identity links, credentials, or unrelated claims.

These are future host-backed acceptance criteria, not current plugin features.

## See it in a minute

No end-to-end invocation or profile-context handoff is currently available. The diagrams above are the intended trust boundary, not screenshots or proof of a running integration. The implementation status document records this distinction.

## Choose your next step

- Establish the authenticated host and identity/session contract before implementing profile lookup.
- Implement and test the narrow capability contract and fail-closed host boundary.
- Add a reproducible end-to-end proof before claiming operational integration.
