import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { execFileSync } from "node:child_process";
import test from "node:test";
import assert from "node:assert";
import { getGQMFileLinks, generateMermaidDiagram } from "./index.js";

// Inputs this oracle declares, read from the package root the npm script runs in.
const MANIFEST = "package.json";
const RECORDED_INSTALL = "package-lock.json";

// Inputs this oracle declares by their place in the repository, so that nothing
// left lying in a working copy can take part in an observation.
const MEASURING = "measuring";
const SOURCE_AREAS = ["goals", "questions", "metrics"];
const PUBLISHED_DIAGRAM_PAGE = "measuring/use_gqm.md";

// The version agreed as current for every package this project declares.
const AGREED_CURRENT_VERSIONS: Readonly<Record<string, string>> = {
  commonmark: "^0.31.2",
  "@types/commonmark": "^0.27.10",
  "@types/node": "^26.6.11",
  nyc: "^18.0.0",
  tsx: "^4.23.15",
  typescript: "^7.0.2",
  "js-yaml": "^5.5.0",
  glob: "15.0.0",
  minimatch: "11.0.10",
};

type RecordedEntry = { name: string; position: string; version: string };

function readJson(file: string): Record<string, unknown> {
  return JSON.parse(fs.readFileSync(file, "utf-8")) as Record<string, unknown>;
}

function sectionOf(
  document: Record<string, unknown>,
  section: string
): Record<string, string> {
  return (document[section] ?? {}) as Record<string, string>;
}

function declaredPackageVersions(): Record<string, string> {
  const manifest = readJson(MANIFEST);
  return {
    ...sectionOf(manifest, "dependencies"),
    ...sectionOf(manifest, "devDependencies"),
    ...sectionOf(manifest, "overrides"),
  };
}

function releaseParts(version: string): number[] {
  return version.split("-")[0].split(".").map(Number);
}

function compareParts(left: number[], right: number[]): number {
  return left[0] - right[0] || left[1] - right[1] || left[2] - right[2];
}

function caretCeiling(floor: number[]): number[] {
  return floor[0] > 0 ? [floor[0] + 1, 0, 0] : [0, floor[1] + 1, 0];
}

function recordedMeetsDeclared(declared: string, recorded: string): boolean {
  if (!declared.startsWith("^")) {
    return declared === recorded;
  }
  const floor = releaseParts(declared.slice(1));
  const found = releaseParts(recorded);
  return compareParts(found, floor) >= 0 && compareParts(found, caretCeiling(floor)) < 0;
}

function recordedEntries(): RecordedEntry[] {
  const marker = "node_modules/";
  const recorded = sectionOf(readJson(RECORDED_INSTALL), "packages") as unknown as Record<
    string,
    { version?: string }
  >;
  return Object.entries(recorded)
    .filter(([position]) => position.includes(marker))
    .map(([position, entry]) => ({
      name: position.slice(position.lastIndexOf(marker) + marker.length),
      position,
      version: entry.version ?? "",
    }))
    .filter((entry) => entry.version !== "");
}

function recordedVersionsThatDisagree(): string[] {
  const declared = declaredPackageVersions();
  return recordedEntries()
    .filter((entry) => declared[entry.name] !== undefined)
    .filter((entry) => !recordedMeetsDeclared(declared[entry.name], entry.version))
    .map((entry) => `${entry.position} holds ${entry.version}, declared ${declared[entry.name]}`)
    .sort();
}

function declaredPackagesMissingFromTheRecordedInstall(): string[] {
  const recorded = new Set(recordedEntries().map((entry) => entry.name));
  return Object.keys(declaredPackageVersions())
    .filter((name) => !recorded.has(name))
    .sort();
}

function repositoryRoot(): string {
  return execFileSync("git", ["rev-parse", "--show-toplevel"], {
    encoding: "utf-8",
  }).trim();
}

function trackedFilesUnderMeasuring(root: string): string[] {
  const areas = SOURCE_AREAS.map((area) => `${MEASURING}/${area}`);
  const listing = execFileSync("git", ["ls-files", "-z", "--full-name", "--", ...areas], {
    encoding: "utf-8",
    cwd: root,
  });
  const tracked = listing.split("\0").filter((entry) => entry !== "");
  assert(
    tracked.length > 0,
    `WHAT: the repository records no goal, question or metric file under ${MEASURING}. ` +
      `WHY: those recorded files are the sources the diagram is promised to follow; without them ` +
      `there is nothing to compare the published page against. ` +
      `HOW: run this from a checkout of the repository, with the source files committed.`
  );
  return tracked;
}

function aTreeOfTheRecordedSources(): string {
  const root = repositoryRoot();
  const sources = fs.mkdtempSync(path.join(os.tmpdir(), "gqm-recorded-sources-"));
  SOURCE_AREAS.forEach((area) => fs.mkdirSync(path.join(sources, area)));
  trackedFilesUnderMeasuring(root).forEach((file) =>
    fs.copyFileSync(
      path.join(root, file),
      path.join(sources, path.relative(MEASURING, file))
    )
  );
  return sources;
}

