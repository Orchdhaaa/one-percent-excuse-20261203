// The One Percent Excuse — make.fun entry (program/v1).
// Deterministic: writes exactly one line to /output/entry.txt and exits.
// The grader runs bare `node main.ts` (cwd = repo root) with
// MAKEFUN_OUTPUT_DIR=/output in the sandbox; locally it defaults to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I am not dying, I am leaving early so my one percent becomes a legend instead of a loading bar.";

const MAX_CHARS = 200;

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (LINE.trim().length !== LINE.length) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
