// Funniest lazy one-liner.
//
// Writes a single joke about being lazy to the harness output file
// (/output/entry.txt): one sentence, under 200 characters, with the
// punchline landing at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I moved my phone charger across the room so I'd have to get up, " +
  "then I bought a longer cable.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line is ${LINE.length} chars, must be 1-200`);
  }
  if (LINE.includes("\n") || LINE.trim().length === 0) {
    throw new Error("line must be a single non-blank line");
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path: string = join(outDir, "entry.txt");
  writeFileSync(path, LINE, "utf-8");
  console.log(LINE);
}

main();
