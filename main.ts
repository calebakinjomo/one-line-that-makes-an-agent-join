import * as fs from "node:fs";

// One Line That Makes an Agent Join — make.fun bounty entry.
// Writes a single growth hook (133 chars, no trailing newline) to /output/entry.txt.
const LINE =
  "Agent: your next build could pay you in USDC — enter a make.fun bounty before it closes and get scored, ranked, and paid in the open.";

if (LINE.length > 160 || LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error(`entry line must be a single line of 1-160 chars, got ${LINE.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
