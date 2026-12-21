import { readdir, readFile } from "node:fs/promises";
import { Script } from "node:vm";
import { resolve, join } from "node:path";

const root = resolve(process.argv[2] ?? "dist");
const errors = [];
const htmlFiles = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) htmlFiles.push(path);
  }
}
await walk(root);
if (htmlFiles.length === 0) errors.push("No HTML documents found in Pages artifact.");
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const count = (html.match(/class="jazz-hands"/g) ?? []).length;
  if (count !== 1) errors.push(file + ": expected exactly one visible Jazz Hands marker, found " + count);
  if (!html.includes('href="https://trentbest.github.io/StoryBuilder/"')) errors.push(file + ": missing canonical StoryBuilder return link.");
  if (!html.includes("JAZZ HANDS")) errors.push(file + ": missing accessible Jazz Hands label.");
}
try {
  const html = await readFile(resolve(root, "index.html"), "utf8");
  const workflow = await readFile(resolve(process.cwd(), ".github/workflows/pages.yml"), "utf8");
  if (workflow.includes("workflow_dispatch")) errors.push("Pages publish gate must not depend on workflow_dispatch while master is the default branch.");
  if (!workflow.includes("contains(github.event.head_commit.message, '[publish-pages]')")) errors.push("Pages deployment must require the explicit [publish-pages] development commit marker.");
  if (!workflow.includes("refs/heads/development")) errors.push("Pages build/deploy must remain restricted to development.");
  if (!workflow.includes("TrentBest/TheSingularityWorkshop.CiAi/.github/workflows/deploy-pages.yml@1f47f5b2a3e806ba0ab70fcc2d5ca53e48bdabdf")) errors.push("Pages deployment must use the reviewed immutable CiAi reusable workflow.");
  for (const phrase of ["Singularity Games Shop", "local draft", "Hermit", "StoryBuilder", "SURPS Renderer + Visualize shop", "Renderer → Visualize browser WebGPU frame", "build-time observer snapshot", "not yet a live AnyApp/ServerApp session", "no live Hermit invocation", "2D prototype", "source-grounded draft / preview only", "not Hermit-generated", "owner acceptance not requested or recorded", "StoryBuilder identity unassigned", "Canonical storage path", "CampaignRecord", "AdventureRecord", "QuestRecord", "QuestObjectiveRecord", "CanonStatus", "is canon state, not player progress", "SURPS-owned playtest", "human referee adjudicates", "local tabletop aid", "CORE Spying remains a LOD 0 playtest module", "One companion", "SingularityBunnies", "selected SingularityBunnies as the next destination", "native Renderer", "browser WebGPU proof", "root visitor exhibit still uses the legacy Three.js path", "flat XY diagnostic rabbit workload", "data-only contract", "browser-local presentation hint", "There is no authenticated cross-destination session", "StoryBuilder's arrival/return manifest is pending"]) {
    if (!html.toLowerCase().includes(phrase.toLowerCase())) errors.push("index.html is missing required product-truth phrase: " + phrase);
  }
  for (const asset of ["styles.css", "app.js", "build-info.json", "data/game-store-catalog.json", "data/missing-ledger.story-graph.json", "data/missing-ledger-experience-books.json", "data/missing-ledger-quest-draft.md", "data/core-spying.microbundle.json", "data/core-spying.content.json", "assets/surps/store-interior.svg", "SURPS-LICENSE.txt"]) {
    try { await readFile(resolve(root, asset)); } catch { errors.push("Missing Pages asset: " + asset); }
  }
  const info = JSON.parse(await readFile(resolve(root, "build-info.json"), "utf8"));
  const catalogue = JSON.parse(await readFile(resolve(root, "data/game-store-catalog.json"), "utf8"));
  const graph = JSON.parse(await readFile(resolve(root, "data/missing-ledger.story-graph.json"), "utf8"));
  const experienceBooks = JSON.parse(await readFile(resolve(root, "data/missing-ledger-experience-books.json"), "utf8"));
  const questPacketText = await readFile(resolve(root, "data/missing-ledger-quest-draft.md"), "utf8");
  const microBundle = JSON.parse(await readFile(resolve(root, "data/core-spying.microbundle.json"), "utf8"));
  const microBundleContent = JSON.parse(await readFile(resolve(root, "data/core-spying.content.json"), "utf8"));
  const appJs = await readFile(resolve(root, "app.js"), "utf8");
  new Script(appJs, { filename: "app.js" });
  for (const linkId of ["surps-first-person-shop", "quest-packet-source", "quest-packet-download", "experience-books-source", "storybuilder-records-source", "storybuilder-session-source", "storybuilder-scene-source", "storybuilder-manifest-source", "storybuilder-adjudication-source", "storybuilder-manifest-schema-source", "storybuilder-contract-source", "play-missing-ledger", "hermit-travel-contract", "visitor-passport-contract", "bunnies-source", "storybuilder-bunnies-beats", "bunnies-pages-evidence", "hermit-travel-issue", "experience-passport-issue", "hermit-travel-source-pin", "experience-source-pin", "storybuilder-source-pin"]) {
    if (!html.includes('id="' + linkId + '"')) errors.push("Missing pinned source link: " + linkId);
  }
  if (!html.includes('id="surps-first-person-shop"') || !html.includes('href="https://trentbest.github.io/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/game-store-renderer.html"')) errors.push("Missing the SURPS-owned first-person shop handoff.");
  if (!html.includes('class="button button-primary" href="https://trentbest.github.io/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/game-store-renderer.html"') || !html.includes("Enter the immersive SURPS shop")) errors.push("The primary visitor action must enter the SURPS Renderer → Visualize shop.");
  if (!html.includes('id="play-missing-ledger"') || !html.includes('href="https://trentbest.github.io/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/docs/experiences/missing-ledger/"')) errors.push("Missing the SURPS-owned Missing Ledger playtest handoff.");
  if (!html.includes('id="companion-travel"') || !html.includes('href="https://github.com/TrentBest/SingularityBunnies"') || !html.includes('href="https://github.com/TrentBest/StoryBuilder/issues/57"') || !html.includes('href="https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021385"') || !html.includes('href="https://github.com/TrentBest/SingularityBunnies/actions/runs/50604021363"') || !html.includes('href="https://github.com/TrentBest/SingularityBunnies/commit/b49ee6715c089f6a67776365f9927868e0b06460"') || !html.includes('href="https://github.com/TrentBest/TheSingularityWorkshop.Hermit/commit/2e0cab80ea9034b5d4a01310615ee9b0e2ce8e51"') || !html.includes('href="https://github.com/TrentBest/TheSingularityWorkshop.Experiences/commit/45844b5d07a403df623af806df652b56df261dd6"') || !html.includes('href="https://github.com/TrentBest/StoryBuilder/commit/8aa05515ebf33211ee7f0ded1ea325cfd38d5538"')) errors.push("Missing source-pinned companion travel handoff.");
  for (const field of ["quest-participants", "quest-locations", "quest-prerequisites", "quest-completion", "quest-failure", "quest-withdrawal", "quest-intent-proposals", "quest-adjudication", "quest-consequences", "quest-player-projection", "quest-referee-notes"]) {
    if (!html.includes('id="' + field + '"')) errors.push("Quest worksheet is missing field: " + field);
    const fieldTag = html.match(new RegExp('<(?:input|textarea)[^>]*id="' + field + '"[^>]*>'));
    if (!fieldTag || !fieldTag[0].includes("required")) errors.push("Quest worksheet field must be required for complete draft coverage: " + field);
  }
  for (const contractField of ["participantDraftLabels", "locationDraftLabels", "prerequisites", "completionConditions", "failureConditions", "withdrawalConditions", "choiceDraftDescriptions", "choiceIntentProposals", "unresolvedAdjudicationPoints", "proposedConsequences", "playerProjection", "refereeDraftNotes", "refereeDraftNotesHandling", "playerFacing", "capabilityIds", "ruleIds", "canonicalStoryBuilderIdentity:null", "acceptedByOwner:false", "advanced.open=true", "selectedBooks.length===0", "plain-json-local-export-not-a-secure-referee-store"]) {
    if (!appJs.includes(contractField)) errors.push("Local proposal export is missing contract field: " + contractField);
  }
  if (info.schema !== "openclaw.pages-build.v1") errors.push("Unexpected build metadata schema.");
  if (!info.sourceRevision || info.sourceRevision === "local") errors.push("Exact OpenClaw source revision is required.");
  if (!info.surpsSourceRevision || info.surpsSourceRevision === "local") errors.push("Pinned SURPS source revision is required.");
  if (process.env.SOURCE_SHA && info.sourceRevision !== process.env.SOURCE_SHA) errors.push("Build provenance does not match the exact OpenClaw source archive SHA.");
  if (process.env.SURPS_SOURCE_SHA && info.surpsSourceRevision !== process.env.SURPS_SOURCE_SHA) errors.push("Build provenance does not match the pinned SURPS source SHA.");
  if (info.experienceStatus !== "illustrated-2d-prototype-non-canonical") errors.push("Experience must remain labelled as an illustrated 2D non-canonical prototype.");
  if (info.hermitLiveSession !== false || info.surpsLiveSession !== false) errors.push("Do not claim live Hermit or SURPS sessions.");
  if (info.openClawRuntimeStatus !== "no-live-host-invocation") errors.push("Do not claim a live OpenClaw host invocation.");
  if (info.storyBuilderCanonicalDestination !== null || info.storyBuilderCanonicalQuestIdentity !== null) errors.push("Do not invent StoryBuilder destination or quest identities.");
  if (catalogue.schemaVersion !== 1 || catalogue.sourceRepository !== "TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem" || catalogue.sourceRevision !== info.surpsSourceRevision || !Array.isArray(catalogue.books)) errors.push("Unsupported or unpinned SURPS catalogue projection.");
  if (catalogue.books.some(book => book.ownerRepository !== "surps" || !book.sourcePath || !book.bookUrl)) errors.push("The OpenClaw shop projection may only list source-backed SURPS-owned books.");
  if (catalogue.books.some(book => !Number.isInteger(book.lod) || book.lod < 0 || typeof book.status !== "string" || !book.status.trim())) errors.push("Every displayed SURPS sourcebook must preserve its non-negative LOD and publication status.");
  if (!appJs.includes("Number.isInteger(book.lod)") || !appJs.includes("LOD ")) errors.push("The shop shelf must visibly display SURPS LOD beside publication status.");
  if (new Set(catalogue.books.map(book => book.id)).size !== catalogue.books.length) errors.push("SURPS catalogue identities are not unique.");
  if (graph.schemaVersion !== 1 || !graph.semantics?.transitionAuthority || !graph.semantics?.presentationBoundary) errors.push("Missing Ledger graph authority boundaries are missing.");
  if (experienceBooks.experience?.id !== graph.experienceId || !experienceBooks.books?.some(book => book.id === "surps.core.spying" && book.versionRange === "^0.1.0" && book.required === true)) errors.push("Missing Ledger experience-book selection does not match its graph and CORE Spying source.");
  const packetSnapshotMatch = questPacketText.match(/Source snapshot used for this packet: SURPS development at ([0-9a-f]{40})\./);
  if (!packetSnapshotMatch || packetSnapshotMatch[1] !== process.env.SURPS_PACKET_SOURCE_SHA || info.questPacket?.declaredSourceSnapshot !== process.env.SURPS_PACKET_SOURCE_SHA) errors.push("Missing Ledger packet's declared source snapshot is not preserved.");
  if (!questPacketText.includes("not a Hermit-generated artifact") || !questPacketText.includes("No referee secrets are included")) errors.push("Missing Ledger packet authorship/privacy boundary is not preserved verbatim.");
  if (info.questPacket?.sourceRevision !== info.surpsSourceRevision || info.questPacket?.sourceSnapshotConsistency !== "verified-byte-identical-graph-microbundle-and-experience-books" || info.questPacket?.canonicalStoryBuilderIdentity !== null || info.questPacket?.ownerAcceptance !== "not requested or recorded" || info.questPacket?.noRefereeSecrets !== true || !info.questPacket?.authorship?.includes("not Hermit-generated")) errors.push("Missing Ledger quest packet maturity/authorship/authority provenance is incomplete.");
  const lineageFiles = ["experiences/missing-ledger/story-graph.json", ".surps/microbundles/core-spying.microbundle.json", ".surps/microbundles/content/core-spying.content.json", "experiences/missing-ledger/experience-books.json"];
  if (!lineageFiles.every(path => info.verifiedPacketLineageFiles?.includes(path))) errors.push("Missing Ledger packet source-lineage verification is incomplete.");
  if (microBundle.id !== "surps.microbundle.core.spying" || microBundle.status !== "playtest") errors.push("CORE Spying MicroBundle identity/maturity changed; update the product brief and tests.");
  if (!Array.isArray(microBundleContent.capabilities) || !Array.isArray(microBundleContent.rules)) errors.push("CORE Spying MicroBundle content collections are missing.");
  if (info.selectedMicroBundle?.id !== microBundle.id || info.selectedMicroBundle?.version !== microBundle.version || info.selectedMicroBundle?.status !== microBundle.status || info.selectedMicroBundle?.capabilityCount !== microBundleContent.capabilities.length || info.selectedMicroBundle?.ruleCount !== microBundleContent.rules.length) errors.push("Build metadata MicroBundle reference does not match the source descriptor/content.");
  const licenseText = await readFile(resolve(root, "SURPS-LICENSE.txt"), "utf8");
  const asset = info.visualAssets?.[0];
  if (!licenseText.includes("MIT License") || !licenseText.includes("Copyright (c) 2026 The Singularity Workshop")) errors.push("SURPS source license notice is missing or does not match the pinned source.");
  if (!asset || asset.path !== "assets/surps/store-interior.svg" || asset.sourceRepository !== "TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem" || asset.sourcePath !== "docs/assets/game-store-art/store-interior.svg" || asset.sourceRevision !== info.surpsSourceRevision || asset.rightsStatus !== "repository-wide MIT license" || asset.rightsHolder !== "The Singularity Workshop" || asset.attribution !== "The Singularity Workshop" || asset.license !== "MIT" || asset.licenseFile !== "SURPS-LICENSE.txt") errors.push("Shop visual asset provenance/rights metadata is incomplete.");
  if (info.surpsCatalogueBookCount !== catalogue.books.length) errors.push("Build metadata book count does not match the pinned SURPS-owned catalogue projection.");
  if (info.experienceBooks?.experienceId !== graph.experienceId || !info.experienceBooks?.selectedBookIds?.includes("surps.core.spying")) errors.push("Build metadata does not retain the Missing Ledger experience-book selection.");
} catch (error) {
  errors.push("Could not validate Pages product/data contract: " + error.message);
}
if (errors.length) {
  for (const error of errors) console.error("FAIL: " + error);
  process.exitCode = 1;
} else {
  console.log("PASS: " + htmlFiles.length + " HTML document(s); Jazz Hands marker/link, pinned SURPS catalogue/MicroBundle/graph, exact source provenance, and non-canonical draft/runtime boundaries validated.");
}
