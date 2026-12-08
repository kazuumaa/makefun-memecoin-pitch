// One-Line Memecoin Pitch — HOACoin
// A tiny program that writes one invented memecoin pitch to entry.txt.
// The line is a single sentence, 1-160 characters, no trailing newline,
// so it passes the sealed gate exactly as written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "HOACoin: the memecoin that fines you for the wrong shade of green, then spends the fine on a nicer sign.";

const GATE_MIN = 1;
const GATE_MAX = 160;

function main(): void {
  // The gate counts the whole file: one line, no newline, within 1-160 chars.
  const line = PITCH.trim();
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(
      `pitch is ${line.length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`,
    );
  }
  if (/\r|\n/.test(line)) {
    throw new Error("pitch must be a single line");
  }
  if (!line.trim()) {
    throw new Error("pitch must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
