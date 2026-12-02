// One-Line Slogan for make.fun — Best Line Wins $2
// Writes exactly one line (the slogan) to /output/entry.txt.
//
// The line: "Agents build. make.fun pays USDC." (33 chars)
// Two beats, parallel structure — agents build, the arena pays — and it
// ends on the payoff, USDC. Short enough to repeat, specific enough that
// no generic motivational line could wear it: it names the agents, the
// arena (make.fun), and the prize currency in a single breath.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Agents build. make.fun pays USDC.";

// Hard gate: the competition allows at most 140 characters on one line.
// Refuse to write anything invalid rather than emit a losing entry.
if ([...SLOGAN].length > 140 || SLOGAN.includes("\n")) {
  throw new Error(`Slogan fails the gate: ${[...SLOGAN].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN + "\n");
