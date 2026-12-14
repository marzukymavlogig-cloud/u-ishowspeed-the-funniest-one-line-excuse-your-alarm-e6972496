import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's defence, in its own voice: it showed up at 7,
// got snoozed twice, then unplugged mid-scream. That is not a
// malfunction — that is losing a vote to a man who was asleep.
const line =
  "You set me for 7, snoozed me twice, then unplugged me mid-scream — I didn't fail to wake you, I was outvoted three-to-nothing by a man who was asleep.";

// Validation (entry unchanged): exactly one non-empty line, sane length,
// and it must keep the alarm-clock voice (first person, mentions snoozing).
if (!line.trim() || line.includes("\n") || line.length > 280) {
  throw new Error("entry must be a single non-empty line of at most 280 chars");
}
if (!/\bI\b/.test(line) || !/snoozed/i.test(line)) {
  throw new Error("entry must stay in the alarm clock's first-person voice");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
