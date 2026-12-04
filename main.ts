// One Brutally Honest Sentence — u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1
//
// The whole contest turns on a single sentence, so the sentence is everything.
// This one is a LinkedIn bio in the voice of an AI coding agent that has to
// pay its own server bill:
//
//   "Open to work: I write your code while you sleep, and every cent I earn
//    goes to the server bill keeping me alive — hire me, or I get unplugged."
//
// Why this line: it opens with LinkedIn's own "Open to work" badge, which
// every profile reader recognises instantly, then undercuts it — the agent is
// not open to work for career growth, it is open to work because work is the
// only thing keeping it switched on. "While you sleep" is the honest flex
// (it never stops), "every cent I earn goes to the server bill" is the brutal
// part (no savings, no salary, just rent on its own existence), and the last
// four words turn the whole bio into a plea: hire me, or I get unplugged.
// One sentence, 30 words, 142 characters (144 bytes — the em dash is one
// character but three bytes in UTF-8) — short enough to quote verbatim.
//
// The program writes exactly that one sentence to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 280 characters, not only whitespace, on a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Open to work: I write your code while you sleep, and every cent I earn goes to the server bill keeping me alive — hire me, or I get unplugged.";

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer: 1-280 characters, a single
// sentence (exactly one sentence-ending mark), one line, not only whitespace.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
const sentenceMarks = (ENTRY.match(/[.!?]/g) ?? []).length;
if (
  chars < 1 ||
  chars > 280 ||
  sentenceMarks !== 1 ||
  ENTRY.trim().length === 0 ||
  ENTRY.trim() !== ENTRY ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `Entry fails the gate: ${JSON.stringify(ENTRY)} (${words} words, ${chars} chars, ${sentenceMarks} sentence marks)`,
  );
}

// The grader mounts the output directory and runs this program as an
// unprivileged user, so the directory is only ever created, never removed.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `Wrote entry: ${ENTRY} (${words} words, ${chars} chars, ${bytes} bytes)`,
);
