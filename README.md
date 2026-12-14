# Chart Dojo Pro

A structured course on the **ICT 2022 Mentorship** playlist (41 episodes): one stripped-down model, every lesson linked to the timestamp in the source video, and deliberate practice on freshly generated charts.

- **The course, episode by episode: 6 units, 40 lessons, one per episode** (28 and 29 share one), following the 2022 mentorship study notes in the episodes' order.
- **A Topics library: 12 topics, 69 lessons** covering the same material by concept, for revising one idea across the whole playlist. 361 quiz questions across both. Each lesson runs goals and sources → explanation cards with worked chart examples → rules and common mistakes → a quiz with shuffled options → chart drills.
- **Sources everywhere.** Each lesson, quiz explanation and glossary term links to the episode at that minute on YouTube. Videos are never embedded or transcribed.
- **Every lesson is open.** Take them in any order; each unit and topic ends with an optional test (score 80% to pass).
- **Spaced repetition.** Every quiz item and drill goes into a Leitner queue (1, 2, 4, 8, 16 days). The daily review pulls due cards first, then weak spots.
- **Drills on generated charts:** market structure shift, order block series, FVG edges, OTE (62–79%), session windows on a New York time axis, and the full model with the premium/discount filter.
- **Practice:** setup simulator (long / short / no trade, scored in R), Speed spot, Survival.
- **Reference:** a cheat sheet built from the topic lessons' rules, a 66-term glossary, and an episode guide.
- XP, streaks and badges stay, toned down. Progress lives on each device; move it with a copy-paste code (Profile → Move your progress). Progress from the original Chart Dojo is migrated automatically.

Unofficial study tool, not affiliated with ICT. Lesson text is paraphrased. Charts are simulated. Educational only, not financial advice; practise on paper or demo.


**Market replay** (Practice tab) replays real BTC, ETH, SOL, BNB and XRP candles from Binance's public market-data API (`data-api.binance.vision`, no key). The browser loads them directly; nothing is stored in this repo. `js/replay.js` holds the feed (1-minute bars build every timeframe, no lookahead), the broker and the missions; `js/rchart.js` is the canvas chart.

**News days** (Practice tab, `#/news`) open the replay on the real day of a US release: CPI, PPI and non-farm payrolls at 08:30 New York, the FOMC statement at 14:00 (press conference 14:30). The release is marked on the chart, play pauses when it comes out, and each kind has a checklist built from the course's news rules (Episodes 10, 15, 23, 37 and 40). The dates are in `content/news.json`. To add newer releases, run:

```
python scripts/build_news.py              # CPI/PPI/NFP dates from ALFRED (St. Louis Fed), FOMC from federalreserve.gov
```

The CPI, PPI and NFP dates are the vintage dates of each report's not-seasonally-adjusted series (CPIAUCNS, PPIACO, PAYNSA), checked against ALFRED's release-date lists. Revision-only days are left out. A month with two main releases for one report is dropped rather than guessed; the script lists the months it drops. Unscheduled FOMC meetings and notation votes are left out.

## Content

The course lives in `content/course/e1–e6.json` (the main course, one lesson per episode) and `content/units/u00–u11.json` (the Topics library). These are the source of truth. After editing them:

```
PYTHONUTF8=1 python scripts/build.py      # rebuilds content/curriculum.json + the episode → lesson map
PYTHONUTF8=1 python scripts/validate.py   # schema, ids, answers, source refs
```

`BUILD_SPEC.md` holds the build plan and `DRILLS.md` the drill specs. `COURSE.md` is the whole course in one file for review.

## Fonts

Text uses DM Sans, accents use Instrument Serif and labels use Geist Mono, all bundled in `fonts/` so the app works offline. All three are licensed under the SIL Open Font License 1.1.

## Run locally

```
python tools/serve.py        # → http://localhost:8090
```

## Tests

```
pip install playwright        # uses your installed Chrome
python tools/learn_test.py    # validates content, fuzzes every generator (200 seeds) + quiz item, plays the whole course
```

## Deploy

GitHub Pages from the `main` branch, root folder. When you ship a change, bump `VERSION` in `sw.js`.
