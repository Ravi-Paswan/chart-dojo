# Drill generators — spec

Every lesson references drills by id (`"drills": [{"d": "fvgTap", "args": {...}, "w": 2}]`, and `cards[].ex` for worked examples). This file defines every id. Keep the existing contract from `js/drills.js`: **a generator is pure `(seed, args) → question`** with `kind`, `prompt`, `check(sel)`, `reveal`, `why`, `solve()`, `wrong()`, so the existing fuzz test (`tools/learn_test.py`) can play every drill.

Kinds used: `choice` (MC on a chart or plain), `zone` (tap one of A–D shaded zones), `candle` (tap a candle), `point` (tap a price at a candle), plus three new ones:

- `number` — numeric answer with tolerance (`check: |x − answer| ≤ tol`). Used by calculators.
- `order` — drag items into the right sequence (`check: arrays equal`).
- `multi` — choose all that apply (`check: sets equal`).

**Every chart drill must state the time on the x-axis in NY time** when time matters (session drills, opening prices), and show the instrument + timeframe like today.

**Already in the app (keep, retune):** `candleAnatomy`, `swingTap`, `dispZones`, `liqZones`, `eqTap`, `sweepTap`, `fvgTap`, `obTap`, `pdMC`, `oteTap`, `amdMC`, `setupMC`, `bosTap` (fold into `mssTap`), `chochTap` (rename to `mssTap`), `structMC`, `trendMC`, `kzMC` (rewrite as `killzoneMC`/`sessionMC` with the times in `content/time-windows.json`), `ceTap` (retire — CE isn't in this playlist; see BUILD_SPEC §Conflicts), `riskMC` (superseded by `sizingCalc`).

Retuning notes for existing generators:
- `fvgTap`: highlight candles 1–3 in the reveal and label "c1 low / c3 high" (bearish) or "c1 high / c3 low" (bullish). Wrong-answer distractors: a gap drawn from candle 2's body; a gap with overlapping wicks.
- `obTap`: the correct zone is the **whole consecutive series** of opposite-close candles before displacement; include a distractor that is "just the last candle".
- `oteTap`: zone 62–79% only (no 70.5 line).
- `setupMC`: must enforce the premium/discount rule (see `premiumFilterMC`).

---

## A. Structure & liquidity (chart)

| id | kind | scene recipe | question / answer | why template |
|---|---|---|---|---|
| `bodyRespect` | choice | Build a gap; next 3–6 candles retrace into it. Variant A: bodies stay inside, wicks pierce far edge. Variant B: bodies close beyond far edge. | "Is the gap being respected?" A→Yes, B→No | "Judge by bodies; wicks may poke through." |
| `hierarchyTap` | candle | Generate 7–9 swings; compute STH (3-bar), ITH (STH with lower STHs both sides), LTH (ITH with lower ITHs both sides). | Ask for one class at random ("tap the intermediate-term high"). | Show 1/2/3 halo rings on all swings in the reveal. |
| `hierarchyMC` | choice | Scene with a bearish FVG that later gets rebalanced; the rebalance high is lower than neighbouring STHs. | "What does the rebalance high tell you?" → "Extreme weakness — expect failure lower" | Ep 12. |
| `mssTap` | candle | Run below old low (sell stops) → break of the STH that formed before the low. Mirror half the time. | Tap the candle that completes the MSS. Reject candles that break the high **before** liquidity was taken. | "Only significant because liquidity was taken first." |
| `mssValidMC` | choice | Three variants: (1) liquidity + energetic close beyond ✓; (2) no liquidity taken ✗; (3) wick-only break ✗. | "Valid MSS?" | Ep 3/6 rules. |
| `drawMC` | choice | Chart with BSL above (equal highs), SSL below, one FVG above and one below; add a context line ("bias bearish, buy stops already taken"). | "Most likely draw?" | "Price draws to liquidity or an imbalance." |
| `orderOfLiquidityMC` | choice | Two mini-charts of a bearish day: A runs buy-side first then sells; B takes the low first then rallies. | "Which fits a bearish day?" → A | Ep 25. |
| `sweepOrRun` | choice | Price pierces a level then either returns inside range (sweep) or continues ≥2 ATR (run). | "Sweep or run?" | Ep 23 vocabulary. |
| `levelMapTap` | zone | Intraday chart with NY-time axis; shade A–D: previous-day high, London high (2–5), Asia high, random mid-range zone. | "Tap the London session high." (random target) | Ep 3/18 level map. |
| `irlErlTap` | zone | Range high/low with an FVG in the middle and stops beyond the low. | "Tap internal (or external) range liquidity." | Ep 3/6. |
| `threeDrivesTap` | candle | Three ascending swing highs approaching an old high that is not taken. | "Tap the third drive." | Ep 5. |
| `purgeRevertMC` | choice | 3 daily candles + a 4th that purges a short-term low in discount. | "Purge-and-revert target?" → "High of last 3 days" | Ep 19. |

## B. Imbalance & dealing range (chart)

| id | kind | scene recipe | question / answer |
|---|---|---|---|
| `fvgEdgesMC` | choice | Draw a bearish or bullish FVG, number the candles. | "Top of this bearish FVG is…" → c1 low (or other edge). |
| `fvgFillMC` | choice | Price trades into (not through) a gap then continues. | "Did the gap need to fill completely?" → No. |
| `twoFvgMC` | choice | Displacement leg with a main FVG and a smaller FVG just beyond it. Options: entry/stop placements. | Correct: entry at near gap, stop beyond the far gap. |
| `topDownMC` | choice | Render the same leg on 5m/4m/3m/2m/1m (synthesise by resampling 1m data). The first TF that shows an FVG is randomised; sometimes none. | "Which timeframe do you use?" / "Trade?" (none → No trade). |
| `premiumFilterMC` | choice | Bearish displacement leg with fib 0/50/100 drawn; 1–2 FVGs placed above or below 50%. | "Which FVG qualifies for a short?" (none if all below 50%). Mirror for longs. |
| `anchorMC` | choice | Swing with long wicks; context "normal day" or "FOMC afternoon". | "Anchor on bodies or wicks?" |
| `rangePickMC` | zone | Several swings; zones A–D are candidate ranges. | "Which is the current dealing range?" → most recent swing that started the move. |
| `pdArrayMC` | choice | Context + chart; options list arrays. | e.g., "Bullish narrative, price retraces to a broken old high. That level is…" → discount array. |
| `meanThresholdTap` | point | Highlight an OB candle/series. | Tap its 50%. Tolerance ±5% of OB range. |
| `obValidMC` | choice | Three candidate OBs: with imbalance after it ✓; no imbalance ✗; a single random down candle mid-trend ✗. | "Which is a valid order block?" |
| `orderFlowMC` | choice | Bullish swing with down-close candles; retrace either holds above one, dips below one with a nearby short-term low, or dips below with no low. | "Still healthy?" (yes / yes-stop-raid / warning). |
| `breakerTap` | zone | Low, high, higher high (BSL run), break below low; zones include the breaker candle. | Tap the breaker; reveal "requires narrative". |

## C. Time (chart + clock)

| id | kind | recipe | question |
|---|---|---|---|
| `tzConvert` | number/choice | Random date (both sides of US DST) and NY time from `time-windows.json`. Compute local with IANA zones (default Asia/Kolkata, use device zone if available). | "NY 08:30 on 15 Jan → IST?" (19:00) |
| `sessionMC` | choice | NY-time intraday chart with a highlighted candle. | "Which session is this candle in? Is a new trade allowed?" (lunch → no) |
| `sessionClock` | order | Shuffle the day's windows. | Put in order: London 2–5 → 8:30 open → 9:30 → lunch → 1:30 → 3–4 PM. |
| `killzoneMC` | choice | Ask FX vs index windows; London close; order expiry. | e.g., "FX NY killzone?" → 7–10 AM. |
| `openingPriceMC` | choice | Draw midnight and 8:30 opens; price above/below each; bias given. | "Which open matters now?" / "Where do you want to sell?" |
| `lunchMC` | choice | Bullish morning then consolidation (or retracement) into lunch. | "What do you expect after lunch?" |
| `consolidationDayMC` | choice | Day range built by 11:00, flat until 15:00. | "What often happens 15:00–16:00?" → run one side, return toward mid-range. |
| `newsDayMC` | choice | Calendar card (event, impact colour, time) + bias. | "Trade it as a learner?" / "Which window?" |
| `sundayGapMC` | choice | Week chart with Friday close / Sunday open gap drawn; price above or below. | "Gap acts as…" |
| `weekPlanMC` | choice | Calendar with NFP Friday; you already won Tuesday. | "Trade Thursday?" → No (done by Wednesday). |
| `londonMC` | choice | Bullish day where London made a low; NY retrace into OB/FVG. | "Where is the low of day most likely already in?" |

## D. Bias & narrative

| id | kind | recipe |
|---|---|---|
| `weeklyDrawMC` | choice | Weekly chart with old high, old low, FVG above/below; context lines (seasonal, rates). Ask likely expansion side. |
| `amdMC` | choice | (existing) add bullish/bearish daily candle with open marked; ask where the Judas swing is. |
| `openingRangeMC` | number | Open, Judas extreme given → projection level. |
| `dailyBiasMC` | choice | Daily sequence; ask bias for next day and when to drop it. |
| `standAsideMC` | multi | Conditions list (equilibrium chop, target just hit, big overnight run, FOMC as learner, clear draw + news) → select all "stand aside". |
| `changeGearsMC` | choice | Morning expectation fails; MSS opposite + FVG holds. Ask new narrative. |
| `tandemMC` / `smtMC` | choice | Two synchronized charts (ES & NQ, same seed with perturbation). Construct a divergence at a low/high with a stated bias; include a no-bias variant whose answer is "means nothing alone". |
| `riskOnMC` | choice | DXY chart + ES chart; dollar up/down. |
| `pairPickMC` | choice | EURUSD vs GBPUSD lows in risk-on; pick the stronger. |

## E. The model (full scenes)

| id | kind | recipe |
|---|---|---|
| `checklistOrder` | order | Items: bias → draw → window → liquidity run → trigger (nearest short-term low) → displacement/MSS → FVG in leg → premium/discount check → entry → stop → target. |
| `modelScene` | multi-step | **The flagship drill.** Generate a full session (see `content/scenarios.json` templates). Steps: (1) tap the liquidity run; (2) tap the trigger low; (3) tap the MSS candle; (4) tap the FVG (zone); (5) choose entry/stop/target from options; (6) playback to show the outcome in R. Any template may be a *no-setup* day — the correct answer is "No trade". |
| `twoStrategiesMC` | choice | Scene starts with either an equal-highs run or a tap into an old FVG; ask which entry strategy. |
| `entryMenuMC` | choice | Show OTE, turtle soup, FVG-in-discount, buy-stop entries on one bullish scene; ask names / which is "not preferred". |
| `stopPlaceMC` | zone | Zones: inside FVG, above c1, above swing high, above second FVG. Correct depends on args (`style: min|conservative`, two-gap present). |
| `validSetupMC` | choice | Variants missing one element (no FVG / no displacement / FVG in discount / no liquidity) or complete. |
| `sessionPlanMC` | choice | Morning outcome given (win/loss/miss) → what's allowed in the afternoon. |
| `starterMathMC` | number | Contracts × points × $/pt. |

## F. Management & risk (calculators)

| id | kind | recipe / formula |
|---|---|---|
| `contractMath` | number | Points × $/pt × contracts for ES/MES/NQ/MNQ/YM (specs in `time-windows.json`). |
| `targetLadderMC` | order | Order targets from nearest to furthest: FVG near edge, short-term low, 50%, relative equal lows, daily FVG. |
| `fluffMC` | choice | FX target level; choose a take-profit 3–5 pips early. |
| `projectionMC` | number | Anchor (bodies) + SD multiplier → level. `level = low − k × (high − low)` for downside. |
| `partialsMC` | choice | When to take the partial; what to do with the stop after. |
| `stopRuleCalc` | number | Entry, stop, target, current price → new stop: at ≥50% of entry→target move stop by 25% of the original stop distance; at ≥75% → entry. |
| `pyramidMC` | choice | Pick the stable sequence (largest first). |
| `sizingCalc` | number | `contracts = floor(equity × risk% ÷ stopPts ÷ $perPt)`; if minis = 0, answer in micros. Randomise equity 2k–100k, risk 0.25/0.5/1%, stop 3–20 pts, instrument. |
| `drawdownSim` | multi-step | Sequence of W/L outcomes; user sets the next risk % each step (1 → 0.5 → 0.25; back to 1 after recovering 50% of the loss). Show equity curve vs "doubling-up" curve. |
| `compoundCalc` | number | (1 + r)^n − 1. |
| `disciplineMC` | choice | After-win scenarios. |
| `journalTemplate` | form | Not graded: fills a journal entry (see BUILD_SPEC §Journal); awards XP for completion. |

---

### Determinism & tests
- All generators take a seed; the same seed always yields the same scene.
- `solve()` must return a correct selection and `wrong()` an incorrect one for **every** generator, including `number`, `order`, `multi`.
- Extend `tools/learn_test.py` to fuzz 200 seeds per generator and to walk every lesson in every unit.
