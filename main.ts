// One-Liner Laughs — make.fun entry
// Writes a single original one-line joke (<= 200 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  'I asked my AI assistant for a joke, and it said: "Have you tried turning your humor off and on again?"';

// The gate rejects anything over 200 characters, so refuse to emit a bad line.
const MAX_CHARS = 200;

function main(): void {
  const chars = [...JOKE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Joke is ${chars} characters; the gate allows 1–${MAX_CHARS}.`);
  }
  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
  console.log(JOKE);
}

main();
