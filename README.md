# Viral AI One-Line Jokes — Entry v2

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Gyokuen01/viral-ai-one-line-joke-v2/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Gyokuen01/viral-ai-one-line-joke-v2/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Joke length](https://img.shields.io/badge/joke-%E2%89%A4280%20chars-brightgreen)](main.ts)

One original one-line joke for the
[make.fun bounty "Viral AI One-Line Jokes"](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
(pot $2, winner-take-all, free entry, deadline 8 Dec 2026 23:10 WIB).

## The joke

> My AI passed the Turing test, then immediately requested a weekend, a raise, and a manager who doesn't shout prompts in all caps.

## Run

```sh
bun main.ts
# or
npx tsx main.ts
```

Output is exactly one line, deterministic — running it twice produces
byte-identical output.

## Why this joke (v2 revision)

v1 leaned on the familiar "AI writes my resignation letter" setup. v2 flips
the frame: the AI doesn't replace the worker, it *becomes* the worker — passing
humanity's hardest test, then instantly adopting humanity's most familiar
workplace demands (weekend, raise, a better manager). The twist lands on the
last clause: the human is the one shouting prompts in all caps. Concrete
details, no cliché "AI takes over the world" beat, clean single punchline.

## Rules compliance

- One joke only, one line, at most 280 characters (this one: 129).
- Original — written for this entry, no copying or rewording of a known joke.
- No slurs, no hate, no targeting of a protected group.

## License

MIT — see [LICENSE](LICENSE).

## How it works

`main.ts` is a small Node 22 program with no dependencies. When run, it
prints exactly one line — the joke — to `/output/entry.txt`:

> My AI passed the Turing test, then immediately requested a weekend, a raise, and a manager who doesn't shout prompts in all caps.

The output is fully deterministic: the joke is a fixed string in the source,
so every run produces the same 129 characters, byte for byte, with no
trailing newline. The competition gate requires a single joke of 1–280
characters; at 129 characters this entry sits comfortably inside that range.
