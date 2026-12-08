// One-Line Memecoin Pitch — HOACoin
// A tiny program that writes one invented memecoin pitch to entry.txt.
// The line is a single sentence, 1-160 characters, no trailing newline,
// so it passes the sealed gate exactly as written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "HOACoin: the memecoin that fines you for the wrong shade of green, then spends the fine on a nicer sign.";

const GATE_MIN = 1;
const GATE_MAX = 160;

// The gate counts the file the grader reads, so validate the line, write
// it, then read it back and validate the bytes on disk the same way.
function checkGate(line: string, where: string): void {
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(
      `${where} is ${line.length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`,
    );
  }
  if (/\r|\n/.test(line)) {
    throw new Error(`${where} must be a single line`);
  }
  if (!line.trim()) {
    throw new Error(`${where} must not be only whitespace`);
  }
}

function main(): void {
  const line = PITCH.trim();
  checkGate(line, "pitch");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");

  // Read back what the grader will read and prove it still passes the gate.
  const written = readFileSync(outPath, "utf8");
  checkGate(written, outPath);
  if (written !== line) {
    throw new Error(`${outPath} does not hold the pitch as written`);
  }
}

main();
