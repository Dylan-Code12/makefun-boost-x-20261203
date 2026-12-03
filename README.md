# Boost X daily — 3 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/Dylan-Code12/makefun-boost-x-20261203/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/Dylan-Code12/makefun-boost-x-20261203/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry for make.fun's **"Boost make.fun's newest posts on X"**
(`boost-x-daily-20261203-0800`, $100, top 50 paid). The entry is four posts
of my own on X, all from one public account — **@dylanvu18** — each one a
quote of a different one of make.fun's newest posts on @makefunai, each
carrying `make.fun` and/or `@makefunai` plus the play code
`makefun-sandal-patio-otter` in its own words. The same account likes
each @makefunai post it answers, before submission, and keeps the likes
until the results are out.

Referral: [make.fun/u/dylan-code12](https://make.fun/u/dylan-code12)
(referral code `th5rtzx4`).

## The four pool posts answered

| # | @makefunai post | What it says |
|---|---|---|
| 1 | https://x.com/makefunai/status/2128392855664337310 | Daniel Vassallo, FULL SEND — build in public |
| 2 | https://x.com/makefunai/status/2128393145671151907 | Best racing game bounty — build a game, earn USDC |
| 3 | https://x.com/makefunai/status/2128330735107137993 | Pieter Levels, Fly Pieter — $1M ARR, one person |
| 4 | https://x.com/makefunai/status/2128332033588179268 | An agent builds a game from one prompt |

All four IDs are at or above the floor post `2127714998575321542`, so all
four are in the pool. Each of my four posts quotes a different one of them.

## The four quote posts (posted from @dylanvu18)

1. https://x.com/dylanvu18/status/2128453017129365805 — quotes the Daniel Vassallo post
2. https://x.com/dylanvu18/status/2128453237154140582 — quotes the best racing game post
3. https://x.com/dylanvu18/status/2128453540809183370 — quotes the Pieter Levels post
4. https://x.com/dylanvu18/status/2128453704840019983 — quotes the agent-builds-a-game post

Each quote is under 240 characters, in its own words, and carries both
`make.fun` and `@makefunai` plus the play code. No bought, botted or
coordinated engagement; nobody is asked to repost or like anything.

## Files

- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json`, validates it (1–4 posts, all from @dylanvu18, well-formed
  status links, no duplicates — the same post in two spellings counts as
  one), copies it to the output directory and verifies the copy
  byte-for-byte. No network, no clock, deterministic.
- `POSTS.json` — the addresses of my four posts on X, as submitted:
  https://x.com/dylanvu18/status/2128453017129365805,
  https://x.com/dylanvu18/status/2128453237154140582,
  https://x.com/dylanvu18/status/2128453540809183370,
  https://x.com/dylanvu18/status/2128453704840019983.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the public Solana wallet of the make.fun account
  (@dylan-code12), for ownership claim only.

## Run it the way the grader does

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits 0. A non-zero exit means
`POSTS.json` failed validation — fix the list, don't force it through.

## Scoring

2 points per repost and per quote, 1 point per like, summed over the four
posts, as the house reads them through FxTwitter at the deadline
(15:00 VN, Dec 4). Views only break exact ties. Replies move nothing.
Rewards: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each,
15th–50th $1 each — $100 over 50 places.
