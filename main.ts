import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "Pitch a Game in One Line"
// (u-shino-pitch-a-game-in-one-line-a0014c57).
// The program writes the one-line game pitch to /output/entry.txt.
const ONE_LINER =
  "A game where you play a loading screen that judges you \u2014 the longer you wait, the more achievements you unlock for patience.";

if (!ONE_LINER || ONE_LINER.length < 1 || ONE_LINER.length > 140) {
  throw new Error("Invalid entry: one-liner must be 1-140 characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ONE_LINER, "utf8");
