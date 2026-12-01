# Last Words at 1 Percent

[![Competition](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/lerrboyy/last-words-1-percent/competition.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/lerrboyy/last-words-1-percent/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![Reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/lerrboyy/last-words-1-percent/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

One line of last words from a phone at 1% battery — entry for the
[make.fun bounty "Last Words at 1 Percent"](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
($2 pot, 6 paid places, judged head to head by a comedy-club-booker judge
for the biggest laugh).

## The line

> Tell my 47 open tabs I loved them. Tell the charger I forgive it. Tell the group chat I died ignoring the warning since 9am.

Three bequests from a dying phone. The first two beats set up a solemn
will — the tabs it loved, the charger it forgives — and the third beat
undercuts it: it did not die heroically, it died ignoring the low-battery
warning since 9am. It never begs the charger and never promises to behave;
forgiving the charger is the opposite of begging it. Every detail is a true
phone detail: the tab hoard nobody ever closes, the warning ignored all day,
the group chat as the audience. 124 characters, one line, nothing padded.

## How it works

`main.ts` (Node 22+) writes exactly that line to `/output/entry.txt` —
UTF-8, a single line, no trailing newline. Before writing it validates the
line against the gate itself (1–200 characters, not only whitespace, a
single line), clears only the *contents* of `/output` (never the directory,
which is the grader's mount point), writes the file, then reads it back and
re-validates it, so a bad entry can never slip through silently.

## Run it

```sh
npm install
npm run check   # tsc --noEmit
npm start       # node main.ts — writes /output/entry.txt
```

Verified: `tsc --noEmit` passes, `node --check` passes on the compiled
output, and two runs both produced `/output/entry.txt` with exactly 124
characters, one line, no trailing newline, byte-identical to the line above.

## License

MIT — see [LICENSE](LICENSE).
