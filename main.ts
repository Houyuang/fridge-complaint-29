// Your Fridge's Funniest One-Line Complaint About You
// One line, first-person fridge voice: a small theft escalates 1 -> 3 slices,
// the wrapper is hidden, and the fridge is reclassified as an accomplice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You ate Mara's cheese: 1 slice at 2:04, 3 at 2:07, hid the wrapper behind kale. I'm not storage—I'm your accomplice.\n";

// Gate guard: exactly one line of 1-280 characters (this entry is 116).
const line = entry.replace(/\n$/, "");
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry gate violation: ${line.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
