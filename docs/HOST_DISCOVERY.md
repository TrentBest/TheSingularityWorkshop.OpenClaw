# Host discovery

## Finding

The strongest existing host-side candidate for the OpenClaw integration is [TheSingularityWorkshop.ServerApp](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp), inspected on its `development` branch. It already contains meaningful authentication and Profiles-binding infrastructure, but it is **not yet the generic Workshop capability host required by this repository**.

This assessment is source inspection only. No ServerApp source was changed as part of this work, and no live identity provider or remote endpoint was contacted.

At the time of this inspection, ServerApp exposed seven branches: `development`, `master`, and five additional feature/fix/work branches. That does not match the Workshop's canonical two-branch policy. This repository has not modified or deleted those refs; branch reconciliation belongs with the ServerApp owner.

## Existing ServerApp foundations

- `src/ServerApp.Authentication/ServerAppOidcAuthentication.cs` registers separate human and CiAi-producer JWT bearer schemes.
- The bearer configuration requires HTTPS metadata, issuer/audience/signature/lifetime validation, signed tokens, and bounded validated issuer/subject claims.
- Human profile resolution authenticates the dedicated human scheme, then resolves the exact issuer/subject pair through Profiles' `IProfileExternalIdentityBindingStore`.
- Human read and decision scopes are separate, and the policy also requires explicit approver ProfileId and repository allowlists.
- `src/ServerApp.FileStore` supplies the host-owned durable Profiles identity-binding adapter; see ServerApp's [external identity store design](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/blob/development/docs/EXTERNAL_IDENTITY_BINDING_STORE.md).
- ServerApp's [OIDC host-authentication documentation](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/blob/development/docs/OIDC_HOST_AUTHENTICATION.md) documents important limits and contract evidence.

## What the current listener actually exposes

ServerApp's `src/ServerApp.Host/Program.cs` currently:

1. validates the host and OIDC configuration before binding;
2. binds only to a numeric loopback address;
3. enables authentication and authorization middleware;
4. maps `GET /health/live`; and
5. maps the CiAi artifact-notice receiver.

It does not currently map a generic capability discovery or invocation endpoint. The human OIDC/profile resolver is a host service, not proof that a human capability route exists. The host documentation also says no live issuer/token exchange has been performed.

Therefore:
- do not configure the OpenClaw plugin to call `/health/live`;
- do not repurpose the CiAi artifact-notice receiver as a capability API;
- do not treat the presence of OIDC middleware as proof of a live authenticated integration;
- do not invent a host response schema or evidence identifier in the OpenClaw adapter.

## Contract work still required

The host owner and OpenClaw owner need to agree on:

- a versioned capability request and response contract;
- the authentication model for the OpenClaw Gateway service principal, distinct from human and CiAi producer identities;
- host-owned capability registration and allowlisting;
- explicit authorization semantics and denial codes;
- bounded execution, cancellation, and timeout behavior;
- evidence references that resolve to actual host execution records;
- profile-context handoff as a separate, purpose-limited authorization decision;
- loopback development and future approved HTTPS ingress behavior;
- positive and negative host-backed contract tests.

A deterministic, low-risk capability should be selected from an existing Workshop domain rather than invented as a generic shell or arbitrary command facility.

## Ownership and current decision

The owner has selected **ServerApp** to own the trusted capability-host boundary for OpenClaw and Hermit. This is now an owner decision, not merely a candidate assessment. ServerApp owns caller authentication, capability registration, authorization, bounded execution lifecycle, and authoritative evidence. OpenClaw remains the agent-runtime adapter: it transports bounded requests and returns host-authored outcomes; it does not establish model-selected identity or grant permission.

The selection does not mean the endpoint already exists. ServerApp's current host composition still lacks the generic capability discovery/invocation route and the distinct OpenClaw Gateway service-principal flow. Existing Human and CiAi producer OIDC schemes must remain isolated. The OpenClaw principal requires its own explicitly configured issuer, audience, subject, and narrow scope; no defaults or guessed credentials are acceptable. The host must fail startup or reject invocation when required identity configuration is absent.

