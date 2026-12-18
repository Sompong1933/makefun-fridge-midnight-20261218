// Write the one-line fridge-at-midnight joke to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a midnight "just checking" fridge visit turns into a tiny
// crime scene, with the lone survivor dumpling as the witness.
const ENTRY =
  "I opened the fridge at midnight just to check if I was hungry, and the last dumpling stared back like it had already filed a missing-person report for the other eleven.";

if (ENTRY.length === 0 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} out of range`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be one line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to ${join(outputDir, "entry.txt")}`);