function publishedDiagram(): string {
  const page = fs.readFileSync(path.join(repositoryRoot(), PUBLISHED_DIAGRAM_PAGE), "utf-8");
  const block = page.match(/```mermaid[\s\S]*?```/);
  assert(
    block !== null,
    `WHAT: the published diagram page holds no mermaid block. ` +
      `WHY: the page is the diagram readers see, and the generator replaces that block. ` +
      `HOW: restore the fenced mermaid block in ${PUBLISHED_DIAGRAM_PAGE} and regenerate it.`
  );
  return block[0];
}

function addGoal(sources: string, file: string, title: string): void {
  fs.writeFileSync(path.join(sources, "goals", file), `# ${title}\n`);
}

function aSourceTreeHoldingOneGoal(file: string, title: string): string {
  const sources = fs.mkdtempSync(path.join(os.tmpdir(), "gqm-sources-"));
  SOURCE_AREAS.forEach((area) => fs.mkdirSync(path.join(sources, area)));
  addGoal(sources, file, title);
  return sources;
}

function diagramFrom(sources: string): { names: string[]; text: string } {
  const graph = getGQMFileLinks(sources);
  return {
    names: graph.nodes.map((node) => node.id).sort(),
    text: generateMermaidDiagram(graph),
  };
}

test("every package the project declares names its agreed current version", () => {
  const declared = declaredPackageVersions();

  assert.deepStrictEqual(
    declared,
    AGREED_CURRENT_VERSIONS,
    `WHAT: the declared packages differ from the agreed current versions. ` +
      `Declared ${JSON.stringify(declared)}; agreed ${JSON.stringify(AGREED_CURRENT_VERSIONS)}. ` +
      `WHY: the project promises that every package it declares is at its latest published version, ` +
      `and that no package it declares is left unchecked. ` +
      `HOW: in ${MANIFEST}, set each declared dependency, development dependency and override to its ` +
      `agreed current version, and record any newly declared package here with the version agreed for it.`
  );
});

test("the recorded install agrees with every version the project declares", () => {
  const disagreements = recordedVersionsThatDisagree();
  const missing = declaredPackagesMissingFromTheRecordedInstall();

  assert.deepStrictEqual(
    disagreements,
    [],
    `WHAT: the recorded install holds versions the project does not declare: ${disagreements.join("; ")}. ` +
      `WHY: a user who installs from a clean checkout gets the recorded versions, so a recorded version ` +
      `outside the declared range hands that user an older package than the project promises. ` +
      `HOW: run the install so ${RECORDED_INSTALL} is rebuilt from ${MANIFEST}, and commit the result.`
  );
  assert.deepStrictEqual(
    missing,
    [],
    `WHAT: ${missing.length} of ${Object.keys(declaredPackageVersions()).length} declared packages have ` +
      `no recorded install: ${missing.join(", ")}. ` +
      `WHY: a declared package absent from the record leaves its version unresolved for anyone installing ` +
      `from a clean checkout. ` +
      `HOW: rebuild ${RECORDED_INSTALL} from ${MANIFEST} and commit it.`
  );
});

test("the published diagram page matches the recorded goals, questions and metrics", (t) => {
  const sources = aTreeOfTheRecordedSources();
  t.after(() => fs.rmSync(sources, { recursive: true, force: true }));
  const published = publishedDiagram();

  const regenerated = diagramFrom(sources).text;

  assert.strictEqual(
    regenerated,
    published,
    `WHAT: the diagram built from the recorded goal, question and metric files differs from the diagram ` +
      `on the published page. WHY: readers are promised a diagram that still shows the same goals, ` +
      `questions, metrics and links they saw before, so a difference means the upgrade changed what the ` +
      `generator produces, or the page is stale. ` +
      `HOW: find which nodes or links moved, restore the generator's result, and regenerate the page.`
  );
});

test("a goal added to the sources appears in the regenerated diagram", (t) => {
  const sources = aSourceTreeHoldingOneGoal("find-projects.md", "Find projects");
  t.after(() => fs.rmSync(sources, { recursive: true, force: true }));
  const before = diagramFrom(sources);

  addGoal(sources, "reduce-duplication.md", "Reduce duplication");

  const after = diagramFrom(sources);
  assert.deepStrictEqual(
    after.names,
    ["find-projects.md", "reduce-duplication.md"],
    `WHAT: the regenerated diagram names ${after.names.join(", ") || "nothing"} instead of both goals. ` +
      `WHY: a user who adds a goal is promised that the next run shows it, so a diagram that omits the ` +
      `added goal is built from something other than the current sources. ` +
      `HOW: make the generator read the goal, question and metric directories on every run.`
  );
  assert.notStrictEqual(
    after.text,
    before.text,
    `WHAT: the diagram text is identical before and after a goal was added. ` +
      `WHY: an unchanged diagram after a changed source means the run reprinted an older copy, which hides ` +
      `every later edit from readers. ` +
      `HOW: make the generator build its output from the sources it reads, not from a cached result.`
  );
});
