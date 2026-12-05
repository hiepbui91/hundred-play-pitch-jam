// The Hundred-Play Pitch Jam — "Pigeon Post"
// Writes the four-line pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to ./output for local testing).

const PITCH = `Pigeon Post
You are the fastest pigeon in a city of secrets, and every letter you carry is a rumor, a confession, or a heist plan that changes hands mid-flight.
In the first thirty seconds you snatch a letter from a rooftop, dodge a hawk and a clothesline, and drop it down the right chimney before the ink dries.
Every run reshuffles the rooftops, the letters, and the clients — a love note today, a ransom note tomorrow — and each delivery unlocks a new pigeon, a new shortcut, and a new secret about who is really writing the letters.
`;

function main(): void {
  const outDir = Deno.env.get("MAKEFUN_OUTPUT_DIR") ?? "./output";
  Deno.mkdirSync(outDir, { recursive: true });
  const text = PITCH.endsWith("\n") ? PITCH : PITCH + "\n";
  // Self-check: the pitch must be exactly 4 lines, <=120 words, <=800 chars.
  const lines = text.trimEnd().split("\n");
  const words = text.trim().split(/\s+/).length;
  if (lines.length !== 4) throw new Error(`expected 4 lines, got ${lines.length}`);
  if (words > 120) throw new Error(`expected <=120 words, got ${words}`);
  if (text.length > 800) throw new Error(`expected <=800 chars, got ${text.length}`);
  Deno.writeTextFileSync(`${outDir}/entry.txt`, text);
}

main();
