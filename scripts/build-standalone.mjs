import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const cssTheme = read("css/theme.css");
const cssComponents = read("css/components.css");

const jsOrder = [
  "js/data/overview.js",
  "js/data/walkthrough.js",
  "js/data/calendar.js",
  "js/data/archetypes.js",
  "js/data/followers.js",
  "js/data/compendium.js",
  "js/state.js",
  "js/app.js"
];

const bundledJs = jsOrder
  .map((rel) => `/* === ${rel} === */\n${read(rel)}`)
  .join("\n\n")
  .replace(/<\/script>/gi, "<\\/script>");

let html = read("index.html");

// Inline stylesheets
html = html.replace(
  /<link rel="stylesheet" href="css\/theme\.css" \/>\s*<link rel="stylesheet" href="css\/components\.css" \/>/,
  `<style>\n${cssTheme}\n\n${cssComponents}\n</style>`
);

// Replace external scripts with one inline script block
html = html.replace(
  /<!-- Ordered Classic Scripts[\s\S]*?<script defer src="js\/app\.js"><\/script>/,
  `<script>\n${bundledJs}\n</script>`
);

const outFile = path.join(ROOT, "暗喻幻想-阿卡德梅典藏攻略.html");
fs.writeFileSync(outFile, html, "utf8");

const stat = fs.statSync(outFile);
console.log(`[build-standalone] Built ${outFile} (${(stat.size / 1024).toFixed(1)} KB)`);
