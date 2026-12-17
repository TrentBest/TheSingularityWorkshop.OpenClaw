# Repository Agent Instructions

## Authority and branch policy

- Work only on `development`. It is the authoritative source for all ongoing development.
- Preserve exactly two branches: `development` and `master`.
- Do not create additional branches.
- Do not use, update, merge, or otherwise maintain `master` during development. It is the last-published snapshot; it becomes relevant only when the owner explicitly triggers publication.
- Do not delete branches, change repository visibility, publish NuGet packages, create releases, or deploy Pages without explicit owner authorization.
- Do not commit secrets, credentials, tokens, private keys, or personal data.

## Domain and architecture

- This repository integrates OpenClaw with The Singularity Workshop ecosystem. OpenClaw is an external agent runtime and integration surface, not the ecosystem's authority or source of domain truth.
- Prefer Workshop-owned deterministic capabilities, explicit contracts, host authorization, bounded execution, and inspectable evidence.
- Do not duplicate domain responsibilities owned by Hermit, CreatorNetwork, StoryBuilder, Renderer, Visualize, SingularitySFX, FSM_Execution, FSM_COS, HeadlessAi, or CiAi. Consume their contracts and coordinate changes with their owners.
- Keep provider/runtime-specific behavior behind adapters. Do not couple domain contracts to an assumed OpenClaw implementation detail.
- Never claim an integration, capability, test, or deployment exists unless the source and reproducible evidence demonstrate it.

## Engineering standards

- Target .NET 10 for Workshop .NET components. The OpenClaw-native adapter necessarily targets the Node.js runtime and must follow OpenClaw's supported plugin SDK.
- Read the relevant documentation and inspect neighboring implementations before introducing cross-repository abstractions.
- Keep implementation, tests, examples, and documentation aligned.
- Prefer small, testable components with explicit inputs, outputs, failure modes, authorization boundaries, and evidence.
- Document what is implemented separately from what is planned or unverified.
- Explain the domain clearly: edify, not mystify.
- Coordinate narrative and experience design with StoryBuilder; do not substitute a conventional README-only Pages experience for the Workshop's intended immersive presentation.
- Run relevant tests and report exact results. Do not claim success for checks that were not run.
