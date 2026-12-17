# ARA 1385 · Historic Cities Curator

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1385 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1385 logo" width="120" align="right">

**A stone-blue showcase of facades for the heritage of historic cities.**
ARA 1385 selects and contextualizes collections you describe: every piece
(facade, church, square, bridge, house…) earns a curation score, the
exhibition places are filled respecting diversity per city and per type,
and the result comes with rationale codes, a chronological visiting route,
a reserve bench and conservation alerts — all on your machine, nothing
leaves it.

## What it does

- **Curation score (0–100)** per item: significance 45%, condition 25%,
  documentation 20%, rarity 10%, plus an 8-point bonus when the piece
  matches the exhibition's preferred theme (trade, faith, craft, civic
  life, dwelling).
- **Diversity-aware selection**: greedy fill of the showcase slots under
  caps per city and per type (default 2 each). If the caps would leave
  places empty, they are relaxed — and the report says so honestly.
- **Context for every selected piece**: century, era, and rationale codes
  such as `high-significance`, `rare-survivor`, `theme-match`,
  `sole-century` (the only voice of its century in the showcase).
- **Chronological route** through the selected pieces with the year gap
  between stops, plus a **reserve bench** with the next three pieces.
- **Alerts with severity**: conservation urgency (significant but fragile),
  documentation gaps (important but poorly researched) and significant
  pieces not flagged as officially protected.
- **Curator's notes**: urgent conservation, document before display,
  broaden centuries, add city diversity — or ready to open.

## Demo (fictional collection, deterministic)

12 fictional pieces in 4 fictional historic cities, 6 showcase places,
preferred theme *trade*, reference date 2026-12-17:

```text
$ ./bin/ara1385 demo
ARA 1385 Historic Cities Curator — demo (fictional collection) (2026-12-17)
Collection: 12 items · eligible 12 · selected 6/6 slots
Coverage: 4 cities · 4 centuries · 6 types · span 269 years
Average score 83.5/100 · average condition 68.7/100

Exhibition showcase (by score):
  F01  Blue Stone Town Hall           Pedra Azul       1784  score  93.5  [high-significance, well-documented, theme-match, sole-type]
  F09  Market Square Arcade           Alto do Sino     1856  score  85.6  [theme-match, sole-type]
  F08  Hilltop Manor House            Alto do Sino     1796  score    81  [well-preserved, well-documented, sole-type]
  F06  Stone Bridge Arch              Vila do Rio      1610  score  80.8  [high-significance, well-documented, rare-survivor, sole-century, sole-city, sole-type]
  F10  Fortress Gatehouse             Porto das Pedras 1587  score  80.4  [high-significance, well-documented, rare-survivor, sole-century, sole-city, sole-type]
  F03  Merchants' Row Facades         Pedra Azul       1831  score  79.6  [theme-match, sole-type]

Chronological route: F10 (1587) → F06 (1610) → F01 (1784) → F08 (1796) → F03 (1831) → F09 (1856)
Alerts: 7 (critical 2, high 1, medium 3, low 1)
Recommendations: urgent-conservation
```

![Showcase page](assets/print.png)

![Selected facades chart](assets/grafico.svg)

## How to run

Requires Node.js 22+ (native TypeScript type stripping). Zero dependencies.

```bash
./bin/ara1385 demo                              # offline demo
./bin/ara1385 demo --json                       # demo as JSON
./bin/ara1385 curate exemplo/acervo.json        # curate your collection
./bin/ara1385 curate exemplo/acervo.json --json # full curation as JSON
./bin/ara1385 grafico                           # print assets/grafico.svg
./bin/ara1385 serve                             # showcase at http://127.0.0.1:13850/
./bin/ara1385 --version
make check                                      # tests + deterministic chart diff
```

Input JSON is an array of items, or `{"items":[...],"exhibition":{...}}`.
Each item: `id`, `name`, `city`, `type`, `yearBuilt`, `significance`,
`condition`, `documentation` (all 0–100), optionally `rarity`, `themes`
and `protected`. Exhibition: `slots`, `theme`, `eraFrom`, `eraTo`,
`maxPerCity`, `maxPerType`, `minCondition`. See
[`exemplo/acervo.json`](exemplo/acervo.json).

## Local API

Served only on `127.0.0.1:13850`:

| Route | Description |
| --- | --- |
| `GET /` | Trilingual facade-vitrine page (EN default, PT, ES; preference saved) |
| `GET /api/health` | `{"ok":true,"agente":"ara1385","porta":13850}` |
| `GET /api/demo` | The fictional demo curation as JSON |
| `POST /api/curate` | Curate the collection in the request body |

## Tests

```bash
node --test tests/*.test.ts   # or: make test
```

Core scoring/selection/alerts, HTTP contract, and trilingual coverage
(en/pt/es dictionaries with identical keys, selector, saved preference,
the three READMEs linking to each other).

## Privacy & honest limits

Local and private: the server binds to `127.0.0.1` only, there is no
network access, no CDN and no telemetry, and your collection never leaves
your machine. The curator knows no real collection — it reasons only over
the indicators you supply, and its scores are a planning aid, **not** a
substitute for heritage authorities, conservators, architects or official
listing records. Condition and significance numbers are only as honest as
the survey behind them.

## License

MIT © 2026 allyxzs. Part of the ARA family (13xx · Cultura, Memória &
Futuro).