The first production capability should be a deterministic, read-only SURPS shop-experience discovery operation, once SURPS confirms its canonical machine-readable projection. Until that source artifact is accepted, a deterministic fixture may be used only in contract tests and must never be presented as production discovery. Do not substitute the generated catalogue, book-selection schema, render snapshot, or a guessed manifest for the missing owner-approved projection.

The OpenClaw adapter remains transport-only. Until the host contract, principal, endpoint, and host-backed positive/negative proof exist, the plugin is not an operational capability gateway.

## Versioned host contract proposal

ServerApp has now committed a reviewable proposal at [OPENCLAW_CAPABILITY_HOST_CONTRACT.md](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/blob/development/docs/OPENCLAW_CAPABILITY_HOST_CONTRACT.md) on its `development` branch. It preserves the existing adapter request shape and its string-valued `contractVersion: "1"`, and defines the proposed host-owned immutable destination tuple, structured outcomes, evidence/replay gates, and separate Gateway service-principal configuration gate.

This is still a proposal, not a frozen wire contract or implemented endpoint. ServerApp CI run [#1526](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/actions/runs/50727289299) passed after the proposal commit. ServerApp and OpenClaw still need owner agreement on the exact response envelope and service-principal policy, and the real positive/denied Gateway-to-host proof remains outstanding.

## Coordination tracking

The cross-repository host implementation and contract are tracked in [ServerApp issue #31](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/31), linked to [OpenClaw issue #1](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/issues/1). The owner decision is recorded in the ServerApp issue discussion. The two repositories must agree the versioned response/evidence envelope and service-principal configuration before either side claims an operational integration.

A fresh branch-list inspection on 2026-12-17 still found seven ServerApp refs: `development`, `master`, and five noncanonical feature/fix/work refs. The ServerApp `development` branch remains the inspection source; its default branch is `master`. This is a Sith-policy finding only. OpenClaw has not modified ServerApp branches, and no branch cleanup is authorized by this integration work.

## Verified follow-up — 2026-12-21

ServerApp has now implemented and passed its **test-only immutable destination registry/resolver** on `development`:

- Implementation: [OpenClawDestinationRegistry.cs](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/blob/development/src/ServerApp.Host/OpenClawDestinationRegistry.cs).
- Deterministic checks: [ServerApp.OpenClaw.ContractChecks](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/tree/development/tests/ServerApp.OpenClaw.ContractChecks).
- Exact-head CI: [ServerApp run #1531](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/actions/runs/50729620780) passed, including the destination-registry contract checks.

The tested slice validates immutable registration metadata, exact-ID resolution, safe relative paths, source commit shape, owner-approved maturity, and SHA-256 verification of supplied artifact bytes. Unknown IDs, malformed registrations, traversal paths, duplicate IDs, digest mismatches, and unapproved production registrations are rejected.

**This advances the host foundation but does not change the integration verdict.** There is still no production HTTP capability route, dedicated Gateway OIDC principal, production SURPS destination registration, or host-authored live invocation evidence. The SURPS owner decision on the canonical discovery projection remains open; the existing shop brief, generated book catalogue, book-selection schema, and Economy integration document are not interchangeable. The request envelope currently proposed by ServerApp retains the adapter's string-valued `contractVersion: "1"`, but the response/evidence envelope and principal policy are not yet frozen.

Next gates remain:
1. SURPS confirms the canonical read-only discovery projection, stable experience ID, schema/version, maturity and provenance.
2. ServerApp and OpenClaw freeze the exact response envelope, denial behavior, and dedicated Gateway principal configuration.
3. ServerApp implements the authenticated bounded route and host-authored evidence.
4. A pinned, running OpenClaw Gateway proves one real allowed invocation and one real denied/unknown invocation.
5. OpenClaw's visitor walkthrough displays those actual host outcomes and trace.

The branch inventory remains seven refs at the last ServerApp inspection: `development`, `master`, and five noncanonical branches. No branch was merged, deleted, or force-updated. NuGet and `master` remain untouched.
