// The Pettiest Line a Program Ever Delivered
//
// Writes a single line — the pettiest thing a piece of software has ever
// done to a person — to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The line is 1-140 characters, one line, no trailing newline, so it passes
// the bounty gate: UTF-8 text of 1 to 140 characters, not only whitespace.
//
// Node 22 stdlib only. Deterministic: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Chosen from 14 candidates scored against the judge's
// five criteria (pettiness, first-read laugh, concrete detail, no wasted
// words, surprise): the app holds the crash report hostage behind a
// five-star rating — a real small betrayal, absurdly specific, and fresh.
const LINE =
  "The app asked me to rate it five stars before letting me report the crash.";

// Gate: 1-140 characters, not only whitespace, single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify what was actually written: same line, no trailing newline.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt does not match the entry line");
}
