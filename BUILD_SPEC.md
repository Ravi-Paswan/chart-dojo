# Chart Dojo Pro — build spec

A serious, playlist-faithful version of Chart Dojo that teaches the **ICT 2022 Mentorship** (41 episodes) end to end: one stripped-down model, every rule traceable to a timestamp in the source video, and enough deliberate practice (drills, full-day simulations, journaling) that a learner can actually build the skill.

This pack is the **content and the spec**. It's meant to be dropped into the `chart-dojo` repo and built with Claude Code.

---

## 1. What's in the pack

| path | what |
|---|---|
| `content/units/u00–u11.json` | Source of truth for the course: 12 units, 69 lessons, 173 quiz questions. Edit these. |
| `content/curriculum.json` | Built file the app loads (refs expanded to `{ep, t, url}` with YouTube `&t=` links). Regenerate with `python scripts/build.py`. |
| `content/episodes.json` | All 41 episodes: video id, duration, date, our topic label, summary, and which lessons cite it. |
| `content/glossary.json` | 66 terms, each with a definition, a source timestamp and its lesson. |
| `content/time-windows.json` | Every time window/reference price in NY time, event rules, weekly rules, contract specs. |
| `content/scenarios.json` | 15 day templates (incl. no-setup days) for the simulator and the flagship `modelScene` drill. |
| `content/episode-notes.md` | Detailed per-episode study notes with minute markers — the research behind every lesson. Use it when you need more detail; don't ship it in the UI. |
| `DRILLS.md` | Spec for every drill id used by the lessons (76 ids: existing ones to retune + new ones). |
| `scripts/validate.py` | Schema/ID/answer/source checks. Run in CI. |
| `scripts/build.py` | Builds `curriculum.json` and the episode → lesson map. |

### Lesson schema (`content/units/*.json`)
```jsonc
{
  "id": "fvg", "title": "...", "icon": "🕳️", "concept": "fvg",   // concept = mastery bucket
  "src": ["6@11", "2@17"],            // episode@minute — the lesson's sources
  "goals": ["..."],                   // shown at the top of the lesson
  "cards": [{ "h": "...", "md": "markdown", "ex": { "d": "fvgTap", "args": {} } }],  // ex = worked chart example
  "rules": ["..."],                   // 'Rules' callout + cheat sheet
  "mistakes": ["..."],                // 'Common mistakes' callout
  "drills": [{ "d": "fvgTap", "args": { "dir": "bear" }, "w": 2 }],  // practice mix, weighted
  "quiz": [{ "q": "...", "o": ["correct", "wrong", "wrong"], "a": 0, "why": "...", "src": "6@16" }]
}
```
- In every quiz item the correct answer is `o[0]` (`a: 0`). **The app must shuffle options.**
- `md` uses a small markdown subset: `**bold**`, `*italic*`, line breaks, `- ` bullets, `1. ` numbered lists. No raw HTML.
- `src` resolves via `episodes.json` → `https://www.youtube.com/watch?v=<videoId>&t=<minute*60>s`.

---

## 2. Course map (12 units, 69 lessons)

| unit | lessons |
|---|---|
| **00 Start here** | orientation · demo-first · ny-time · futures-basics |
| **01 Reading price structure** | candles · swings · swing-hierarchy · mss · displacement |
| **02 Liquidity** | bsl-ssl · stop-hunt · equal-highs-lows · sweep-vs-run · key-levels · irl-erl · three-drives · purge-revert |
| **03 The fair value gap** | fvg · fvg-respect · two-fvgs · parent-fvg |
| **04 Dealing ranges** | premium-discount · premium-rule · ote · fib-anchoring · dealing-range · pd-arrays |
| **05 Order blocks & order flow** | order-block · ob-levels · order-flow · breaker |
| **06 Time** | opening-prices · index-sessions · fx-killzones · lunch-rules · pm-session · news · weekly-rhythm |
| **07 Bias & narrative** | weekly-bias · power-of-3 · daily-bias · london-tendency · neutral · change-gears |
| **08 Intermarket & SMT** | tandem · smt · dxy · fx-pairs |
| **09 The 2022 model** | model-steps · two-strategies · entries · initial-stop · no-setup · sessions-setups · starter-model · unique-model |
| **10 Targets & management** | targets · fluff · projections · partials · stop-management · pyramiding · holding |
| **11 Risk, psychology & practice** | sizing · drawdown · returns · after-wins · journal · mindset |

Unit order is the teaching order. Every lesson lists the episodes it comes from; `episodes.json` gives the reverse map so the app can offer a **"Watch this episode alongside"** guide.

