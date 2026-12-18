import { cp, copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const source = resolve(root, "site");
const output = resolve(root, "dist");
const surps = resolve(root, "dependencies/surps");
const packetSource = resolve(root, "dependencies/surps-packet-source");
const sourcePaths = {
  catalogue: "docs/assets/game-store-catalog.json",
  license: "LICENSE",
  storeArt: "docs/assets/game-store-art/store-interior.svg",
  scenarioGraph: "experiences/missing-ledger/story-graph.json",
  experienceBooks: "experiences/missing-ledger/experience-books.json",
  questPacket: "docs/quest-authoring/missing-ledger-draft.md",
  microBundle: ".surps/microbundles/core-spying.microbundle.json",
  microBundleContent: ".surps/microbundles/content/core-spying.content.json"
};
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
const catalogue = JSON.parse(await readFile(resolve(surps, sourcePaths.catalogue), "utf8"));
const graph = JSON.parse(await readFile(resolve(surps, sourcePaths.scenarioGraph), "utf8"));
const experienceBooks = JSON.parse(await readFile(resolve(surps, sourcePaths.experienceBooks), "utf8"));
const questPacket = await readFile(resolve(surps, sourcePaths.questPacket), "utf8");
const packetSnapshotMatch = questPacket.match(/Source snapshot used for this packet: SURPS development at ([0-9a-f]{40})\./);
const microBundle = JSON.parse(await readFile(resolve(surps, sourcePaths.microBundle), "utf8"));
const microBundleContent = JSON.parse(await readFile(resolve(surps, sourcePaths.microBundleContent), "utf8"));
if (catalogue.schemaVersion !== 1 || !Array.isArray(catalogue.books)) throw new Error("Unsupported SURPS shop catalogue contract.");
if (microBundle.id !== "surps.microbundle.core.spying" || microBundle.status !== "playtest") throw new Error("Unexpected CORE Spying MicroBundle identity or maturity.");
if (!Array.isArray(microBundleContent.capabilities) || !Array.isArray(microBundleContent.rules)) throw new Error("CORE Spying content must expose its declared capabilities and rules collections.");
if (graph.schemaVersion !== 1 || !Array.isArray(graph.nodes) || !graph.semantics?.transitionAuthority || !graph.semantics?.presentationBoundary) throw new Error("Unsupported Missing Ledger scenario graph or authority boundary.");
if (!packetSnapshotMatch || packetSnapshotMatch[1] !== process.env.SURPS_PACKET_SOURCE_SHA) throw new Error("Missing Ledger packet's declared source snapshot does not match the pinned packet-source archive.");
if (experienceBooks.experience?.id !== graph.experienceId || !experienceBooks.books?.some(book => book.id === "surps.core.spying" && book.versionRange === "^0.1.0" && book.required === true)) throw new Error("Missing Ledger experience-book selection does not match its graph and CORE Spying source.");
for (const label of ["source-grounded draft / preview only", "Owner acceptance: **not requested or recorded**", "Canonical StoryBuilder identity: **unassigned**", "No referee secrets are included", "**not** a Hermit-generated artifact"]) if (!questPacket.includes(label)) throw new Error("Missing Ledger packet is missing required maturity/authority disclosure: " + label);
const lineageFiles = [sourcePaths.scenarioGraph, sourcePaths.microBundle, sourcePaths.microBundleContent, sourcePaths.experienceBooks];
for (const relativePath of lineageFiles) {
  const currentBytes = await readFile(resolve(surps, relativePath));
  const packetBytes = await readFile(resolve(packetSource, relativePath));
  if (!currentBytes.equals(packetBytes)) throw new Error("Pinned current SURPS content diverges from the quest packet's declared source snapshot: " + relativePath);
}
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
await copyFile(resolve(surps, sourcePaths.experienceBooks), resolve(dataOutput, "missing-ledger-experience-books.json"));
await copyFile(resolve(surps, sourcePaths.questPacket), resolve(dataOutput, "missing-ledger-quest-draft.md"));
await copyFile(resolve(surps, sourcePaths.microBundle), resolve(dataOutput, "core-spying.microbundle.json"));
await copyFile(resolve(surps, sourcePaths.microBundleContent), resolve(dataOutput, "core-spying.content.json"));
await copyFile(resolve(surps, sourcePaths.storeArt), resolve(artOutput, "store-interior.svg"));
await copyFile(resolve(surps, sourcePaths.license), resolve(output, "SURPS-LICENSE.txt"));
const metadata = {
  schema: "openclaw.pages-build.v1",
  repository: "TrentBest/TheSingularityWorkshop.OpenClaw",
  storyBuilderSourceRevision: process.env.STORYBUILDER_SOURCE_SHA,
  storyBuilderContract: { sourceRevision: process.env.STORYBUILDER_SOURCE_SHA, recordPath: ["CampaignRecord", "AdventureRecord", "QuestRecord", "QuestObjectiveRecord"], authoringMethods: ["AddCampaign", "CreateAdventure", "CreateQuest", "CreateQuestObjective"], campaignRecord: "Stable StoryBuilder identity with participant-character, scene, event, and canon-status references.", adventureRecord: "Requires CampaignId.", questRecord: "Requires CampaignId; AdventureId is optional.", questObjectiveRecord: "Requires CampaignId and QuestId; RelatedSceneId and TargetEventId are optional.", sceneBeatManifest: { schema: "storybuilder.authored-scene-beat.v1", schemaPath: "contracts/authored-scene-beat.v1.schema.json", contractPath: "docs/AUTHORED_SCENE_BEAT_CONTRACT.md", exporter: "AuthoredSceneBeatManifestExporter", exactJsonBytesAndDigestRequired: true }, participantAction: { proposalOnly: true, adjudication: "GM adjudication only; an accepted action must reference an existing accepted StoryEvent and be included in CampaignRecord.EventIds." }, canonStatusMeaning: "Canon state, not participant progress or objective completion.", campaignMembership: "Child CampaignId fields express membership; CampaignRecord has no explicit child-ID collections.", crossDomainTransactionVerified: false, surpsSessionAdapterVerified: false, objectiveRuleAdjudicationDefined: false },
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
  experienceBooks: { sourcePath: sourcePaths.experienceBooks, experienceId: experienceBooks.experience.id, version: experienceBooks.experience.version, selectedBookIds: experienceBooks.books.map(book => book.id) },
  questPacket: { sourcePath: sourcePaths.questPacket, sourceRevision: process.env.SURPS_SOURCE_SHA, declaredSourceSnapshot: packetSnapshotMatch[1], sourceSnapshotConsistency: "verified-byte-identical-graph-microbundle-and-experience-books", status: "source-grounded draft / preview only", ownerAcceptance: "not requested or recorded", canonicalStoryBuilderIdentity: null, authorship: "SURPS-owned source-grounded assembly for Hermit workflow evaluation; not Hermit-generated", noRefereeSecrets: true, experienceId: graph.experienceId, graphVersion: graph.version },
  verifiedPacketLineageFiles: lineageFiles,
  visualAssets: [{ path: "assets/surps/store-interior.svg", sourceRepository: "TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem", sourcePath: sourcePaths.storeArt, sourceRevision: process.env.SURPS_SOURCE_SHA, rightsStatus: "repository-wide MIT license", rightsHolder: "The Singularity Workshop", attribution: "The Singularity Workshop", license: "MIT", licenseFile: "SURPS-LICENSE.txt" }]
};
if (!metadata.surpsSourceRevision || metadata.surpsSourceRevision === "local") throw new Error("A pinned SURPS source revision is required.");
await writeFile(resolve(output, "build-info.json"), JSON.stringify(metadata, null, 2) + "\n", "utf8");
console.log("Assembled OpenClaw Pages shop artifact at dist/");
console.log(JSON.stringify(metadata, null, 2));
