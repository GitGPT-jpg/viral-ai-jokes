// SPDX-License-Identifier: MIT
// make.fun entry: Viral AI One-Line Jokes
// Writes one original one-line joke (<=280 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir() {
  const raw = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return isAbsolute(raw) ? resolve(raw) : resolve(scriptDir, raw);
}

// The joke: an AI that cannot be funny, apologizing at length instead —
// the apology is the punchline, and it is one the model would actually give.
const LINE =
  "I asked my AI for a joke about AI, and it said: 'I'm sorry, as a language model I can't be funny — but here's a 400-word apology instead.'";

const MAX_CHARS = 280;

function main() {
  const line = LINE.trim();
  // Count characters as code points, matching how a UTF-8 gate counts text.
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${charCount}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${outPath} (${charCount} chars): ${line}`);
}

main();
