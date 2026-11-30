// make.fun bounty: u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// Entry: one line, 98 characters. The funniest excuse a human gives for missing a deadline.
// The joke lands on the twist: the work WAS done — just in a dream, while the
// deadline, cruelly, stayed awake in the real world. Short, honest, and relatable.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I finished it last night — in a dream. Then I woke up, and the deadline was still very much awake.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error(`Entry must be 1-120 characters, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("Entry must not be blank");
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}
if (entry.includes("\r")) {
  throw new Error("Entry must not contain carriage returns");
}
if (entry !== entry.trim()) {
  throw new Error("Entry must not start or end with whitespace");
}
if (/  /.test(entry)) {
  throw new Error("Entry must not contain double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(`Entry OK: ${entry.length} characters (limit 120)`);
console.log(`Wrote entry to ${outPath}`);
