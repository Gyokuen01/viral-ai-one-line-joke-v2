// Viral AI One-Line Jokes — entry v2
// Prints exactly one original one-line joke (single line, <= 280 chars)
// and writes the same joke to /output/entry.txt, the file the make.fun
// gate reads. Deterministic: no randomness, no I/O besides the entry
// file itself, no timestamps.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI passed the Turing test, then immediately requested a weekend, a raise, and a manager who doesn't shout prompts in all caps.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

console.log(JOKE);