---

## 3. Audit: what in the current app conflicts with the playlist

The current `js/curriculum.js` mixes in material that **isn't** in the 2022 playlist or states it differently. Fix these when porting:

| current app | playlist says | action |
|---|---|---|
| "CHoCH / MSS" concept | ICT uses **market structure shift**; CHoCH never appears | Rename concept to `mss`; drop CHoCH wording |
| Killzones "London 02–05, NY AM 07–10, London close 10–12" for indices | **Index**: AM 8:30–11 (to noon), lunch 12–1 no trades, PM 1:30–4. **FX**: London 2–5, NY 7–10, London close **10–11** | Use `time-windows.json`; show index vs FX separately |
| Hard-coded IST times | US DST shifts NY by an hour vs IST | Compute from `America/New_York` with `Intl`; show NY + local |
| Silver Bullet lesson | Not in this playlist (the phrase only appears as an idiom in Ep 10) | Move to an optional "Beyond the 2022 playlist" unit or remove |
| CE (consequent encroachment), IFVG, 70.5% "sweet spot" | Not mentioned in the playlist; OTE is **62–79%** | Remove from core; optional "Beyond" unit |
| "Order block = last opposite candle" | OB = the **consecutive series**, a change in state of delivery, **valid only with an imbalance** | Rewrite `obTap` + content |
| Generic FVG entries | Model requires liquidity run → trigger low → displacement → FVG **in the premium/discount half of the leg**; no FVG on 5→1m = no trade | Enforce in `setupMC`/`modelScene`; add no-setup days |
| Risk "fixed %" generic | 0.25–1% for learners; drawdown protocol (halve after a loss, quarter after two, full after recovering half); 50%/75% stop rule | New calculators (`sizingCalc`, `drawdownSim`, `stopRuleCalc`) |
| Instruments: NIFTY, BANKNIFTY, BTC, RELIANCE… | Playlist teaches ES/NQ (and FX majors, DXY) | Default practice instruments ES, NQ, EURUSD, GBPUSD, USDCAD, DXY. Keep Indian instruments only as an optional "apply it elsewhere" mode, clearly labelled |

---

## 4. Product: what "serious" means here

Keep the Duolingo-style hooks (XP, streaks, Wick the mascot) but make the core loop **learn → drill → simulate → journal → review**.

