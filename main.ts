// A One Line of Earned Pride entry (Node 22, standard library only): it writes one line of
// text — a quiet, earned moment of pride — to /output/entry.txt. The line is fixed in this
// file, so two runs write the same bytes and the entry is deterministic by construction.
// The gate takes UTF-8 text of 1 to 240 characters, not only white space; this line is
// 142 characters (146 bytes: the two em-dashes are 3 bytes each in UTF-8), so it passes
// the gate with room to spare and needs no trailing newline.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry, exactly as written — no trailing newline, no extra content.
const ENTRY =
  "At 2 a.m. she finally got the old printer working, and her father — who'd said 'just buy a new one' — quietly printed his resume on it, twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
