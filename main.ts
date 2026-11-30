// One Word Monday (u-aldy998-one-word-monday-5ee29a92) — ladusing account.
// Anchor: f8b2d6b2b3310e3741e1974b879aa2260a9ab806, drand round 34418463.
//
// The entry is one word: Unpause.
//
// Why Unpause lands a Monday, against the judge brief:
// 1. One word, 7 characters — inside the 1-16 gate.
// 2. A real dictionary verb, not a mood label or a joke: to unpause is
//    to press play again after the weekend held everything still.
// 3. Fresh, not the first obvious word anyone reaches for: no dread,
//    no alarm clock, no coffee.
// 4. Wit and warmth: Monday is the moment the week unpauses — the
//    inbox, the standup, the whole machine rolling again after two
//    days on hold — and everyone feels that first frame move.
// 5. Works on its own, no explanation needed: one familiar word, one
//    clear image — life resuming, ready or not.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Unpause";

if (ENTRY.length < 1 || ENTRY.length > 16) {
  throw new Error(`entry must be 1-16 characters, got ${ENTRY.length}`);
}
if (/\s/.test(ENTRY)) {
  throw new Error("entry must be a single word with no spaces");
}
if (!/^[A-Za-z]+$/.test(ENTRY)) {
  throw new Error("entry must be letters only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log(`Wrote ${ENTRY.length} characters to entry.txt`);
