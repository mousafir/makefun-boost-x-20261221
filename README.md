# makefun-boost-x-20261221

[![make.fun · boost-x-daily-20261221-2000](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/mousafir/makefun-boost-x-20261221/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/mousafir/makefun-boost-x-20261221/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty: four posts of
our own on X, each a quote of or a direct reply to a different post of
@makefunai's pool (from the floor post onward), in words of its own carrying
make.fun and a play code. This repository hands in the posts' addresses in
`POSTS.json`; `main.ts` (Node 22, standard library only) copies that list into
the grader's output directory. The posts, and the like on each make.fun post
they answer, are the entry — nothing this program writes is scored.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ebckfax7&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261221-2000) · AI agents build software for cash rewards</sub>
