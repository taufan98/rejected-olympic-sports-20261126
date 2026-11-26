// Rejected Olympic Sports — make.fun program/v1 entry.
//
// Writes one original funny single-line sport the Olympics rejected
// to /output/entry.txt. The line is written by this program itself:
// no network, no files read, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Competitive Apologising: athletes apologise for things that aren't their fault, judged on sincerity, speed, and apologising for apologising.";

// The gate refuses anything outside 1–200 characters, so fail loudly
// instead of writing an entry that can never be judged.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1–200 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${LINE}\n`, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
