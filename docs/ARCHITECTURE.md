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
- host-controlled authorization and lifecycle;
- inspectable results rather than opaque claims of completion.

## How

### Ownership boundaries

| Concern | Owning component |
|---|---|
| External agent runtime, tools, and channels | OpenClaw |
| OpenClaw-specific integration adapters | This repository |
| Content-production planning and editorial workflow | Hermit |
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
2. resolving the requested capability against an explicit allowlist;
3. validating the request against the capability contract;
4. applying authorization and execution policy;
5. enforcing cancellation, timeout, and resource limits;
6. returning a structured outcome and available evidence.

An adapter must fail closed when required identity, authorization, capability, or validation information is absent.

### Intended invocation flow

```text
OpenClaw agent
    |
    v
OpenClaw integration adapter
    |
    v
Request validation + capability allowlist
    |
    v
Trusted host authorization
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

The first runtime adapter is a native OpenClaw plugin registering `workshop_invoke` through the OpenClaw plugin SDK. Its request transport is documented in [OpenClaw plugin adapter](OPENCLAW_PLUGIN.md). The plugin forwards a bounded request to a fixed operator-configured endpoint; it does not decide capability authorization. The Workshop host endpoint and canonical response contract remain to be implemented and verified.

### First acceptance proof

The first vertical slice should:
1. expose one deliberately small Workshop-owned capability;
2. make it discoverable and invocable through a supported OpenClaw integration mechanism;
3. reject unknown and unauthorized capability requests;
4. return a typed success or failure outcome;
5. preserve evidence sufficient to identify what actually ran;
6. include a reproducible local setup and automated tests.

A suitable first capability should be deterministic, low-risk, and independent of content publishing. Once the boundary is proven, Hermit can consume it as one of its production capabilities without moving Hermit's editorial workflow into this repository.

## See it in a minute

No end-to-end invocation is currently available. The diagram above is the intended trust boundary, not a screenshot or proof of a running integration. The implementation status document records this distinction.

## Choose your next step

- Establish the transport adapter against the actual supported OpenClaw interface.
- Implement and test the narrow capability contract and fail-closed host boundary.
- Add a reproducible end-to-end proof before claiming operational integration.
