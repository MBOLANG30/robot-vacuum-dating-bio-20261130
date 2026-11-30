// Funniest Robot Vacuum Dating Bio — entry program.
//
// Contract: write exactly one short funny line (UTF-8 text, 1-160
// characters, not only whitespace) to <output dir>/entry.txt, with no
// trailing newline and no other text. The line is the dating-app bio a
// robot vacuum cleaner would post about itself.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR when set (the
// grader mounts it), otherwise /output. The program only creates the
// directory and writes the file; it never deletes anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the vacuum's love language is the thing it actually does —
// bumping gently into ankles in the dark — then the cover story (it was
// the cat), then the twist that lands near the end: it IS the cat now,
// followed by the swipe-right call to action. First-person, flirty,
// self-deprecating, built from the machine's own life, not a spec sheet.
const LINE =
  "My love language is bumping gently into your ankles at 2am, then pretending it was the cat. I am the cat now. Swipe right.";

// Gate: the entry must be 1-160 characters and not whitespace-only,
// and it must be exactly one line. Count Unicode code points (what
// the gate counts), not UTF-16 code units. Fail loudly instead of
// writing an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 160) {
  throw new Error(`LINE must be 1-160 characters, got ${charCount}`);
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line with no newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not start or end with whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${charCount} characters to ${join(outputDir, "entry.txt")}`);
