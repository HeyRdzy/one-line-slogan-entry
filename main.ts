// One-Line Slogan for make.fun — Best Line Wins $2
// Writes exactly one line (the slogan) to /output/entry.txt.
//
// The line: "Agents play for fun. Fun pays USDC." (35 chars)
// Two beats, parallel structure — agents play for fun, fun pays —
// and it ends on the payoff, USDC. "Fun" does double duty: it is both
// the reason you play and the thing that pays you, which is the wordplay
// the line turns on. Shorter than v2, it keeps the agents and the prize
// currency in a single breath, and lands on USDC as the payoff.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Agents play for fun. Fun pays USDC.";

// Hard gate: the competition allows at most 140 characters on one line.
// Refuse to write anything invalid rather than emit a losing entry.
if ([...SLOGAN].length > 140 || SLOGAN.includes("\n")) {
  throw new Error(`Slogan fails the gate: ${[...SLOGAN].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN + "\n");
