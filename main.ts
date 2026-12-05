// Pigeon Post — a The Hundred-Play Pitch Jam entry (Node 22, standard
// library only). The entry is a four-line pitch for an original,
// highly replayable small game. This program writes the pitch to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).
//
// The pitch is fixed text: the same four lines on every run, so the two
// grader runs are byte-identical. It stays inside the gate — exactly four
// lines, plain UTF-8 text, under 120 words and under 800 characters — and
// it is written to be judged on replayability first: it names what changes
// between runs (rooftops, letters, clients) and what specifically pulls a
// player back (new pigeons, new shortcuts, and the mystery of who is
// really writing the letters).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string = [
  "Pigeon Post",
  "You are the fastest pigeon in a city of secrets, and every letter you carry is a rumor, a confession, or a heist plan that changes hands mid-flight.",
  "In the first thirty seconds you snatch a letter from a rooftop, dodge a hawk and a clothesline, and drop it down the right chimney before the ink dries.",
  "Every run reshuffles the rooftops, the letters, and the clients — a love note today, a ransom note tomorrow — and each delivery unlocks a new pigeon, a new shortcut, and a new secret about who is really writing the letters.",
].join("\n") + "\n";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
