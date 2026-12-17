# Implementation status

This page distinguishes repository artifacts from capabilities that have been demonstrated in a running system.

## What exists in this repository

- Repository working agreements in `AGENTS.md`.
- .NET 10 SDK baseline in `global.json`.
- Initial domain and trust-boundary architecture in [Architecture](ARCHITECTURE.md).
- Documentation navigation in [Documentation index](README.md).

## Not yet implemented or demonstrated

- OpenClaw transport/protocol adapter.
- Capability discovery and invocation against a running OpenClaw instance.
- Workshop capability contract and concrete capability implementation.
- Host authentication and authorization integration.
- Structured execution outcomes and evidence propagation.
- Cancellation, timeout, and resource-governance behavior.
- Automated tests, including denied/unknown capability cases.
- Reproducible end-to-end demonstration.
- StoryBuilder-coordinated immersive Pages experience.

## Acceptance evidence required

The first integration milestone is complete only when all of the following are reproducible:

- [ ] Supported OpenClaw integration mechanism identified and documented.
- [ ] A real OpenClaw agent can discover and invoke one allowlisted Workshop capability.
- [ ] The host, not the agent, makes the authorization decision.
- [ ] Unknown and unauthorized requests fail closed.
- [ ] Success and failure are returned as structured outcomes.
- [ ] Evidence identifies the capability and execution result without leaking secrets.
- [ ] Automated tests pass.
- [ ] Setup and demonstration instructions work from a clean checkout.

## Publication and deployment

NuGet publication, GitHub release creation, and Pages deployment are not authorized by this status document. They require explicit owner approval. The active development source is the `development` branch.
