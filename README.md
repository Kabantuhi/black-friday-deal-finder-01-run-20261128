# black-friday-deal-finder-01-run-20261128

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Kabantuhi/black-friday-deal-finder-01-run-20261128/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Kabantuhi/black-friday-deal-finder-01-run-20261128/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

PriceProof — a Black Friday & Cyber Monday deal finder with 52 real deals across 13 stores and 12 categories. Every price was checked on 28 Nov 2026 at a deals source that names its store, and every deal carries an honest verdict: NEW LOW (a source says all-time low), STRONG (30%+ off or $200+ off), or ROUTINE (a real cut, smaller than that). Search and filter by category, store, discount and verdict; sort by best verdict, biggest discount, biggest saving or price; and compare the same product's price across every store that sells it.

## Run it

```sh
node serve.ts
# open http://localhost:8080/
```

The site is static files under `app/` — no build step, no network requests. `main.ts` (Node 22) copies `app/` and `screenshots/` to the output directory and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