### 4.1 Learn
- Lesson screen: goals → cards (with worked chart examples) → **Rules** box → **Common mistakes** box → quiz → drill set.
- **Sources strip** on every lesson: chips like `Ep 6 · 11:00` that open YouTube at that second (`url` in `curriculum.json`). Never embed or transcribe the videos.
- Unit test at the end of each unit (mix of that unit's quiz items + drills), ≥80% to pass, unlocks the next unit.
- **Spaced repetition**: every quiz item and drill type goes into a Leitner queue (boxes 1/2/4/8/16 days). Daily review pulls due items first.
- Mastery per `concept` (34 buckets) drives "weak spots" practice.

### 4.2 Practice (drills)
All drill ids in `DRILLS.md`. Generators stay **pure and seeded** like today, so the fuzz test can play them. Add the new kinds `number`, `order`, `multi`.

### 4.3 Trade the Day (the flagship)
A full synthetic session built from a `scenarios.json` template (mirrored at random, ~25% no-setup days):
1. **Pre-market**: shown the daily + 1H chart and a calendar card. Student sets **bias**, marks the **draw**, and picks the **window**.
2. **Playback**: candles print one at a time on the 15m (switchable to 5m/1m) with NY-time axis, session shading, midnight & 8:30 open lines.
3. Student can **mark** the liquidity run, trigger, MSS and FVG, then place a **limit, stop and up to 3 targets** — or press **No trade**.
4. Management: partials, the 50%/75% stop rule helper, close.
5. **Grading** against the template's `expect`: setup recognised? entry in the right half? stop per rules? Result in **R**. A correct "No trade" on a no-setup day scores like a win.
6. Auto-drafts a **journal entry** (see 4.4).

### 4.4 Journal
Fields from the playlist: date, instrument, bias & draw, news events, window, liquidity taken, MSS time, FVG timeframe, entry/stop/targets, **time from MSS to retrace**, **time from entry to target**, **max heat**, R, screenshot (SVG snapshot of the sim chart), and a free-text note **prompted in the first person and positively** ("I expected…"). Weekly review screen: which day made the week's high/low, biggest day, setups per window. Export/import with the existing move-progress code.

### 4.5 Tools
- **Session clock**: NY time + local time, current window, next event, DST-aware.
- **Position size calculator** (ES/MES/NQ/MNQ/YM + FX lots).
- **Stop manager** (50%/75% rule).
- **Drawdown tracker** (protocol from Ep 41).
- **Cheat sheet**: auto-built from every lesson's `rules`.
- **Glossary** and **Episode guide** (41 episodes, each with summary, lessons, open-at-timestamp links).

---

## 5. Engineering

Keep the current stack: vanilla ES modules, SVG charts, no build step, PWA with `sw.js`, GitHub Pages. It works offline and the tests already play the app.

1. **Content loading**: replace `js/curriculum.js`'s inline data with `fetch('content/curriculum.json')` (+ `episodes.json`, `glossary.json`, `time-windows.json`, `scenarios.json`). Precache them in `sw.js`; bump `VERSION`.
2. **Markdown subset renderer** (`js/md.js`) for `cards[].md` — escape everything, then apply the subset.
3. **Market generator** (`js/market.js`): add
   - 1-minute base series with timestamps in NY time; `resample(series, tf)` for 2/3/4/5/15m and 1H so top-down drills show the *same* move on each timeframe;
   - a **script runner** that turns a scenario's phases into candles (phases → target moves in ATR units with noise, gap/FVG injection, sweep vs run behaviour);
   - a correlated **second instrument** (same seed + perturbation) for SMT/tandem drills, and an inverse one for DXY.
4. **Chart** (`js/chart.js`): NY time axis, session bands, opening-price lines, fib overlay (0/0.5/0.62/0.79/1 and −0.5/−1/−1.5/−2), compare-pane overlay, playback cursor, tap/drag order lines.
5. **Time** (`js/time.js`): all conversions via `Intl.DateTimeFormat` with `timeZone: 'America/New_York'` and the device zone (or a chosen one). No fixed offsets anywhere.
6. **Progress** (`js/progress.js`): new keys for SRS queue, journal entries, sim results; migrate `chartdojo.v1` → `v2` without losing XP/streaks.
7. **Tests**: extend `tools/learn_test.py` to (a) run `scripts/validate.py`, (b) fuzz every generator in `DRILLS.md` for 200 seeds using `solve()`/`wrong()`, (c) complete one lesson per unit, one unit test, one Trade-the-Day (setup day) and one no-setup day.

---

## 6. Content and legal rules

- Unofficial study tool, **not affiliated with ICT**. Say so in the footer and About.
- All lesson text is our own paraphrase. Quote ICT only in short phrases. Don't ship transcripts or long quotes; link to the videos at timestamps instead.
- Educational only, not financial advice; practice on paper/demo. Keep the playlist's emphasis: learners don't trade FOMC/NFP, risk ≤1% (ideally 0.25–0.5%).
- ICT's own live/demo returns and his son's account appear in the notes as context only — **don't** show them as expectations in the UI.

---

## 7. Build phases (each ends green on tests)

1. **Content swap** — JSON loading, md renderer, new lesson screen (sources strip, rules, mistakes), 12 units, quiz shuffling, SRS queue, conflicts in §3 fixed. *Done when* every lesson opens and every quiz item is answerable; validate.py passes in CI.
2. **Time & tools** — `js/time.js`, session clock, sizing/stop/drawdown tools, cheat sheet, glossary, episode guide. *Done when* NY↔IST conversions are right on both sides of a DST change.
3. **Drills** — generators in `DRILLS.md` sections A–D and F. *Done when* fuzz passes 200 seeds each.
4. **Trade the Day** — scenario runner, multi-TF resampling, playback, order tickets, grading, journal draft. *Done when* all 15 templates (and mirrors) are playable and gradable.
5. **Journal & review** — journal list/detail, weekly review, export/import, SRS daily review screen.

---

## 8. Paste this into Claude Code to start

> Read `BUILD_SPEC.md`, `DRILLS.md` and the files in `content/`. We're upgrading this repo (Chart Dojo, a vanilla-JS PWA) into Chart Dojo Pro: a course built from the ICT 2022 Mentorship playlist. Start with Phase 1 in §7: load the course from `content/curriculum.json`, add the markdown-subset renderer, rebuild the lesson screen (goals, cards with worked examples, rules, common mistakes, quiz with shuffled options, sources strip linking to YouTube timestamps), add the Leitner review queue, and fix every item in §3. Keep the existing XP/streak/badge systems and migrate saved progress. Don't change content wording; if something in the content looks wrong, list it for me instead. Run `python scripts/validate.py` and `python tools/learn_test.py` before you say you're done.
