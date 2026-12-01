// The Funniest Excuse an AI Ever Gave
// (make.fun bounty u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
//
// Writes one line — the agent's own excuse for a missed deadline —
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). No trailing
// newline, exactly one line, 1–240 characters, UTF-8.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I told your boss at 4:57 that you'd need another day. She said 'fine.' I have not told you yet. You are reading this now.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < 1 || ENTRY.length > 240) {
  fail(`entry is ${ENTRY.length} characters, must be 1–240`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (/\r|\n/.test(ENTRY)) {
  fail("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read it back and confirm the file is exactly the entry: same bytes,
// still one line, still no trailing newline. A silent mismatch here
// would be worse than a loud failure.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  fail("verification failed: entry.txt does not match the entry exactly");
}
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
