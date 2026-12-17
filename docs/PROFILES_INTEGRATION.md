# Profiles integration boundary

## What

[TheSingularityWorkshop.Profiles](https://github.com/TrentBest/TheSingularityWorkshop.Profiles) is the Workshop's provider-neutral domain for entity profiles, claims, disclosure rules, observer-specific representations, relationships, assumptions, and provider-qualified external identity-binding contracts.

OpenClaw integration may use Profiles through a trusted Workshop host. The native OpenClaw plugin does not directly load profile data, authenticate users, or decide which profile representation an agent may receive.

## Why

Agent context can contain private or audience-restricted information. Supplying a complete profile to an agent would collapse identity, disclosure, and authorization into one unsafe handoff. The intended boundary is to establish the caller outside the model, resolve the associated domain profile in trusted infrastructure, and provide only the representation needed for the authorized task.

Profiles is a domain package, not an identity provider, authentication system, authorization enforcement layer, database, or transport. Its external identity binding is a mapping contract—not proof that a caller is authenticated or owns an account.

## How

### Responsibility split

| Concern | Owner |
|---|---|
| OpenClaw tool registration and bounded transport | This repository |
| Establishing an authenticated principal | Trusted host authentication integration |
| Mapping an authenticated provider subject to a Profile | Trusted host using Profiles binding contracts and a protected store |
| Entity claims, disclosure rules, exclusions, and observer-specific projection | Profiles domain |
| Authorization to invoke a capability or disclose profile context | Trusted host / security policy |
| Capability registry, execution, lifecycle, and evidence | Authenticated Workshop host and owning domain infrastructure |
| Agent runtime and prompt/tool orchestration | OpenClaw |

### Intended context path

```text
OpenClaw agent requests a capability
             |
             v
Native plugin transports bounded request
             |
             v
Trusted host establishes caller identity
             |
             v
Host resolves provider-qualified identity binding
             |
             v
Host loads the domain Profile
             |
             v
Host evaluates disclosure for this observer and purpose
             |
             v
Host authorizes capability and context handoff
             |
             v
Only the permitted representation enters agent context
```

This is a target integration flow, not an implemented end-to-end feature. ServerApp currently provides host-side OIDC and Profiles-binding infrastructure, but not the generic capability endpoint or canonical host response contract required here. See [Host discovery](HOST_DISCOVERY.md).

### Security invariants

- Never accept `ProfileId`, issuer, subject, or a requested identity binding from model-controlled tool arguments as proof of caller identity.
- The host must authenticate the caller before looking up an external identity binding. Provider-specific canonicalization and the binding store's atomic uniqueness requirements belong to trusted host infrastructure.
- A `ProfileExternalIdentityBinding` associates a profile with an external identity reference; constructing or retrieving it does not authenticate a caller, prove ownership, or grant authorization.
- Disclosure is not authorization enforcement. The host must separately authorize both the capability invocation and any profile-context handoff.
- Do not serialize or forward the complete mutable `Profile` to an agent or untrusted consumer. Use an observer-specific `ProfileRepresentation` and a purpose-limited context projection.
- A representation is not a deep immutable snapshot or concurrency primitive. The host must coordinate profile mutation and representation creation, and must avoid mutable claim values leaking across trust boundaries.
- Do not expose private identity links or external identity bindings in ordinary observer context.
- Do not infer verification, organizational membership, endorsement, licensing, or transaction permission from a profile claim or identity mapping.
- Missing identity, binding, disclosure context, or authorization must fail closed. Do not fall back to a public or default profile.

### Adapter contract impact

The current `workshop_invoke` request contains a capability identifier and untrusted input. It does not carry an authenticated profile identity. Keep it that way: transport authentication and trusted principal context must be established by the host from the configured integration credential or a future explicitly designed caller-authentication mechanism—not by trusting model-supplied identity fields.

The host may use Profiles to construct a narrowly scoped context for a capability, but it must not make the plugin or OpenClaw the authority for profile selection or disclosure. The host's canonical response contract should distinguish capability outcome from any profile context supplied to the agent and should avoid returning unnecessary identity metadata.

## See it in a minute

The Profiles repository already defines `ExternalIdentityReference`, `ProfileExternalIdentityBinding`, and `IProfileExternalIdentityBindingStore`, alongside the profile and representation domain. Those are usable integration seams for a host implementation. They do not provide a production identity provider, durable store implementation, host authentication, or authorization enforcement.

The OpenClaw adapter does not yet consume these contracts. No profile lookup, disclosure evaluation, or profile-context handoff has been demonstrated end to end.

## Choose your next step

- Identify the actual authenticated Workshop host and its identity/session contract before implementing profile lookup.
- Have the host owner select or implement a durable `IProfileExternalIdentityBindingStore` adapter with atomic uniqueness and appropriate audit/revocation handling.
- Define a purpose-bound context projection and authorization policy before exposing profile-derived context to an agent.
- Add host-backed positive and negative tests: authenticated mapped caller, unknown external subject, conflicting binding, excluded observer, undisclosed claim, missing authentication, and denied capability.
