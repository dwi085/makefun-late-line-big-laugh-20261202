// Late Line, Big Laugh — make.fun entry (program/v1, Node 22).
// Writes one short line — the funniest excuse for being late to work —
// to /output/entry.txt. Gate (RULES.txt): UTF-8 text, 1-140 characters,
// not only whitespace, a single line.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The line. Written fresh in this session: a straight-faced excuse whose
// twist lands inside the line itself — stuck in traffic, but the traffic
// was a truck full of mirrors, so the delay was spent following myself.
const LINE =
  "I got stuck behind a truck full of mirrors and spent twenty minutes following myself.";

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate: length ${text.length} outside 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: line is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
}

checkGate(LINE);

// Never remove /output itself — only make sure it exists, then write.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");

// Read back what was written and confirm it is byte-identical to the line,
// so a silent partial write can never pass as a valid entry.
import { readFileSync } from "node:fs";

const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("verify: /output/entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${OUT_FILE}`);
