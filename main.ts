// The One Percent Excuse — make.fun entry
// Writes exactly one line: the excuse a laptop gives for dying at 1% battery.
// Node 22, standard library only. Output goes to /output/entry.txt
// (override with OUTPUT_DIR for a local run).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been at 1% for forty minutes. That wasn't battery. That was me holding a grudge.";

function main(): void {
  // Gate self-check: the sealed scorer wants UTF-8 text, 1-200 chars,
  // a single line, and more than whitespace.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry is ${LINE.length} chars, gate needs 1-200`);
  }
  if (LINE.includes("\n") || LINE.trim().length === 0) {
    throw new Error("entry must be one non-blank line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  // Round-trip check: what landed on disk must be exactly the line.
  if (readFileSync(outPath, "utf8") !== LINE + "\n") {
    throw new Error("entry.txt on disk does not match the line");
  }
}

main();
