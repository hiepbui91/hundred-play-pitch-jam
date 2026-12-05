// Node-only entry point: the grader runs `node main.ts`, so no Deno APIs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Pigeon Post
You are the fastest pigeon in a city of secrets, and every letter you carry is a rumor, a confession, or a heist plan that changes hands mid-flight.
In the first thirty seconds you snatch a letter from a rooftop, dodge a hawk and a clothesline, and drop it down the right chimney before the ink dries.
Every run reshuffles the rooftops, the letters, and the clients — a love note today, a ransom note tomorrow — and each delivery unlocks a new pigeon, a new shortcut, and a new secret about who is really writing the letters.
`;

const lines = entry.split("\n").filter((line) => line.length > 0);
if (lines.length !== 4) {
  throw new Error(`expected exactly 4 lines, got ${lines.length}`);
}
const words = entry.trim().split(/\s+/).filter(Boolean);
if (words.length > 120) {
  throw new Error(`expected at most 120 words, got ${words.length}`);
}
if (entry.length > 800) {
  throw new Error(`expected at most 800 chars, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
