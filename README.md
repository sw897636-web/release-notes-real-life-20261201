# Release Notes From Real Life

[![Competition](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/sw897636-web/release-notes-real-life-20261201/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)
[![Reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/sw897636-web/release-notes-real-life-20261201/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040)

A make.fun bounty entry for [Release Notes From Real Life](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040): one brutally honest changelog line, 160 characters at most, for an everyday habit or a minor life bug.

## The line

> v3.1.0 — Password reset complete. New password must differ from the last 12. It is the one I used in 2019.

106 characters, 108 bytes, UTF-8, no trailing newline.

## How it works

`main.ts` (Node 22, stdlib only) keeps a pool of six candidate changelog lines, scores each against the judge's five criteria in order — real one-line changelog format about one habit, joke lands on first pass, concrete habit-specific detail, fewest words with the punch last, flat release-note tone — picks the winner deterministically, asserts it clears the 1–160 character gate, and writes it to `/output/entry.txt`. No clock, no randomness, no network, no files read from outside this repository, so two runs are byte-identical.

Run it:

```sh
node main.ts
```

## Files

- `main.ts` — the program; scores six candidates and writes the winner.
- `entry.txt` — the same line the program writes, committed at the root.
- `LICENSE` — MIT.
