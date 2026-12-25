import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readFile(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

console.log("[verify] Project root:", ROOT);

// 1. Verify all linked assets in index.html exist
const html = readFile("index.html");
const assetMatches = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
const localAssets = assetMatches.filter((p) => !p.startsWith("#") && !p.startsWith("http"));
for (const asset of localAssets) {
  const full = path.join(ROOT, asset);
  assert.ok(fs.existsSync(full), `Missing asset referenced in index.html: ${asset}`);
}
console.log(`[verify] Checked ${localAssets.length} local assets in index.html — all exist.`);

// 2. Syntax check all JS files & load data modules into sandbox
const jsFiles = [
  "js/data/overview.js",
  "js/data/walkthrough.js",
  "js/data/calendar.js",
  "js/data/archetypes.js",
  "js/data/followers.js",
  "js/data/compendium.js",
  "js/state.js",
  "js/app.js"
];

const storageMap = new Map();
const sandbox = {
  window: {
    METAPHOR_DATA: {},
    localStorage: {
      getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
      setItem: (k, v) => storageMap.set(k, String(v))
    },
    location: { hash: "#overview" },
    addEventListener: () => {},
    scrollTo: () => {}
  },
  document: {
    documentElement: { setAttribute: () => {} },
    addEventListener: () => {},
    getElementById: () => null,
    querySelectorAll: () => []
  },
  console
};
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);

for (const rel of jsFiles) {
  const code = readFile(rel);
  // Compiles & executes without syntax errors
  vm.runInContext(code, sandbox, { filename: rel });
}
console.log(`[verify] Compiled & executed ${jsFiles.length} JS modules without error.`);

// 3. Assert exact game data completeness
const data = sandbox.window.METAPHOR_DATA;
assert.ok(data.overview, "Missing overview data");
assert.equal(data.overview.goldenRules.length, 8, "Expected 8 golden rules");
assert.equal(data.overview.royalVirtues.length, 5, "Expected 5 royal virtues");

assert.equal(data.walkthrough.mainArcs.length, 7, "Expected 7 main story arcs");
assert.equal(data.walkthrough.endgameBosses.length, 4, "Expected 4 endgame dragon bosses (3 Trials + NG+ Red Dragon)");
assert.equal(data.walkthrough.bountyBosses.length, 6, "Expected 6 bounty/side bosses");

const allArchetypes = data.archetypes.lineages.flatMap((l) => l.archetypes);
const uniqueArchIds = new Set(allArchetypes.map((a) => a.id));
assert.equal(allArchetypes.length, 46, `Expected exactly 46 archetypes, got ${allArchetypes.length}`);
assert.equal(uniqueArchIds.size, 46, "Duplicate archetype IDs detected");
assert.equal(data.archetypes.royalPlans.length, 7, "Expected 7 Royal Archetype character plans");

assert.equal(data.followers.length, 14, "Expected exactly 14 followers");
assert.equal(new Set(data.followers.map((f) => f.id)).size, 14, "Duplicate follower IDs detected");
let totalRanks = 0;
for (const fol of data.followers) {
  assert.ok(Array.isArray(fol.ranks) && fol.ranks.length === 8, `Follower ${fol.name} must have exactly 8 rank entries`);
  for (let i = 0; i < 8; i++) {
    assert.equal(fol.ranks[i].rank, i + 1, `Follower ${fol.name} rank order mismatch`);
    assert.ok(Array.isArray(fol.ranks[i].rewards) && fol.ranks[i].rewards.length > 0, `Follower ${fol.name} Rank ${i + 1} missing rewards`);
    totalRanks++;
  }
}
assert.equal(totalRanks, 112, "Expected 14 x 8 = 112 detailed follower rank entries");

assert.ok(data.calendar && Array.isArray(data.calendar.months) && data.calendar.months.length === 5, "Expected 5 calendar months (June–October)");
assert.ok(Array.isArray(data.calendar.days) && data.calendar.days.length >= 80, `Expected >=80 detailed daily calendar entries, got ${data.calendar?.days?.length}`);
for (const day of data.calendar.days) {
  assert.ok(day.date && day.daytime && day.nighttime, `Incomplete calendar day entry: ${day.id}`);
  assert.ok(Array.isArray(day.rewards) && day.rewards.length > 0, `Calendar day missing rewards: ${day.id}`);
}

