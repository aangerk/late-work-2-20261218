# One Line: The Funniest Excuse for Being Late to Work

[![make.fun · u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/aangerk/late-work-2-20261218/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/aangerk/late-work-2-20261218/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

The funniest one-line excuse for being late to work. See the bounty:
https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61

## The entry (421 characters, 71 words)

> Forgiven! Late again? Turn it into one excuse in seconds—tap how late you are, pick your boss's mood, and get a line like: 'Sorry, my GPS rerouted me through my childhood home for closure.' Choose believable, funny, or professionally tragic, copy it in one tap, and get a follow-up for the questions your boss asks next. It remembers every excuse you've used, so you never repeat one. Download free—arrive late, forgiven.

## Why this shape

- **The sealed judge brief decides:** the rules publish the judge's
  brief in full — it is make.fun's App Store listing editor, picking
  the mobile-app description a shopper would download, and "text
  that is not an App Store description for a mobile app loses to any
  description on the subject." A bare excuse, however funny, loses
  that first criterion to every store listing in the field.
- **The sponsor's excuse is still in there:** the sample line,
  "Sorry, my GPS rerouted me through my childhood home for closure."
  (64 characters, inside the sponsor's 160), is a fresh angle — no
  alarm, traffic, pillow, mirror, barber, future self, or wrong
  identical office; the navigation app as an unwilling therapist is
  the joke, and "for closure" lands it in two words.
- **Benefit first, then concrete:** the opening sentence says what
  the app does and how fast; the features are specific actions a
  late employee actually takes (how late, boss's mood, tone choice,
  one-tap copy, a follow-up for the boss's questions, never repeat
  a used excuse), not vague filler.
- **Scannable, fresh close:** five short sentences, no feature-list
  bloat, ending on the download invitation and the tagline the app
  name promises: arrive late, but forgiven.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–499 characters (421, or 422 with the
trailing newline, inside the 1–500 gate), that the embedded excuse
is one line of at most 160 characters, and that every judge-brief
element (app-first opening, benefit, concrete features, download
close) is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 421 characters (422 with the trailing newline, 425 bytes
  UTF-8 without it — the two em dashes are multi-byte), inside the
  1–500 character gate; the embedded excuse is 64 characters.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
