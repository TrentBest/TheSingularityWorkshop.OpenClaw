import { readdir, readFile } from "node:fs/promises";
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
const indexPath = resolve(root, "index.html");
try {
  const html = await readFile(indexPath, "utf8");
  for (const phrase of ["Agent Runtime Dock", "no live host invocation", "Planned", "Skip / Explore now"]) {
    if (!html.toLowerCase().includes(phrase.toLowerCase())) errors.push("index.html is missing required visitor truth/control phrase: " + phrase);
  }
  for (const asset of ["styles.css", "app.js", "build-info.json"]) {
    try { await readFile(resolve(root, asset)); } catch { errors.push("Missing Pages asset: " + asset); }
  }
  const info = JSON.parse(await readFile(resolve(root, "build-info.json"), "utf8"));
  if (info.schema !== "openclaw.pages-build.v1") errors.push("Unexpected build metadata schema.");
  if (!info.sourceRevision || info.sourceRevision === "local") errors.push("Exact source revision is required in CI build metadata.");
  if (process.env.SOURCE_SHA && info.sourceRevision !== process.env.SOURCE_SHA) errors.push("Build provenance does not match the exact source archive SHA.");
  if (info.experienceStatus !== "prototype-non-canonical") errors.push("Prototype/non-canonical status must remain explicit until StoryBuilder assigns canon.");
  if (info.runtimeStatus !== "no-live-host-invocation") errors.push("Live host invocation must not be claimed.");
  if (info.storyBuilderCanonicalDestination !== null) errors.push("Do not invent a StoryBuilder destination identity.");
} catch (error) {
  errors.push("Could not validate Pages entry point/build metadata: " + error.message);
}
if (errors.length) {
  for (const error of errors) console.error("FAIL: " + error);
  process.exitCode = 1;
} else {
  console.log("PASS: " + htmlFiles.length + " HTML document(s); Jazz Hands marker/link, accessibility label, evidence truth, and build metadata validated.");
}
