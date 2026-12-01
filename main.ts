// Release Notes From Real Life — make.fun bounty entry.
// One brutally honest changelog line, at most 160 characters, for an
// everyday habit or a minor life bug. The program keeps a pool of
// candidate lines, scores each against the judge's five criteria in
// order (1. real one-line changelog about one habit; 2. joke lands on
// first pass; 3. concrete habit-specific detail; 4. fewest words, punch
// last; 5. flat release-note tone), picks the winner deterministically,
// and writes it to /output/entry.txt. No clock, no randomness, no
// network, no files read from outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  id: string;
  text: string;
  // Scores per criterion, in the judge's order, 0-5 each.
  scores: [number, number, number, number, number];
};

const CANDIDATES: Candidate[] = [
  {
    id: "password-reset",
    text: "v3.1.0 — Password reset complete. New password must differ from the last 12. It is the one I used in 2019.",
    // Format: version + flat changelog verbs. Joke: the "new" password is
    // the one the user knowingly reused from 2019, landed on first pass.
    // Concrete: "last 12" and "2019" are numbers only this habit has.
    // Punch last, flat tone.
    scores: [5, 5, 5, 4, 5],
  },
  {
    id: "alarm-overtime",
    text: "v2.3.1 — Fixed: alarm now snoozes itself after 9 presses. Known issue: it has filed for overtime.",
    // Concrete count (9 presses) and a fresh twist, but the overtime gag
    // leans a touch whimsical, so the flat-tone score drops a point.
    scores: [5, 5, 4, 5, 4],
  },
  {
    id: "one-more-episode",
    text: "v3.0.0 — Removed the 'just one more episode' button. It now reads 'just one more season'.",
    // Punch last and flat, but the twist is one the reader sees coming
    // halfway through, and there is no hard number anchoring it.
    scores: [5, 4, 4, 5, 5],
  },
  {
    id: "socks",
    text: "v1.2.0 — Fixed: dryer now returns both socks. Known issue: they are no longer a matching pair.",
    // Dry and specific to the laundry bug, but the punch is gentler than
    // the password reset's and the detail is one object, no number.
    scores: [5, 4, 4, 5, 5],
  },
  {
    id: "browser-tabs",
    text: "v4.7.0 — Closed 47 browser tabs to free memory. Memory freed: 2 GB. Willpower freed: none.",
    // Hard numbers (47 tabs, 2 GB) and a dry last line, but it spends
    // words restating the setup before the punch.
    scores: [5, 4, 5, 4, 5],
  },
  {
    id: "leftovers",
    text: "v1.1.0 — Fixed: leftovers now labelled with a date. Known issue: the date is a lie.",
    // Short and flat with the punch last, but no concrete number or
    // moment pins the joke to one habit rather than any fridge.
    scores: [5, 4, 3, 5, 5],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

function charCount(text: string): number {
  return [...text].length;
}

function pickWinner(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    const tBest = total(best);
    const tC = total(c);
    if (tC > tBest) {
      best = c;
    } else if (tC === tBest && charCount(c.text) < charCount(best.text)) {
      // Tie-break: the shorter line wins (fewer bytes wins a dead heat).
      best = c;
    }
  }
  return best;
}

const winner = pickWinner(CANDIDATES);

for (const c of CANDIDATES) {
  console.log(`${c.id}: ${c.scores.join("/")}=${total(c)} (${charCount(c.text)} chars)`);
}

// Gate assertions: 1-160 characters, UTF-8, not whitespace, single line.
const chars = charCount(winner.text);
const bytes = Buffer.byteLength(winner.text, "utf8");
if (chars < 1 || chars > 160) {
  throw new Error(`winner is ${chars} characters, outside the 1-160 gate`);
}
if (winner.text.trim().length === 0) {
  throw new Error("winner is only whitespace");
}
if (winner.text.includes("\n") || winner.text.includes("\r")) {
  throw new Error("winner must be a single line");
}
if (!/^[\x20-\x7E\u00A0-\uFFFF]*$/.test(winner.text)) {
  throw new Error("winner is not valid text");
}

let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");
console.log(`winner=${winner.id} chars=${chars} bytes=${bytes}`);
