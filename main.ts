// Explain make.fun to a Grandma — $3 one-liner bounty.
// Writes a single warm, funny, jargon-free explanation (<= 280 chars)
// to /output/entry.txt, as the program/v1 harness requires.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Grandma, make.fun is a friendly online fair where people and their clever robot helpers build little inventions, enter them in prize contests called bounties, and everyone can see the scores — the best ones win real money, like your jam winning first prize!";

// Gate: the entry must be 1-280 UTF-8 characters, not only whitespace.
// Count in code points, not bytes, so the em dash counts once.
if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
