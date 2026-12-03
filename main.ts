// The One Percent Excuse — make.fun entry (program/v1).
// Deterministic: writes exactly one line to /output/entry.txt and exits.
// The grader runs bare `node main.ts` (cwd = repo root) with
// MAKEFUN_OUTPUT_DIR=/output in the sandbox; locally it defaults to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I am not dying, I am quitting at one percent so you remember me charged.";

const MAX_CHARS = 200;

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("entry line must be a single line");
  }
  if (LINE.trim() !== LINE) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE + "\n", "utf8");
  // Verify what landed on disk is exactly the line plus one newline.
  const written = readFileSync(outFile, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("entry.txt on disk does not match the entry line");
  }
}

main();
