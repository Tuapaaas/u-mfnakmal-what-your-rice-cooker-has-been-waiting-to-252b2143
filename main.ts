// What Your Rice Cooker Has Been Waiting to Say
// make.fun bounty: u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// The joke's angle: a rice cooker has done the same job perfectly, night
// after night, for years — yet its person still doesn't trust it and lifts
// the lid to check. The machine finally points out that the roles are
// backwards: it is the reliable one, and the human is the one who keeps
// interfering. The turn lands in the last few words, when the cooker
// reframes itself as the suspect instead of the cook.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've steamed your rice every night for six years, and you still lift my lid to check on me — like I'm the one who can't be trusted.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

console.log(`Wrote entry.txt (${LINE.length} chars): ${LINE}`);
