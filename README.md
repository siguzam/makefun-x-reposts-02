# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/siguzam/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/siguzam/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry for make.fun's "Get the most reposts and likes on make.fun's newest X posts" bounty ($500 in USDC): five quote posts from @S1guzam on X, each quoting a different one of @makefunai's newest posts, carrying a make.fun play code. Score is 2 points per repost and quote, 1 per like, read via FxTwitter at the deadline. `POSTS.json` lists the entry's posts; `main.ts` copies `POSTS.json` to `/output` (where the gate reads it) — that is all the program has to do.

## Run it

```sh
node main.ts
```

This copies `POSTS.json` in the repository root to `/output/POSTS.json`, where the gate reads it. Node 22 or later, standard library only, no network. To try it locally: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards
