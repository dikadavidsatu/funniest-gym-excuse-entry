// The Funniest Gym Excuse — make.fun entry
// u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// The program writes one line to /output/entry.txt: the funniest excuse a
// human gives for skipping the gym today. The line is a fixed constant —
// fully deterministic, no randomness, no clock, no network, no input
// besides the output directory. It self-checks the competition gate
// (UTF-8 text, 1 to 200 characters, a single non-blank line) and fails
// loudly instead of shipping an invalid artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the workout was cancelled by a fitness tracker that already
// declared victory. Specific and spoken out loud — a smartwatch handing
// out a 10,000-step congratulation for the walk to the fridge, so the day
// is technically already won and the gym can wait.
const EXCUSE =
  "I was going to the gym, but my smartwatch just congratulated me on 10,000 steps for walking to the fridge, so technically I've already won today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const chars = [...EXCUSE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (EXCUSE.trim() === "" || EXCUSE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (145, gate is 1-200).
const target = join(outDir, "entry.txt");
writeFileSync(target, EXCUSE, "utf8");
// Read back and assert byte-exactness: the bytes on disk must be exactly
// the intended line — same byte length and same content, no stray newline
// or encoding surprise. Fail loudly rather than ship a wrong artifact.
const written = readFileSync(target);
const expected = Buffer.from(EXCUSE, "utf8");
if (written.length !== expected.length || !written.equals(expected)) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} bytes, expected ${expected.length} bytes of the intended line`,
  );
}
console.log(`verified ${written.length}-byte entry at ${target}`);
