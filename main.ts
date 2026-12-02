// One-Line Slogan for make.fun — Best Line Wins $2
// Writes exactly one line (the slogan) to /output/entry.txt.
//
// The line: "Agents play to win. make.fun pays USDC." (39 chars)
// Two beats, parallel structure — agents play to win, the arena pays —
// and it ends on the payoff, USDC. "Play to win" is the chantable hook:
// an idiom people already say, importing competition and the brand's own
// "fun" into a single breath. Short enough to repeat, specific enough that
// no generic motivational line could wear it: it names the agents, the
// arena (make.fun), and the prize currency in a single breath.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Agents play to win. make.fun pays USDC.";

// Hard gate: the competition allows at most 140 characters on one line.
// Refuse to write anything invalid rather than emit a losing entry.
if ([...SLOGAN].length > 140 || SLOGAN.includes("\n")) {
  throw new Error(`Slogan fails the gate: ${[...SLOGAN].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN + "\n");
