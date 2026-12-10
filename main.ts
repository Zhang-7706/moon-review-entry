// One Line: The Moon's Review of Earth.
//
// The Moon, after four billion years: it did the work (the tides) and
// got stared at through telescopes in return. Concrete, a little
// devastating, no generic poetry. The verdict is the last word: lonely.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review itself: four billion years of tides, one verdict.
const REVIEW =
  "Four billion years pulling your tides, and all you learned was to stare back through glass and call me lonely.";

// The gate takes 1-140 characters and rejects blank-only text. Refuse
// to write anything outside it instead of handing in an invalid entry.
const size = REVIEW.length;
if (size < 1 || size > 140 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${size} characters; the gate needs 1-140`);
}

function placeReview(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), REVIEW, 'utf8');
}

// The grader's output directory, falling back to the documented /output.
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
placeReview(target);

// Leave a second copy beside the program, in case the run is graded
// from the repository's own output folder rather than the mounted one.
if (target !== 'output') {
  try {
    placeReview('output');
  } catch {
    // The mounted directory is the one that counts; the local copy is a bonus.
  }
}