assert.equal(data.compendium.debates.length, 8, "Expected 8 debate answers");
assert.equal(data.compendium.books.length, 7, "Expected 7 books");
assert.equal(data.compendium.goldBeetles.totalInWorld, 50, "Expected 50 total gold beetles");
assert.equal(data.compendium.goldBeetles.requiredForTrophy, 46, "Expected 46 required gold beetles");
assert.equal(data.compendium.goldBeetles.milestones.length, 5, "Expected 5 gold beetle reward milestones");
const allBeetleSpots = data.compendium.goldBeetles.regions.flatMap((r) => r.spots);
assert.equal(allBeetleSpots.length, 50, `Expected exactly 50 gold beetle spots, got ${allBeetleSpots.length}`);
assert.equal(new Set(allBeetleSpots.map((s) => s.id)).size, 50, "Duplicate gold beetle spot IDs detected");
assert.equal(data.compendium.builds.length, 4, "Expected 4 stage/endgame builds");
assert.equal(data.compendium.platinum.checklist.length, 9, "Expected 9 platinum checklist items");

// 4. Verify state manager summary math
const store = sandbox.window.METAPHOR_STATE;
const summary0 = store.computeSummary(data);
assert.equal(summary0.done, 0);
assert.equal(summary0.total, 46 + 14 + 8 + 7 + 5 + 4 + 9);
store.toggleFlag("archetypes", "arch-prince");
store.setFollowerRank("fol-maria", 8);
const summary1 = store.computeSummary(data);
assert.equal(summary1.done, 2);
assert.equal(summary1.breakdown.archetypes.done, 1);
assert.equal(summary1.breakdown.followers.done, 1);

console.log("[verify] Data assertions PASSED:");
console.log(`  - Archetypes: ${allArchetypes.length} (14 lineages + 7 Royal Plans)`);
console.log(`  - Followers: ${data.followers.length} (${totalRanks} detailed Rank 1–8 entries)`);
console.log(`  - Calendar: ${data.calendar.months.length} months | ${data.calendar.days.length} day-by-day entries`);
console.log(`  - Main Arcs: ${data.walkthrough.mainArcs.length} | Endgame Dragon Bosses: ${data.walkthrough.endgameBosses.length} | Bounty Bosses: ${data.walkthrough.bountyBosses.length}`);
console.log(`  - Debates: ${data.compendium.debates.length} | Books: ${data.compendium.books.length} | Gold Beetles: ${allBeetleSpots.length} spots (${data.compendium.goldBeetles.milestones.length} milestones) | Builds: ${data.compendium.builds.length}`);
console.log(`  - Total Trackable Platinum Items: ${summary0.total}`);

// 5. Full DOM render smoke test across all 6 routes
const mockElements = new Map();
function makeEl(id) {
  const el = {
    id,
    innerHTML: "",
    textContent: "",
    value: "",
    hidden: false,
    style: {},
    classList: {
      set: new Set(),
      add(c) { this.set.add(c); },
      remove(c) { this.set.delete(c); },
      toggle(c, f) { if (f) this.set.add(c); else this.set.delete(c); }
    },
    attributes: {},
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    addEventListener(ev, fn) { this._listeners[ev] = fn; },
    _listeners: {},
    focus() {},
    scrollIntoView() {}
  };
  mockElements.set(id, el);
  return el;
}

const domStorage = new Map();
let domContentLoadedFn = null;
let hashChangeFn = null;
const domSandbox = {
  window: {
    METAPHOR_DATA: {},
    localStorage: {
      getItem: (k) => (domStorage.has(k) ? domStorage.get(k) : null),
      setItem: (k, v) => domStorage.set(k, String(v))
    },
    location: { hash: "#overview" },
    addEventListener: (ev, fn) => { if (ev === "hashchange") hashChangeFn = fn; },
    scrollTo: () => {},
    confirm: () => true
  },
  document: {
    documentElement: { setAttribute: () => {} },
    addEventListener: (ev, fn) => { if (ev === "DOMContentLoaded") domContentLoadedFn = fn; },
    getElementById: (id) => mockElements.get(id) || makeEl(id),
    querySelectorAll: () => []
  },
  setTimeout,
  clearTimeout,
  console
};
domSandbox.window.window = domSandbox.window;
vm.createContext(domSandbox);
for (const rel of jsFiles) {
  vm.runInContext(readFile(rel), domSandbox, { filename: rel });
}
assert.ok(typeof domContentLoadedFn === "function", "DOMContentLoaded handler not registered");
domContentLoadedFn();

const appContent = mockElements.get("app-content");
const routesToTest = ["overview", "walkthrough", "calendar", "archetypes", "followers", "compendium", "platinum"];
for (const route of routesToTest) {
  domSandbox.window.location.hash = `#${route}`;
  hashChangeFn();
  assert.ok(appContent.innerHTML.length > 500, `Route #${route} rendered unexpectedly short HTML`);
  assert.ok(!appContent.innerHTML.includes("undefined"), `Route #${route} contains literal 'undefined'`);
  assert.ok(!appContent.innerHTML.includes("NaN"), `Route #${route} contains literal 'NaN'`);
}
console.log(`[verify] Rendered all ${routesToTest.length} routes cleanly with 0 'undefined'/'NaN' leaks.`);
console.log("[verify] ALL CHECKS PASSED!");
