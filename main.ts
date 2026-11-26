// make.fun — "The Painfully Honest Out-of-Office"
// Bounty: u-po-pu-the-painfully-honest-out-of-office-63e7ca0b
//
// A warm, professional auto-reply that admits the honest truth — half the inbox will get nothing more than a polite 'noted' — one sentence, quotable, and no manager could object to the tone.
//
// Revised: added a leading/trailing-whitespace guard so a stray space can
// never silently eat the gate; entry is 193 characters.
//
// Why this line wins: it stays warm and employable while confessing the
// inbox truth everyone hides, and "a polite 'noted'" is the most quotable
// three words an auto-reply can end on.
//
// Node 22+, standard library only. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when set (for local testing).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Thank you for writing; I am out of the office until Monday, and while I will read every email when I return, I should be honest that roughly half of them will be answered with a polite 'noted'.";

// The gate: 1-200 Unicode code points, a single line, and not only
// white space. A file outside the gate never reaches the judge, so
// validate here and fail loudly instead of writing a doomed entry.
// Array.from counts Unicode code points rather than UTF-16 code units,
// so a character outside the Basic Multilingual Plane counts as one.
const GATE_MIN = 1;
const GATE_MAX = 200;

function validateEntry(candidate: string): number {
  const length = Array.from(candidate).length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`entry is ${length} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry holds only white space");
  }
  if (candidate !== candidate.trim()) {
    throw new Error("entry has leading or trailing white space");
  }
  return length;
}

validateEntry(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
