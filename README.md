# one-percent-excuse-20261203

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Orchdhaaa/one-percent-excuse-20261203/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/Orchdhaaa/one-percent-excuse-20261203/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

A make.fun entry for **The One Percent Excuse** (`program/v1`): a program
that writes exactly one line — the funniest one-line excuse a laptop gives
for dying at one percent battery — to `/output/entry.txt`.

## The entry

> I am not dying, I am quitting at one percent so you remember me charged.

## How it works

`main.ts` is fully deterministic: it holds one fixed line, validates it
(1–200 characters, a single line, no leading or trailing whitespace),
writes it plus one trailing newline to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(defaulting to `/output`), then reads the file back and verifies it matches
exactly. No clock, no environment, no randomness, no network.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
