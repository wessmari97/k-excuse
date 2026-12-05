// The Worst Excuse for Replying "k" — make.fun bounty
// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
//
// The entry is the funniest one-line excuse for replying "k" to a
// three-paragraph message. The line below pleads guilty with an explanation:
// the sender did read everything, felt everything, and then watched their
// own thumb file the whole emotional response under one letter.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever leaves the gate's 1..280 cap.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Sorry, I read all three paragraphs twice, felt everything you felt, and then my thumb filed the entire emotional response under 'k'.";

if (LINE.length < 1 || LINE.length > 280) {
  console.error(`entry refusal: the line is ${LINE.length} characters, outside the gate's 1..280 cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: ${LINE.length} characters`);
