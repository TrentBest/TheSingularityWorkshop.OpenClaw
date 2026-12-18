import { cp, copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const source = resolve(root, "site");
const output = resolve(root, "dist");
const surps = resolve(root, "dependencies/surps");
const sourcePaths = {
  catalogue: "docs/assets/game-store-catalog.json",
  license: "LICENSE",
  storeArt: "docs/assets/game-store-art/store-interior.svg",
  scenarioGraph: "experiences/missing-ledger/story-graph.json",
  microBundle: ".surps/microbundles/core-spying.microbundle.json",
  microBundleContent: ".surps/microbundles/content/core-spying.content.json"
};
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
const catalogue = JSON.parse(await readFile(resolve(surps, sourcePaths.catalogue), "utf8"));
const graph = JSON.parse(await readFile(resolve(surps, sourcePaths.scenarioGraph), "utf8"));
const microBundle = JSON.parse(await readFile(resolve(surps, sourcePaths.microBundle), "utf8"));
const microBundleContent = JSON.parse(await readFile(resolve(surps, sourcePaths.microBundleContent), "utf8"));
if (catalogue.schemaVersion !== 1 || !Array.isArray(catalogue.books)) throw new Error("Unsupported SURPS shop catalogue contract.");
if (microBundle.id !== "surps.microbundle.core.spying" || microBundle.status !== "playtest") throw new Error("Unexpected CORE Spying MicroBundle identity or maturity.");
if (!Array.isArray(microBundleContent.capabilities) || !Array.isArray(microBundleContent.rules)) throw new Error("CORE Spying content must expose its declared capabilities and rules collections.");
if (graph.schemaVersion !== 1 || !Array.isArray(graph.nodes) || !graph.semantics?.transitionAuthority || !graph.semantics?.presentationBoundary) throw new Error("Unsupported Missing Ledger scenario graph or authority boundary.");
const shopBooks = catalogue.books.filter(book => book.ownerRepository === "surps" && book.sourcePath && book.bookUrl);
const ids = shopBooks.map(book => book.id);
if (ids.length === 0) throw new Error("No source-backed SURPS-owned books were found in the canonical shop catalogue.");
if (ids.some(id => typeof id !== "string" || !id) || new Set(ids).size !== ids.length) throw new Error("SURPS catalogue contains missing or duplicate book identities.");
const dataOutput = resolve(output, "data");
const artOutput = resolve(output, "assets/surps");
await mkdir(dataOutput, { recursive: true });
await mkdir(artOutput, { recursive: true });
const catalogueProjection = {
  schemaVersion: 1,
  sourceRepository: "TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem",
  sourceRevision: process.env.SURPS_SOURCE_SHA,
  sourcePath: sourcePaths.catalogue,
  generatedFrom: catalogue.generatedFrom,
  books: shopBooks
};
await writeFile(resolve(dataOutput, "game-store-catalog.json"), JSON.stringify(catalogueProjection, null, 2) + "\n", "utf8");
await copyFile(resolve(surps, sourcePaths.scenarioGraph), resolve(dataOutput, "missing-ledger.story-graph.json"));
await copyFile(resolve(surps, sourcePaths.microBundle), resolve(dataOutput, "core-spying.microbundle.json"));
await copyFile(resolve(surps, sourcePaths.microBundleContent), resolve(dataOutput, "core-spying.content.json"));
await copyFile(resolve(surps, sourcePaths.storeArt), resolve(artOutput, "store-interior.svg"));
await copyFile(resolve(surps, sourcePaths.license), resolve(output, "SURPS-LICENSE.txt"));
const metadata = {
  schema: "openclaw.pages-build.v1",
  repository: "TrentBest/TheSingularityWorkshop.OpenClaw",
  sourceRevision: process.env.SOURCE_SHA ?? process.env.GITHUB_SHA ?? "local",
  surpsSourceRevision: process.env.SURPS_SOURCE_SHA ?? null,
  runId: process.env.GITHUB_RUN_ID ?? null,
  runAttempt: process.env.GITHUB_RUN_ATTEMPT ?? null,
  builtAt: new Date().toISOString(),
  experienceStatus: "illustrated-2d-prototype-non-canonical",
  hermitLiveSession: false,
  surpsLiveSession: false,
  openClawRuntimeStatus: "no-live-host-invocation",
  storyBuilderCanonicalDestination: null,
  storyBuilderCanonicalQuestIdentity: null,
  surpsCatalogueBookCount: shopBooks.length,
  surpsCatalogueSourceEntryCount: catalogue.books.length,
  surpsScenarioGraph: { experienceId: graph.experienceId, graphId: graph.graphId, version: graph.version, nodeCount: graph.nodes.length },
  selectedMicroBundle: { id: microBundle.id, version: microBundle.version, status: microBundle.status, capabilityCount: microBundleContent.capabilities.length, ruleCount: microBundleContent.rules.length },
  visualAssets: [{ path: "assets/surps/store-interior.svg", sourceRepository: "TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem", sourcePath: sourcePaths.storeArt, sourceRevision: process.env.SURPS_SOURCE_SHA, rightsStatus: "repository-wide MIT license", rightsHolder: "The Singularity Workshop", attribution: "The Singularity Workshop", license: "MIT", licenseFile: "SURPS-LICENSE.txt" }]
};
if (!metadata.surpsSourceRevision || metadata.surpsSourceRevision === "local") throw new Error("A pinned SURPS source revision is required.");
await writeFile(resolve(output, "build-info.json"), JSON.stringify(metadata, null, 2) + "\n", "utf8");
console.log("Assembled OpenClaw Pages shop artifact at dist/");
console.log(JSON.stringify(metadata, null, 2));
