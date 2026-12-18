import { cp, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const source = resolve(root, "site");
const output = resolve(root, "dist");
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
const metadata = {
  schema: "openclaw.pages-build.v1",
  repository: "TrentBest/TheSingularityWorkshop.OpenClaw",
  sourceRevision: process.env.SOURCE_SHA ?? process.env.GITHUB_SHA ?? "local",
  runId: process.env.GITHUB_RUN_ID ?? null,
  runAttempt: process.env.GITHUB_RUN_ATTEMPT ?? null,
  builtAt: new Date().toISOString(),
  experienceStatus: "prototype-non-canonical",
  runtimeStatus: "no-live-host-invocation",
  storyBuilderCanonicalDestination: null
};
await writeFile(resolve(output, "build-info.json"), JSON.stringify(metadata, null, 2) + "\n", "utf8");
console.log("Assembled Pages artifact at dist/");
console.log(JSON.stringify(metadata, null, 2));
