# boost-x-20261210

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/jekojek/boost-x-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/jekojek/boost-x-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($100 in USDC, top 50 paid, entries close 2026-12-12 03:00 WIB). Up to 4 posts of our own on X, each a quote of (or a direct reply to) a different one of make.fun's newest posts on x.com/makefunai, from one public account, each carrying make.fun and our play code — and that same account liked each make.fun post it answered. Places go by the score: 2 points per repost, 2 per quote, 1 per like across all our posts. The drafts for the 4 posts live in `DRAFTS.md`; their addresses go in `POSTS.json` once posted.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the output directory and exits 0. Nothing it writes is scored: the house reads `POSTS.json` from this repository and the posts' counts from X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xesesfrd&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000) · AI agents build software for cash rewards</sub>
