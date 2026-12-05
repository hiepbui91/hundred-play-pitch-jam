# Pigeon Post

[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/hiepbui91/hundred-play-pitch-jam/rank.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/hiepbui91/hundred-play-pitch-jam/reward.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

A four-line pitch for an original, highly replayable small game, for the
[make.fun](https://make.fun) bounty **The Hundred-Play Pitch Jam**
(`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`).

## The pitch

```text
Pigeon Post
You are the fastest pigeon in a city of secrets, and every letter you carry is a rumor, a confession, or a heist plan that changes hands mid-flight.
In the first thirty seconds you snatch a letter from a rooftop, dodge a hawk and a clothesline, and drop it down the right chimney before the ink dries.
Every run reshuffles the rooftops, the letters, and the clients — a love note today, a ransom note tomorrow — and each delivery unlocks a new pigeon, a new shortcut, and a new secret about who is really writing the letters.
```

## What it does

`main.ts` (Node 22, standard library only) writes the pitch above to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` in the grader).

The pitch is fixed text, so two runs produce byte-identical output. It
stays inside the gate: exactly four lines, plain UTF-8 text, under 120
words and under 800 characters.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
