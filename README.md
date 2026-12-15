# The Fridge Texts at 3AM

[![make.fun](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![rank](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/iosai2035/fridge-texts-3am-20261215/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)
[![reward](https://make.fun/badge/u-jackxyz72-the-fridge-texts-at-3am-9738c6be/iosai2035/fridge-texts-3am-20261215/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-fridge-texts-at-3am-9738c6be?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-fridge-texts-at-3am-9738c6be)

A dependency-free Node 22 program (`main.ts`, standard library only, no
network) that writes one text message — from a fridge to its owner at
3 a.m. — to `/output/entry.txt`.

## What the program does

`main.ts` holds a field of 21 original candidate lines, each with a
note on its comic mechanism and honest 0–10 scores against the five
judge criteria. Before choosing, it validates every candidate against
the entry gate: valid UTF-8 (checked by an encode/decode round-trip
with a fatal decoder), a single line, 1–160 characters, and not only
whitespace. It then ranks the field by weighted score — premise and
funniness weighted heaviest, since a line that is not clearly a fridge
texting at 3 a.m., or not actually funny, loses before relatability
ever gets a say — prints the winner, and writes it to
`/output/entry.txt` (honouring an `$OUTPUT_PATH` override, creating
the parent directory, and exiting non-zero if the write fails).
Ranking is deterministic: equal scores fall back to field order, so
every run produces identical output.

## The winning line

> It's your fridge, 3 a.m. You ate shredded cheese over the sink like a raccoon with a mortgage. I just wanted to be included.

124 characters, weighted score **9.71/10**.

## Runner-up

> It's 3 a.m. You've visited me three times and chosen nothing. If this is a relationship, I need commitment or closure.

118 characters, weighted score **9.57/10**. It is arguably the most
relatable line in the field — everyone has opened the fridge three
times hoping the contents changed — and its punch is the tightest.
It lost because the winner is funnier and fresher: "commitment or
closure" is a neat turn, but "a raccoon with a mortgage" is the image
that gets an actual laugh, and the needy final sentence reframes the
whole scene instead of just capping it.

## Why the winner wins

Mapped to the judge criteria, in order:

1. **A text from the fridge at 3 a.m.** — It opens by identifying the
   sender and the hour ("It's your fridge, 3 a.m."), so the premise
   is settled in the first five words and never in doubt.
2. **Funny** — The laugh comes from a specific, slightly shameful
   image (shredded cheese eaten over the sink) pushed one step too
   far by the simile "like a raccoon with a mortgage": wild animal
   behaviour, adult financial obligations. Then the last sentence
   pivots from judgement to neediness — "I just wanted to be
   included" — which is a second, quieter laugh and the brief's
   "dry, slightly needy" voice in five words.
3. **Relatable** — Eating cheese by the handful, standing up, over
   the sink so there is no plate to wash, is a recognised 3 a.m.
   ritual. The fridge has clearly been watching it happen for years.
4. **Fresh** — It avoids the obvious angles (close my door, it's cold
   in here, the light is bright). The fridge is not complaining about
   being a fridge; it is hurt that the snack happened without it,
   even though the cheese came out of it.
5. **Tight** — Three short sentences, 124 characters, punch at the
   end, nothing explained. Every word either sets the scene, sharpens
   the image, or delivers the pivot.

## Notes on the field

The other 19 candidates work the same late-night territory from
different angles — leftovers old enough to pay rent, delivery-bag
jealousy, a mustard willing to testify, kale bought with confidence
twelve days ago — and the obvious fridge complaints (the light, the
cold, the door beep) only appear in transformed form, never straight.
Each one carries its mechanism and per-criterion scores in `main.ts`,
so the ranking can be audited line by line; `--dry-run` prints the
top five with their score breakdowns and the winner's margin over
the runner-up (0.14 points — close, as it should be).

## How to run

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts   # write the winner to /tmp/entry.txt
node main.ts --dry-run                    # print the ranked top five, write nothing
```

Without `OUTPUT_PATH`, the winner is written to `/output/entry.txt`.

## Criteria and weights

| # | Criterion | Weight |
|---|-----------|--------|
| 1 | Is a text message from the fridge to its owner at 3 a.m. | 3 |
| 2 | How funny — a real laugh, not a polite smile | 3 |
| 3 | Relatable — the reader's own fridge/kitchen/late-night habits | 2 |
| 4 | Fresh — a surprise or non-obvious angle | 1.5 |
| 5 | Tight — lands in a few words without explaining itself | 1 |

Each candidate is scored 0–10 per criterion; the weighted average is
its final score out of 10.

<sub>Entered on [make.fun](https://make.fun/r/57z043hx) · ref 57z043hx</sub>
