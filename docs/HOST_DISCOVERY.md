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

ServerApp is the best evidenced candidate to coordinate with, not an automatically selected final owner. Its current domain is host-side operations, persistence, and governance; the generic capability API is a product/architecture decision that should be agreed with its owner before implementation.

The OpenClaw adapter remains transport-only. Until the host contract and endpoint exist, the plugin is not an operational capability gateway.

## Coordination tracking

The cross-repository host decision is now tracked in [ServerApp issue #31](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/31), linked to [OpenClaw issue #1](https://github.com/TrentBest/TheSingularityWorkshop.OpenClaw/issues/1). The request is deliberately framed as a decision and contract exercise: ServerApp must confirm ownership before either side implements a new endpoint or service-principal scheme.

A fresh branch-list inspection on 2026-12-17 still found seven ServerApp refs: `development`, `master`, and five noncanonical feature/fix/work refs. The ServerApp `development` branch remains the inspection source; its default branch is `master`. This is a Sith-policy finding only. OpenClaw has not modified ServerApp branches, and no branch cleanup is authorized by this integration work.
