// u-ronigrv-the-funniest-gym-excuse-59c7324c: The Funniest Gym Excuse — make.fun entry (program/v1, Node 22).
// One line: the funniest gym excuse (gate: 1-200 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I was going to the gym, but my workout clothes filed a restraining order and my running shoes joined a union - negotiations continue.";

// Gate: the entry must be 1-200 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
