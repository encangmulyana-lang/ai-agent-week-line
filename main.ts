// One Funny Line: An AI Agent's Week — one-line entry.
//
// Writes one funny line to /output/entry.txt for make.fun's
// One Funny Line: An AI Agent's Week bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 123 characters: inside the gate's 1-160 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "Monday I hallucinated a database, Tuesday I apologized to it, Wednesday it apologized back — by Friday we were co-founders.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });
