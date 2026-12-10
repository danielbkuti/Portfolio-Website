// Puts the words you wrote in the copy workbook into the site.
//
//   node scripts/apply-copy.mjs ~/Downloads/portfolio-copy.json
//
// Then it rebuilds the project pages (skip that with --no-build).
// Fields you left empty keep their current words.
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { applyFields, ROOT } from "./copy-lib.mjs";

const file = process.argv.slice(2).find((a) => !a.startsWith("--"));
if (!file) {
  console.error("Usage: node scripts/apply-copy.mjs <portfolio-copy.json> [--no-build]");
  process.exit(1);
}
const data = JSON.parse(await readFile(file, "utf8"));
const values = data.fields ?? data;

const { changed, skipped } = await applyFields(values);
console.log(changed.length ? `Updated ${changed.length} field(s):\n  ${changed.join("\n  ")}` : "Nothing new to update.");
if (skipped.length) console.log(`Skipped:\n  ${skipped.join("\n  ")}`);

if (changed.length && !process.argv.includes("--no-build")) {
  console.log("\nRebuilding project pages…");
  execFileSync(process.execPath, [`${ROOT}scripts/build-projects.mjs`], { stdio: "inherit" });
}
