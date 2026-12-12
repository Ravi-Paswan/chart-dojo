# ICT 2022 Mentorship — episode study notes (paraphrased from the videos; for building the course, not for redistribution as a transcript)
Format: key teaching points; [mm] = minute in video (link: youtube.com/watch?v=ID&t=SECONDS)

## Ep1 Intro (kt6V4ai60fI) 30:48
- Stripped-down model; index futures (ES/NQ) focus, applies to FX. Yearner→Learner→Earner. Demo/paper first ("demo baller").
- Consistency over perfection; ~1 good setup per week is enough. Use TradingView; micros for small accounts; US: futures not CFDs.
- Simplify charts: mark buy-side & sell-side liquidity. Do homework, backtest, journal. Ownership of outcomes. Don't be codependent on instructor.

## Ep2 Elements to a Trade Setup (tmeCWULSTHc) 49:36
- [04] Handle = 4 ticks. ES: $12.50/tick, $50/handle. NQ $20/handle (5/tick). YM Dow. Micros = 1/10 size. Full NQ margin ~17k, ES ~12.5k.
- [12-16] WEEKLY BIAS: before week (weekend) ask: will next weekly candle go higher or lower? Not predicting close, just which side expands. Factors: seasonal tendencies, interest rates/Fed, earnings season, underlying tone of daily chart. Only need one day/one setup in that direction.
- [14] "Draw on liquidity": price like paper clip to magnet. Draws to one of TWO things: liquidity (buy stops above old highs, sell stops below old lows) or imbalance.
- [16] Daily chart = where majority of analysis/liquidity/draw is found. Short-term lows have sell stops beneath.
- [17-18] IMBALANCE defined: single candle moves up, prior candle high and next candle low don't overlap → only one side delivered → inefficient.
- [19-22] Hourly: frame week from Monday midnight NY. Consolidation → short-term high/low. Market first takes sell stops below (induces shorts / "sucker play", engineers liquidity), then runs buy stops above → buy stops become market orders = counterparty for smart money selling at a high price.
- RULE [22]: before any significant move lower, anticipate stop hunt above a short-term high (buy stops). Before significant rally, a short-term low taken (sell stops).
- [23] Draw levels as short line segments; naked chart once experienced; while learning, draw liquidity levels to keep bearings.
- [24] Relative equal highs = retail "resistance" = pool of buy stops (and trailing stops of shorts) → targeted.
- [26-29] Drop to LTF: 1, 2, 3 min best for indices imbalances (HFT algos operate ≤3m). Market structure break: short-term low broken after the run on buy stops.
- [29-30] FAIR VALUE GAP named: in the down move, candle 1 low and candle 3 high don't overlap; sell when price trades back up into it. Introduced by ICT 2016.
- [31-34] Entry: sell as price trades up into FVG (limit), or sell stop. Stop above the candle high / above swing high (relative to risk). Can still enter near FVG; once a low is taken out, you're chasing. Learn to sell short while price is rising into FVG (not wait for "confirmation").
- [35-37] "Liquidity matrix"/dealing range: fib from day's low to high; above 50% = PREMIUM (expensive), below = DISCOUNT. When shorting from premium, algorithm reprices to discount.
- [37-39] Target: sell stops below lows in discount + buy-side imbalance (BISI) that needs efficient delivery: price trades down and closes it → "efficiently delivered". Exited at top of imbalance.
- [41-43] NY 8:30–11:00 AM sweet spot window. Over 100 handles on example.
- [45-46] Sequence: run on liquidity (opposite to weekly bias) → break of short-term swing low (swing low = candle with higher lows on both sides) → gap (FVG) → short into it; alt: sell stop, stop at high of candle.
- [48] Target: closest/easiest target ("low hanging fruit"), don't aim for lowest low.
- HOMEWORK [47-49]: go through e-mini charts; find MS breaks after a liquidity run opposite weekly expectation, then FVG; find 50% of range; nearest opposing liquidity target; log & backtest handles offered in hindsight. Intraday = anything < daily.

## Ep3 Internal Range Liquidity & Market Structure Shift (nQfHZ2DEJ8c) 52:27
- [01] 15m NQ: mark old low (sell stops below) and relative equal highs (buy stops above). Prefer equal highs if higher than old high.
- [02-03] MSS vs MSB: "market structure SHIFT" = intraday shift → intraday draw; "break" implies more multi-day context.
- [05-10] MSS definition (algorithmic): after price runs into sell stops below an old low (retail "support"), the SHORT-TERM HIGH formed right before that low (swing high = 3 candles, middle highest) is traded through. Significant ONLY because liquidity was taken first. Does NOT need to close above [13]. Anticipate, don't force.
- [13-14] Then watch next candle: does displacement create an FVG? FVG = earliest entry.
- [14-16] ORDER BLOCK (ICT claims invention): series of consecutive down-close candles inside the sell-stop pool = one bullish OB; use OPENING price of that series, extended in time. Entry: limit at OB open inside FVG (+ spread).
- [17-19] Bearish mirror: buy stops taken, swing low broken → MSS bearish, short into FVG; targets: sell stops below lows, imbalances; take partials at lows; 50% of range; low-hanging fruit = first objective inside gap.
- [21-22] Price rising = algorithm offering higher, not buying pressure. Slippage +/-.
- [23-26] ORDER BLOCK = "change in the state of delivery": up-close candle series begins at an opening price; when price trades below that opening, delivery flips from offering buy-side to sell-side (and vice versa). High-probability OB = has FVG + took liquidity + MSS. Not every down-close candle is an OB.
- [27-28] Equilibrium = 50%; from premium to discount.
- [28-30] Equal lows below price = engineered liquidity ("retail resistance/support").
- [32-33] KEY TIMES (NY local): London 2:00–5:00 AM; NY 7:00–10:00 AM; Asia 7:00–9:00 PM. Mark session highs/lows + any intraday high/low before 9:30 equities open. Trading hours 8:30–11:00, extendable to noon. Avoid 12:00–1:00 (lunch); afternoon 1:30–4:00, setup often 2:00–3:00 PM.
- [35] INTERNAL RANGE LIQUIDITY = short-term highs/lows (with stops) or imbalances INSIDE a price leg we're retracing into.
- HOMEWORK [35-37]: e-mini intraday charts 8:30–noon; find stop hunts → MSS on 3/2/1m; annotate 15m BSL/SSL pools; log pips, duration, drawdown in study journal. Backtest = dress chart + study.
- [41-44] TWO FVGs rule: when there is a higher FVG and lower one, allow price to trade into the lower one, then enter when it comes back up into the higher one; if it goes to the opposite (upper) area first, nix the trade.
- [48-49] Risk: ICT comfortable ~3.5% per trade, max 4.5% when "trading competitively" (NOT a recommendation). Target = low end of opposing imbalance (low-hanging fruit). Live trade +$1,190.
- Psychology: desensitize to expected heat; watch chart not P&L.

## Ep4 Examples of MSS + FVG (L-ReMHiavPM) 8:43
- ES Wed Jan 26 2022 (2m): range low→high, fib 50% equilibrium. Price runs highs into premium; first break lower had NO FVG → no trade; later break with FVG → short into FVG → target old low/imbalance below equilibrium. 8:30 AM "starts the hunt".
- Journal: entry/exit, time from MSS to retrace into FVG, time from entry to target, heat/drawdown.
- NQ Thu Jan 27 (start 5m, work down): relative equal highs run; break without FVG = doesn't meet criteria (wait). Rules are specific: no FVG = no trade.

## Ep5 Intraday Order Flow & Daily Range (N29ZJ-o31xs) 46:04
- [02-05] Index futures month codes: H=Mar, M=Jun, U=Sep, Z=Dec. ESH2022 etc. Expire 3rd Friday of delivery month. Front month/nearby vs "next month out". Roll ~1 week before expiry when next month's open interest larger (barchart.com).
- [07] 15m = "bellwether" timeframe: key highs/lows, FVGs. ICT de-emphasizes order blocks in this mentorship; FVG main focus.
- [08-12] FRAME THE DAY (NY local time ALWAYS): vertical lines 8:30, 12:00, 13:00; morning session 8:30–noon (prefer positioned before 11:00); NY lunch 12:00–1:00 = NO TRADE (not even demo); afternoon session 1:00–4:00.
- [13-15] Before 8:30 on 15m: mark most obvious swing high (BSL) and swing low (SSL). Swing high = 3-candle pattern, middle high has lower highs either side; candle color irrelevant.
- [15-17] Drop to 5m for entry. THREE DRIVES pattern (Raschke/Connors "Street Smarts", "three little Indians"): three successively higher swing highs into an old high — it doesn't need to take the old high; liquidity already being run.
- [18-19] DISPLACEMENT: elephant into kiddie pool — obvious, energetic move after taking the high; weak/anemic moves don't count. Then FVG → short on retrace.
- [19-20] Patterns fail sometimes → always stop loss, money management (Murphy's law).
- [21-22] Example: anemic breaks/no FVG skipped; strong smash creates FVG → short → target SSL below the pre-8:30 low.
- [22-26] Lunch noon–1 no trade. Afternoon: if bullish bias, buy-side pools above relative equal highs targeted; trend into close; market-on-close accelerations ~3:40 and 3:50 PM ("20 min / 10 min before 4").
- [26-29] Daily bias = expect daily candle to expand higher or lower (not predict close). If expansion higher, find afternoon trade with same logic.
- [29-30] Day profiles: AM bullish + PM continuation (measured move: PM can repeat AM range), AM bullish + PM reversal, AM consolidation + PM trend. Homework: annotate AM and PM sessions on many days, compare with daily chart context.
- [31-33] Afternoon: at 1:30 look for first swing high/low (an "algorithm macro" runs at 1:30); same stop-hunt logic as morning. Clean straight-edge levels get disrupted.
- [33-36] Stop hunt below swing low → "buy program"/spooling (algo keeps offering higher). Relative equal lows = retail support = sell stops → buy those stops.
- [36] THE TWO PATTERNS: (1) swing point violated (stop hunt) then reversal; (2) if no clean swing, sudden displacement then FVG; buy retrace into FVG. "Only two patterns you need."
- [42-44] Futures cleaner than FX; avoid after unscheduled news volatility; July/August can be hit-or-miss.
- [45] If you get a winning trade in AM, don't trade PM live — go to demo. Don't give back money.

## Ep6 Market Efficiency Paradigm & Institutional Order Flow (Bkt8B3kLATQ) 48:19
- [00-02] Don't trade patterns/indicators/momentum for their own sake. Enter longs where retail sells, shorts where retail buys. Price seeks opposing liquidity. Smart money (small circle) vs large uninformed speculative money (constantly replenished).
- [03-04] TIME is the most important element (time of day → volatility & short-term reversals). No secret indicators.
- [05-06] Retail stop conundrum: stop too shallow gets hit; too far gets spiked. Smart money cannibalizes retail stops.
- [07] Market Efficiency Paradigm: e.g., go lower first to sucker shorts/run sell stops, acquire longs, then rally into PM/close.
- [11-12] BEARISH FVG rules: 3-candle formation; candle 2 trades with extended low below candle 1's low; candle 3 also extends lower but its HIGH doesn't trade back up to candle 1's LOW → gap = only sell-side offered. Paint roller analogy: porous pockets must be re-rolled (rebalanced).
- [15] Optimal bearish FVG found AFTER a run into buy-side liquidity (above old high/double top). Prior candles irrelevant otherwise.
- [16-17] Labelling: FVG top = candle 1 LOW; FVG bottom = candle 3 HIGH (bearish). Easiest entry: limit just above candle 3 high. Stop above candle 1 high, or above candle 2 high (learners: wider). 
- [18-21] BEARISH MSS: run above old high → quick energetic DISPLACEMENT lower that preferably CLOSES below the short-term low (a wick-through is not convincing). Applies all timeframes. Displacement high (the high that ran liquidity) → displacement low: the FVG forms in this range. If NO FVG in that range → NO TRADE; wait or check another market. "Forms every trading day."
- [22-24] BULLISH FVG: FVG bottom = candle 1 HIGH, FVG top = candle 3 LOW; after run below old low(s) into sell stops then energetic close above short-term high.
- [25-31] Live example NQ Feb 3 2022 (NFP day): 15m bellwether; 8:30 vertical line; first swing high to the left = level. Top-down 15→5→4→3→2→1m; same FVG on each; 1m gives tighter entries & multiple fills.
- [32-34] TradingView replay for practice. 9:30 equities open: first run at 9:30 often opposite the real move; creates lows (sell stops) inducing longs.
- [35-38] Initial poke above high with no FVG and no swing low taken = nothing. Then higher high runs the 15m level → break below swing low → FVG → limit 1 tick above candle 3 high; stop above candle 2 or candle 1 (swing high). Multiple entries.
- [38-40] Targets: FVG below 50% of range (discount) → first partial; equal lows (sell stops) below = ideal. 60 handles in ~11 minutes.
- [41] Don't trail stop after first partial until a significant INTERMEDIATE-TERM low is taken out; then roll stop.
- [43] Actual: short 2 minis 14,792.5, partial 14,675, rest 14,647 (~120 handles).
- [45-47] INTERNAL range liquidity (FVG inside the range = partials) vs EXTERNAL range liquidity (stops below lows outside the range = final target).

## Ep7 Daily Bias & Consolidation Hurdles (G8-z91acgG4) 1:00:16
- [00-02] Daily NQ: BSL above relative equal highs taken → break swing low → FVG → retrace → targets: FVG at midpoint, old low (SSL). After SSL taken, likely retrace back inside range (premium), then consolidation around equilibrium = hard to read bias.
- [03-07] DAILY BIAS: daily MSS lower + trade up into FVG → expect each day lower until draw reached. Counter-bias trades: dial back leverage. Count up-close days during bearish delivery (few) — "spooling". Embrace imperfection; being right ≠ being profitable.
- [04-05] RISK: ICT 3.5% (max 4.5%) — students SHOULD risk <1%, ~0.5% or 0.25% while learning; demo; be indifferent to results.
- [07] Quick daily bias: where is price likely to draw next (old high/old low)? Hold bias until reached.
- [08-09] Accept gray area; small string of losses doesn't invalidate sound model.
- [10] When price hangs around equilibrium (no clear bias): trade intraday liquidity pools only, be nimble, "surgical strike", take handles and leave.
- [11-12] 15m: 8:30 crosshair; first low to the left (use extreme of candle wick); relative equal highs as targets; first target ≈ midpoint of range + imbalance.
- [14-15] NARRATIVE: why should market do this? SMC learners lack narrative.
- [17-23] SMT / correlation: ES, NQ, YM move in tandem. ES showed MSS+FVG while NQ didn't → use ES FVG timing to enter NQ (10:36 candle). NQ long 14,505.5 near order block → exit 14,622.75 (117 handles).
- [22-26] SMT DIVERGENCE (crack in correlation): at old low, NQ & ES make lower low but YM refuses → confirms accumulation of longs ONLY if you were already looking to buy (narrative first). Divergence alone means nothing — ICT blew accounts in 90s trading it alone. A "macro" inside the algorithm prevents/enables delivery.
- [25] "Turtle soup" = ICT term for fake break above old high (to short) / below old low (to buy); not Raschke/Connors exact pattern.
- [29] Algorithms run on TIME and price (time first). 8:30 → first low to the left.
- [31-38] "Leaders"/test contracts (from floor traders, George Angell): toss 1 contract to get feel when no read; cost = premium for intel. (Advanced; not for beginners.)
- [41-46] Account +51% two weeks (1 contract). 20%/month poll. Trade for money, not to impress others; aim to cover a bill (car note, half rent) first.
- [55-56] Daily bias won't always work; adjust intraday.

## Ep8 Institutional Order Flow in Forex (7rbV8aWkcqY) 13:33
- EURJPY daily: relative equal lows swept → two upside structure shifts → FVG retrace → draw to old high (BSL). "Horseshoes": aim at draw on liquidity; doesn't need to hit it; enough range from open is enough.
- FX killzones (NY time): NEW YORK 7:00–10:00 AM; LONDON 2:00–5:00 AM. Midnight NY marked. Asia/London close possible but prefer these two.
- Top-down 15m → 5m → 3m → 1m within the leg (low→high). Valid: takes swing low, then takes swing high → FVG in the leg; allow stab into lower FVG.
- Targets when no old high (expansion): fib standard deviation −1 projection anchored on the prior swing (see OTE primer) — hit to the pip.
- Crosses: check component currencies (6E euro futures vs yen) — strong vs weak → bias for EURJPY.

## Ep9 Power of 3 & NY PM Session (iZLXnNiZm_s) 27:50
- [00-02] Daily: after SSL taken, retrace into premium; Monday closed indecisive (doji) in discount → may need retracement; daily FVG above = draw.
- [02-05] POWER OF 3 (AMD): bullish day: open near low → manipulation lower (Judas swing) making the low → rally → close near high. Bearish: open near high → fake rally → sell off → close near low. Don't predict close; anticipate fake move (Judas swing) in London & NY.
- [05-07] Opening price reference: use 8:30 open; buy below opening price on bullish day (inside imbalance, short-term low taken, order block, OTE).
- [07] ORDER BLOCK find: consecutive down-close candles right before a price surge (displacement) that leaves an imbalance. High-prob when narrative bullish.
- [09] ICT considers ~4:30 PM as end of index day range.
- [10] PM trade 2:00 PM inside OB + FVG.
- [11-17] BIG OVERNIGHT RUN (London 2–5 AM) on index futures: DON'T CHASE; avoid NY AM session; wait until after lunch (1 PM), look for NY lunch lows / AM session lows to be taken, then long. Expect consolidation after big run; choppy = blowtorch on account.
- [18-23] Example Feb 15 2022: relative equal lows (trailed stops of overnight longs) swept after lunch → MSS + FVG at 1m → long limit 14,528.25, stop below short-term low (~14.25 handles), 6 micros: risk ~$85 for ~$300 (≈3.5:1). Accept heat (9 points).
- [25] Price can wick through FVG while bodies respect it → doesn't invalidate; allow imperfection in volatile conditions; let stops do their job.

## Ep10 Economic Calendar Events & the Open / Daily Bias via Power of 3 (S9ORTYmXwdE) 1:06:46
- [00-02] Check economic calendar daily (ForexFactory: red=high, orange=medium, yellow=low impact). 8:30 AM ET = news embargo lifts → crosshair time. Often price builds up/drops BEFORE report, real move after; news can be smoke screen/catalyst.
- [03-07] Daily dealing range high/low; 50% equilibrium; after doji in discount + imbalance above, expect rebalance up before continuing lower. Even with bearish bias, short-term trades possible.
- [07-08] Model on daily: rally, break short-term low creating imbalance → any rally/up-close candle = potential short.
- [08-16] POWER OF 3 on DAILY CANDLE (core of daily bias): bearish day = open → rally (manipulation/Judas) → sell off → close near low. Bullish = open → drop → rally → close near high. Don't need to predict close; only "will today's range expand higher or lower than the opening price?" = key to bias.
- [13-14] OPENING RANGE projection: bearish day: take range from OPEN to the HIGH (Judas rally) and project it BELOW the open → zone where short setups (FVGs, stop raids, OTE, premium arrays) form = "close proximity entries". Accumulation of shorts = at/above open; manipulation = initial rally; distribution = from low of day to close.
- [16-17] Low of day often forms late (3:30–3:45) on strong bearish days.
- [18] SWING = 3 candles (not Williams fractal 5 candles).
- [18-24] Daily bias reading: swing low forms → big washout below open but close at high → next day expect bullish into FVG; after retrace below equilibrium (discount) expect open-near-low days; hold bullish bias until relative equal highs (BSL) taken; accept loss days; few opposite-color candles in sustained moves.
- [25-26] Learn to "submit to the daily range" & hold to close.
- [26-27] Model works London open, NY open, London close; Asia little movement.
- [27-28] Paint roller/long candles tend to be overlapped (rebalanced).
- [29-33] Intraday: MIDNIGHT NY OPENING PRICE = the "open" for daily Power of 3. Bearish day: sell above midnight open. Record screen (Camtasia) to study live-like price.
- [33-35] Projection example: range from opening price to high, subtracted from open; also measure leg × 2 projection.
- [35] 15m = bellwether; if forced to one TF, 15m.
- [36-37] Pre-8:30 pump into premium ahead of news → news used to sink price (bearish bias).
- [38-40] TOP-DOWN FVG SEARCH RULE: 5m→4m→3m→2m→1m: stop at the FIRST timeframe that shows an FVG in the displacement leg; if none even on 1m → no trade.
- [40-41] 4m chart example: beefy candles; ICT BREAKER (bearish): high, low, higher high (sweep) then break lower; price mostly stays in lower half of the breaker candle (the down-close candle before the up move) → stop just above breaker candle.
- [42] Easiest entry: as soon as price trades above candle high into FVG; target relative equal lows 14,381.
- [43-48] Discount brokers / overleverage danger: 100-pt NQ 1-minute moves; slippage; ICT: $10k absolute minimum, ~$15k fairer for 1 NQ mini (at that volatility). Exchange raising margins = big moves coming.
- [48-53] Paper account $10k → +582% in 2 weeks (hypothetical discount margin) — explicitly NOT recommended.
- [55] Write a model: when buy/sell, stop, move stop, size, no-trade days.
- [60-62] Each morning write intentions: bias + opening range; take shorts only inside range; if price leaves area, DON'T CHASE.
- [62-65] Backtesting: annotate "I was expecting…" to build pseudo-experience; weekend review. Traders are professional loss managers; every trade opens as a loser (commission/spread).

## Ep11 Live trade review; mental hurdles after wins (Sqw2bww93Zo) 29:38
- [01-03] Daily dealing range: down to discount, up to premium, fail at high, break below 50% creating gap → rebalance (3 days of consolidation lulls traders) → release lower into SSL (old daily low).
- [06-08] TWO OPENING REFERENCES: MIDNIGHT NY open = whole daily range (Power of 3). 8:30 AM open = morning session reference. Short ABOVE 8:30 open on bearish day (rally = Judas swing).
- [08] Not every down-close candle after a run-up is a bullish OB; context = imbalance.
- [09-14] STH/ITH/LTH: SHORT-TERM high = swing high (3 candles). INTERMEDIATE-TERM high = a short-term high with LOWER short-term highs on both sides. LONG-TERM high = an intermediate-term high with lower intermediate-term highs on both sides. (Larry Williams; "How I Made $1M Trading Commodities Last Year".) Mark halos: 1 ring STH, 2 rings ITH, 3 rings LTH. Enter short close to an intermediate-term high in bearish context.
- [17-19] Entry at top of FVG near the session high (8:30 run-up), don't wait for breakout below low. Displacement after = confirmation.
- [19-21] Holiday: index futures close 1 PM, reopen 6 PM → gap lower into SSL. Short 13,858.25 → cover 13,612.25 (~246 handles).
- [21-25] MENTAL HURDLE: after a big win, don't trade the next morning session live / don't rush back for dopamine; demo to scratch the itch. "Pushing your edge dulls it"; know when enough is enough.
- [25-26] Trader styles: scalper, day trader, intraday swing, short-term (overnight), swing (daily/4h, a week+), position.

## Ep12 Market Structure for Precision Technicians (8GkQfdAXZP0) 1:13:59 — ADVANCED
- [05-08] First question at chart (narrative): is price likely to go UP for buy stops or to rebalance an FVG above, or DOWN for sell stops or to rebalance an FVG below? Nothing else (no patterns/harmonics/Elliott).
- [10-12] PARENT/CHILD: daily = parent; LTF swings subordinate. The high made at the HTF level (e.g., top of daily FVG) = LONG-TERM HIGH; if broken, HTF idea is wrong → stop out is just risk mgmt, demand more info.
- [12-13] Retail "bull flag" inside bearish context = fade it.
- [13-17] KEY RULE: every time price REBALANCES an imbalance (FVG), the swing formed at that moment = INTERMEDIATE-TERM high (if rebalancing a down-gap) / INTERMEDIATE-TERM low (rebalancing an up-gap). Two ways to be ITH: (a) short-term high with lower STHs both sides, or (b) high formed by rebalancing an FVG (main one).
- [23-24] ITH that is NOT higher than the short-term highs on either side (only rebalances) = EXTREME WEAKNESS → anticipate failure; likely to break lower (bearish). Mirror for lows.
- [24-26] ORDER BLOCK (ICT's): the consecutive SERIES of up-close candles (bearish OB) — not "last up candle before down move". Watch them form live when expecting failure; inside OB range hunt FVGs on LTF.
- [28-30] Hourly frames the trade; 15m bellwether for get in/out; LTF to refine risk. Don't mark every swing on every TF (overkill).
- [30-33] Daily chart = where institutions/banks work; bias determined there. Learners: forecast ≤5-day horizon.
- [31-34] Break of an INTERMEDIATE-TERM low = SIGNIFICANT break in market structure (more than a short-term low). Projection target: fib anchored from ITH (where decline begins) to LTL → −1.5 standard deviation (also −1 / −2 etc.).
- [36-37] Algorithm can't see your stop but knows where stops will be: STH/STL, ITH/ITL, LTH/LTL, and imbalances.
- [38-45] Aggressive entry: within the hourly bearish OB (up-close series), a 15m FVG forms on breakdown even without a short-term low broken (because structure says extreme weakness). Classic lower-risk entry: return to OB after break below + FVG; stop above candle high. 4m/5m precision: FVG low equals candle high to the quarter point.
- [48-52] INSTITUTIONAL ORDER FLOW: in bearish swing, up-close candles (bearish OBs) act as RESISTANCE ("speed bumps") — price may tap them but should not trade above them. In bullish swing, down-close candles act as SUPPORT; overlap below is only acceptable if a short-term low (sell stops) is in close proximity (stop raid then re-accumulate).
- [52-55] If the rebalance ITH (bearish idea) is violated → idea is wrong → sidelines; don't force; wait.
- [56-59] Never trade against the daily chart lightly ("salmon"); LTF counter-trend pops are traps.
- [60-63] When daily is back above old low after the target hit → NEUTRAL, don't trade. HIGH PROBABILITY = when you can easily frame the idea in one direction but struggle to frame the opposite.
- [70-72] Markets print candles based on only two principles: LIQUIDITY (run old highs/lows) and IMBALANCE/REBALANCE.

## Ep13 Advanced Price Action Theory in Action (tpPtItWqmlg) 46:52
- [02-04] Goals: objective for week, day, month; ICT live account aims ~20%/month (percentage, compounding) — goal-setting not promise.
- [03-06] Before live: documented trading plan + consistent on demo ~6 months; never let anyone tell you you're "ready". Butterflies in stomach = not ready; must know in advance: entry trigger, stop, risk amount, target, partials. Retail figures it out after entry.
- [07-08] When target hit / uncertain (war, black swan) → don't risk live gains; use demo.
- [10-11] ES & NQ in tandem — if ES strong and NQ lethargic, NQ likely drawn in sympathy ("all boats rise").
- [12-17] HIGH-PROBABILITY BULLISH ORDER BLOCK = down-close candle(s) + IMBALANCE (FVG) created as price leaves it + narrative (draw to BSL e.g. relative equal highs). No engulfing pattern needed.
- [18-19] 9:30 open initial move = often the wrong/Judas move; don't chase either side right before open.
- [19-23] Long checklist: discount (below 50%)? inside OB? after 9:30 open? bullish & traded lower? LTF OB + FVG nested in HTF OB → hierarchy. Target: BSL above relative equal highs (retail resistance) — buy stops become market orders = exit liquidity.
- [21-23] Rebalance of the gap → INTERMEDIATE-TERM LOW → should not be taken out while long.
- [23-25] Down-close candles support each new leg; near the objective, retracements often only partially into FVG (don't fully rebalance) → buy at candle low.
- [24-26] STOP MANAGEMENT: initial stop below OB; MEAN THRESHOLD = 50% of the OB candle (body) — price shouldn't close below. Trail only below a down-close candle series once price has traded above it and a new one formed; never inside current retracement zone (premature stop-out).
- [31-35] PYRAMIDING: largest size first (3 micros), then smaller adds (2, then 1) on new buy signals = stable pyramid; inverted pyramid (1,2,3) unstable. Count as ONE trade.
- [34-36] $10k paper: +21% one trade with 6 micros (needs ~$1,200 margin). Once a week target then stop.
- [36-39] Setups form every week (often daily) — NOT an invitation to trade every day. Set small weekly/daily goals; ~6 months practice to do 1/week.
- [40-41] Simplified language (MSS/FVG/OB) achieves what the advanced structure does.
- [43-44] Everyone loses; goal: outpace inflation.

## Ep14 Live execution (NUdu1n-ML98) 4:39
- After bullish MSS, long 12 micro NQ on limit at FVG; context: gap fill from Friday's close. Targets 14,180 then 14,220. Watch candles, not P&L. Expect consolidation near FVG/"bull flag"; retail sees 14,160 as resistance (BSL there).
- Management: take half (6) off at first target → "fund the position", roll stop to breakeven, leave limit for runner. Checked ES micro moving in sympathy for confidence.

## Ep15 Live execution on FOMC day (tGxuitjtO88) 9:24
- Live acct ~20%/month aim. Bullish daily bias. Wait swing high broken → bullish MSS → FVG; at 9:30 open volatility price may overshoot low slightly (sell stops at 13,614 taken) — doesn't negate FVG given narrative.
- Target: FVG/80 level in premium (~50 handles). Drawdown ~3 handles. Move stop to entry once moving; if stopped, done for day.
- FOMC day: trade early morning and be done; be aware of economic calendar (afternoon volatility). Done for month after hitting goal.

## Ep16 Multiple Setups in Sessions (EpGQnhjXBq8) 50:56
- [00-02] Split day: AM 8:30–noon, lunch 12–1, PM. Multiple setups in each. Swing high = 3 candles (not MT4 5-bar fractal).
- [02-04] Daily: above relative equal highs (BSL taken) + swing high → expect bearish days (Power of 3) toward daily bullish OB (discount array) below relative equal lows.
- [05-06] TWO OPENING PRICES: midnight NY & 8:30 (any TF candle starting 8:30). Bearish: price trades ABOVE opening price = manipulation/Judas.
- [08-13] SWING PROJECTION (ICT swing trading model applied to targeting): anchor fib on CANDLE BODIES — highest body (open or close) of the swing high to lowest body of the swing low ("fulcrum point"); project −1, −2 etc. (wicks are distractions). Example hit ES daily low 4,501.25 exactly, just below daily OB 4,504. Precision only meaningful when narrative aligns (liquidity + discount array).
- [15-16] Checklist: displacement down took swing low? trade up into imbalance? above opening price? → probabilities "through the roof".
- [17-24] "No more than 4 trades: 2 AM, 2 PM." Morning session typically 2–3 setups (9:30 volatility). 15m FVG frames context even if 5m not clean; 1m shows multiple FVG entries after each short-term low broken.
- [23-26] Multi-contract: e.g., 2 contracts → take 1 at first target (short-term low/fulcrum), move stop to breakeven ("funded"), let other run to HTF objective (limit can fill during lunch; no NEW entries at lunch).
- [27-28] Setups are like buses on a schedule — no right to be angry for missing one.
- [29-34] PM SESSION BUY-SIDE POOL: on Friday after daily target hit in discount → short covering/position squaring → retracement into premium (above 50% of AM high→low). Algo seeks discount→premium→discount; liquidity + imbalances; time then price. DOM not used (spoofing).
- [34-37] Engineering liquidity: break of relative equal lows makes retail short → counterparty for smart money buying. MITIGATION BLOCK (taught elsewhere) + imbalance = buy. OLD HIGH BROKEN = becomes a discount array/support (when narrative says draw higher).
- [37-38] Confirmation entry: after FVG hit, LTF MSS + FVG; two FVGs rule again.
- [39-44] BACKTESTING: annotate every chart, ≥ 1 year of practice; positive self-talk annotations (write as if foreseen); never negative comments; journal for drawdown periods.
- [44-45] Two transactions create a candle; "buying/selling pressure" myth.
- [47-49] YOUR UNIQUE MODEL = one setup that repeats the same general idea across days/markets.
- [49] Fractal: 30s/15s charts more setups. Pyramid biggest first (5/3/2). Inverted pyramid (1,2,4,8) reckless.
- "PD array matrix": premium/discount arrays (FVG, OB, old highs/lows, mitigation/breaker).

## Ep17 Applying the model to Forex (5WIqHJDQ_p4) 27:04
- [01-04] EURUSD daily: BSL above relative equal highs taken → bearish; unfinished business at relative equal lows (SSL) below. While learning, draw levels on chart.
- [04-05] INSTITUTIONAL PRICE LEVELS (FX): big figure 00, and 20, 50, 80 levels — liquidity/commerce.
- [05-07] Swing projection (bodies) gives levels 1.0919/1.0900/1.0901; converge with big figure 1.09 and relative equal lows → target.
- [08-11] FX: midnight NY open = daily open. Bearish: want rally above midnight open (Judas/protraction) into imbalance → daily high; smart money accumulating shorts above open.
- [10-12] FX NY OPEN KILLZONE 7:00–10:00 AM NY (index: 8:30–11). Bearish OB = last up-close candle (use BODY) after displacement leaving FVG.
- [12-14] High-impact news (10:00 ISM) = volatility injection; algorithm uses it to reprice; news spike runs stops of trailed shorts above swing highs.
- [14-15] Retrace high that leaves an imbalance in bearish narrative = ITH, shouldn't be taken.
- [18-19] FX: use 8:30 open for NY session but also midnight; if 8:30 open is LOWER than midnight open (bearish), use the LOWER one as minimum threshold for the Judas (mirror for bullish).
- [20-22] TARGET FLUFF: don't aim exactly at level — FX: add 3–5 pips (new traders 10) for spread; brokers widen spreads.
- [22-23] Example: entry 1.0960, stop 1.09728 (~10 pips) → target ~1.0905: >8:1 R:R.
- [24-26] Index: 8:30–11 (entries up to ~10:40–10:45). FX: generally no new trades after 10 AM unless news driver; a 10 AM high-impact release extends killzone to ~11:30. CAD: crude oil inventories ~10:30.

## Ep18 Chart layout & top-down workflow (FX) (eai0nHhAC8w) 1:01:07
- [01-03] TradingView layout: upper-left DAILY (bias), lower-left HOURLY, right (largest) 15-MINUTE (bellwether). Link charts so annotations transpose. One-screen alternative: switch TF on single chart.
- [02-03] A high, low, higher high is NOT automatically a bearish breaker — check if FVG is the relevant array.
- [06] For learners: use only this model; skip CBDR, Asian range, etc.
- [11-13] Commit to one direction (bias); filter out the other side unless clearly proven wrong; bias imperfect. Low win rate can still double an account; R:R not the only path.
- [14-15] Funded-account context: ICT neutral; if he restarted he'd use this model.
- [15-20] Daily: 5 down days → retrace into daily FVG (premium) expected; only need price to trade INTO FVG (not fill). Intraday target = PREVIOUS DAY'S LOW (not the big daily draw). Mark previous day highs/lows (last 3 days) — HFT algos attack them; endless setups.
- [21] Don't open new trades on phone (manage only).
- [24-31] Workflow: daily FVG → hourly relative equal highs → 15m: midnight NY vertical line + midnight opening price drawn to 11:00 AM; chart set to NY time.
- [31-35] Rally above midnight open + relative equal highs → displacement below swing low → 15m FVG → limit sell at FVG (+1 pip) at 10:00; stop above stretched candle/swing high. FX NY killzone 7–10.
- [35-38] Parent/child FVG: HTF (15m) FVG is parent; 5m FVGs inside refine. "Low threshold entry" (first touch) = more pips risk but fills; pip risk ≠ money risk — position size controls money.
- [38-44] ORDER BLOCK DEFINITION AGAIN: all consecutive up-close candles = bearish OB; VALID ONLY WITH AN IMBALANCE ("without the imbalance there is no order block"). Not supply/demand (no "fresh zone" rule). Price need not reach the last up-close candle; enough to reach the lowest candle of the series when HTF FVG caps it.
- [47-48] Order block = change in state of delivery: once price trades below the OB open, algo delivers sell-side. Rally afterwards = suspect, ITH (has imbalance) → stop above it.
- [48-50] KILLZONE = when you derive & PLACE orders; fill can come later. If unfilled by ~11:30, CANCEL (no GTC). If you can't derive an order by end of killzone, nothing to do.
- [50] Example filled 2:45 → ~40 pips.
- [52-53] Gold = event-driven, highly manipulated; not ideal for learners' short-term trading.
- [54-58] Weekly review: daily + weekly chart; when was high/low of week formed; biggest day of week; leave empty space on chart for personal observations; study journal = your own TA book. "Bear prints in snow" analogy — similar not identical.

## Ep19 Blended private/YouTube review; opening prices; purge & revert (IEa1N0rTtbc) 2:04:36
- [08-10] DXY targets: big round levels (100, 101) as premium levels; bodies respecting FVG = algorithmic delivery (wicks may overshoot).
- [13-16] Same MSS+FVG pattern fractal on hourly; retrace to ~50% of parent swing.
- [17-21] Don't pick tops/bottoms; lots of opportunity between intermediate-term highs & lows; stay with institutional order flow (HTF bias).
- [21-27] ORDER BLOCK as algorithm's "BOOKMARK": reference point algo returns to (change in state of delivery). Use lowest up-close candle's open/low for bearish OB.
- [25-29] Counter-trend (against HTF order flow) short-term trades: beginners will blow accounts; some contrarian students do it well but not for new students.
- [34-37] Money management does the heavy lifting: coin-flip experiment (demo) with 0.5% risk, 1% target, 30-pip stop shows MM matters. Refine: which days, which time, which asset, which market, which direction = a "recipe/algorithm".
- [40-41] Position traders (daily/4h) OK if you can't watch intraday.
- [49-52] OTE range = 62%–79% retracement. Contrarian example: buy daily low reaction + FVG → target 62% retracement level / above candle bodies (~30-40 pips) — "bread and butter" but against order flow, not for new students.
- [51-54] No bias in consolidation after objective hit → wait for displacement to define a new range; then trade the 62–79% premium/discount.
- [60-66] SLOPPY/CHOPPY price (e.g., GBPUSD) = nothing to trade; close charts; have a hobby; you don't need to trade every day. If you can't outline where price is going next, you're gambling.
- [66-68] Promote one contract, lowest leverage, aim to double account. Rattlesnake analogy: back away from manipulated markets.
- [72-74] One bread-and-butter setup per week + consistency + money management. Two weeks without a setup → don't system-hop.
- [76-82] DAILY DEALING RANGE: most recent swing low (3-candle) to high; retrace to ~50% (equilibrium/short-term discount) → bias likely bullish next day(s). MEAN THRESHOLD = 50% (median) of an order block candle. Bearish OB targets above (when bullish): candle LOW (easiest), body/open, mean threshold, high (least likely) — pick the easiest.
- [83-86] PURGE AND REVERT: price takes short-term low (purges sell stops) → reverts to the HIGH OF THE LAST 3 DAYS (buy stops of trailed shorts).
- [86-92] Narrative: smart money buys sell stops → net long → must sell to buyers above (buy stops above relative equal highs). Retail sees relative equal highs as resistance, sideways as "bear flag".
- [92-94] Daily candle sequence: Judas swing → buy below opening price → displacement up → run into liquidity → offset/sell → sidelines.
- [95-101] OPENING PRICE RULE (bullish): preferably buy BELOW the midnight NY opening price. If price is above midnight open at 8:30, midnight open is not a factor → use the 8:30 open. If price is below BOTH midnight and 8:30 opens = deep discount ("really oversold") — 8:30 drop = micro Judas for NY session; midnight = Judas for daily candle. ICT uses opening price at midnight/8:30 drawn manually, NOT the exchange daily open.
- [101-106] 5m: OB (two down-close candles) + FVG at 8:30 drop → rally; 1m: MSS + FVG + 3-candle OB → buy; also at midnight opening price re-test; target 15m relative equal highs. 9:30 OTE retracement also.
- [113-122] Treat trading boring like a job; don't over-leverage paper accounts for clout (creates toxic conditioning). Positive backtest annotations; realistic leverage always.

## Ep20 London session example (FX) (Q6GFu8-Z4rY) 18:00
- DXY projected low 99.92 (extension ending at candle high, eyeballed); DXY dips below 100 big figure to fake "top" sentiment then rallies.
- LONDON OPEN KILLZONE = 2:00–5:00 AM NY time. Low of day often formed there on bullish day (or high on bearish).
- INTERMARKET (DXY vs EURUSD inverse "teeter-totter"): EURUSD ran above PREVIOUS WEEK'S HIGH at the same moment DXY hit its buy level → false breakout short.
- 2m: displacement must move AWAY from the FVG (candle after gap shouldn't sit at the low); MSS below short-term low; wait (don't chase) for retrace into FVG within killzone. Limit at candle high 1.09244, stop above high 1.09365, ~5 pips drawdown.
- RISK: fixed % of equity, MAX 1%, preferably 0.5% or 0.25% while learning — think percentage, not dollars.
- Targets: 50% of parent leg first; full day → imbalance below.

## Ep21 Risk-on/Risk-off, intermarket, heavy markets (kmVXVJE08eQ) 38:37
- [01-03] DXY up = RISK-OFF (flight to quality): foreign currencies and stock indices tend to fall. DXY down = risk-on. Inverse DXY vs ES.
- [05-08] Bearish daily OB on ES: levels = low, open, mean threshold (50%), high (least likely). May seasonal decline tendency → relative equal lows (SSL) daily as draw.
- [11-12] Admits analysis miss: expected Judas rally above midnight open that didn't come.
- [12-14] Time zone: set TradingView to New York; DST irrelevant if using NY local time.
- [14-18] MIDNIGHT OPEN = frames daily Power of 3 + London session (2–5 AM). 8:30 OPEN = NY session (8:30–11) Power of 3. Bearish: look to fade rallies ABOVE opening price.
- [18-19] If price can't rally above midnight open NOR 8:30 open while bearish → EXTREMELY BEARISH/heavy → no Judas; either enter small imbalances (FVG) in sync, or miss the move. Same for "too bullish".
- [19-22] London open setup: displacement FVG + bearish OB; two FVGs rule (entry on lower one, risk allows spike into upper one).
- [23] Holds trades ~90 min – 2 hrs max; no overnight/weekend holds now. If away from charts, close position.
- [24-29] 9:30 equity open = initial volatility (whipsaw or acceleration of existing move). Lunch noon often creates an important low/high.
- [29-31] In heavy markets: drop rally-above-open requirement, use FVGs in sync. Don't buy "oversold" (indicators) — ICT blew accounts doing that.
- [33-37] You will miss big moves; give yourself permission to be human. Don't trail stop just because price moved; need time & price behind you.

## Ep22 Draw on liquidity achieved; SMT; fib settings (QKc_i90chVg) 51:33
- [01-02] "Which order block/entry" is the EASIEST part; the hard part = where price is drawing to (study/tape reading).
- [06-07] TradingView magnet/bullseye icon to mark the draw.
- [08-09] Wicks beyond FVG fine; bodies holding inside imbalance = algorithm respecting it. Gap + imbalance combo.
- [09-12] 15m at 9:30: took short-term high → broke low with displacement → retrace into FVG = short; target relative equal lows (daily).
- [11-12] PREMIUM/DISCOUNT BY LIQUIDITY: any time price trades ABOVE an old high = short-term premium; BELOW an old low = discount. But premium can stay premium (like overbought); narrative decides.
- [13-14] Narrative = climate, economic calendar, volatility for the session; market structure frames but narrative must agree.
- [13-14] Retail breakout/trend-following systems short below relative equal lows → counterparty for smart money covering.
- [17] Stop at minimum above the candle that creates the FVG (candle 1/2 high); conservative above swing high. Volatile = wider stop; size down (micros). Not doing so = gambling.
- [18-19] PM session: after 1:30, retracement higher when bearish (lower when bullish) into imbalance/relative equal highs → short again toward daily draw.
- [21-28] Tape reading NQ: BSL taken, relative equal lows broken = MSS (5m); two FVGs rule; fractal repeat; LTH/ITH nesting → short-term high inside bearish structure should fail.
- [29-36] Executions: refine 5m bearish OB to 1m; enter near OB MIDPOINT (mean threshold); pyramided 3 → 2 → 1 contracts (biggest first); 4.5 handles heat on last contract trivial. Exit just ABOVE target level (don't demand exact level). "Market maker sell model" for long-time students.
- [38-40] Close proximity entries used in statements.
- [43-46] SMT (ES vs NQ): bearish expectation; NQ makes higher high (stop run) but ES fails to → ES weakness = distribution confirmation. TradingView: add compare pane, price source = high.
- [46-51] FIB SETTINGS: 0, 0.5 (equilibrium), 0.62, 0.705, 0.79 (OTE), 1, and projections −0.5, −1, −1.5, −2, −2.5, −4 etc. (standard deviations). For OTE ICT anchors on BODIES (highest/lowest open or close of swing). OTE + FVG = "what makes it optimal". −1 SD projection = profit-taking area below low.

## Ep23 Live FOMC session (TV9TfwHXuqs) 16:42
- FOMC (2:00 PM statement): knee-jerk like NFP: initial leg, another leg, fake-out leg, THEN real setup (~2:30 PM finishes initial leg).
- VOCABULARY: "SWEEP" = trade just beyond a high/low and reverse back into range. "RUN" = go through the level and continue (expansion).
- Target projection: fib from 2:00 PM high to post-2:30 low → projections up. On high-volatility events (FOMC) anchor on WICKS (extremes); normal conditions use BODIES (highest/lowest open/close).
- "Checkered flag" = end of the race for bears: FVG below 50% of range = expected low; then rally to run Tuesday's high.
- 8 possible trades in the sequence — each may be someone's unique model. FOMC/NFP extremely risky: study, don't trade as beginner. Down-close candles support rally (institutional order flow).

## Ep24 Responsibility; where setups form; two entry strategies (nv0ey5UyOmY) 41:51
- [02] Current stage = discovery: backtest only, not even demo trade.
- [07-17] "Study/watch this" ≠ trade advice. Take accountability for your own button pushes; demo/paper only.
- [17-25] NQ example where model DIDN'T form: price traded into FVG below old low at 9:30 (sell stops taken) but NO displacement back above the old low → no FVG → no trade. A valid model keeps you out of bad trades. NFP Friday can be volatile or a dud.
- [30-31] Write a promise: "I will endure losses." Every trade starts as a loss (commission/spread).
- [31-36] WHERE SETUPS FORM (bearish): price runs through relative equal highs → immediately locate the NEAREST SHORT-TERM LOW (the "trigger") → only when displacement takes out that short-term low is there a setup → displacement leg = foundation → find FVG inside it → short. Draw it on a napkin.
- [35-37] SECOND ENTRY STRATEGY: instead of relative equal highs, price trades up INTO an old (HTF) FVG above (bearish) — anywhere inside it; treat the FVG like the liquidity level: then wait for short-term low taken with displacement → FVG → short. Mirror for longs. "That's the two entry strategies for this model."
- [38-41] No setup = no losing trade. Missing a move is a loss too; don't live in losses; condition yourself.

## Ep25 Rebalance of prior day; premium-only entries; stop management (CnTXwAuDi9Y) 58:12
- [07-08] Works in FX too. Bearish OB: HIGH is the most unlikely level to be traded through.
- [09-10] FVG is the easiest thing for a brand-new trader — the focus of this model. OB taught in "Scout Sniper" series.
- [11-14] SEASONAL TENDENCY: last week of April into May → stock indices (ES, NQ, YM, RTY) tend to be weak (not always). Like snow unlikely on July 4th in Maryland.
- [14-17] Narrative: smart money sold to BSL (relative equal highs) → net short → buy back from SSL below relative equal lows (also large funds' stops).
- [19-21] Model scales to daily for swing traders.
- [21-24] LAST 3 DAYS OHLC study (ICT BabyPips 2010). After big down day (Monday), next day may RETRACE TO PREVIOUS DAY'S LOW (Friday's low) to rebalance Monday's range = Judas, then continue down.
- [24-26] Don't pick tops/bottoms; meat is in the middle. Indicators flash oversold → divergence buyers = liquidity.
- [27-32] Bearish order of liquidity: run BSL FIRST (relative equal highs / prior low above) at 9:30, THEN sell-side. If it took the low first then ran up → not bearish.
- [33-36] 8:30 = algo starts seeking liquidity (news embargo lifts), may wait to 9:30 equity open; 8:30–9:30 hour = manipulation window in bearish context; a doji daily candle can hide a full Power of 3 intraday.
- [38-41] HARD RULE: fib the displacement leg (high→low); only SELL in PREMIUM (≥50% of that leg) — an FVG below equilibrium (discount) is NOT a short entry. Mirror: buy only in discount.
- [42-43] Strip 5→4→3→2: found FVG on 2m.
- [43-47] STOP PLACEMENT: initial stop 1–2 ticks above the candle that creates the FVG (candle 1 high in bearish); conservative = above swing high (use micros, $5/pt MES vs $50 ES). Don't trail tight; move stop only after a larger structure shift (next short-term low taken), then above the new swing. Underfunded accounts ($100) = failure.
- [46-48] Asia session: yen, AUD, NZD pairs more movement; 1–5m charts. Algorithm day starts at MIDNIGHT NY (not Wellington).
- [48-50] Limit filled during lunch OK; ideal: delivery into target near noon.
- [52-57] This model = ICT's simplest of 12 models; no need for breakers/mitigation/BISI-SIBI. 3 months backtest + 2–3 months forward test (≈6 months) → your model.

## Ep26 Tape-reading example: counter-bias long (k26euOG6zAk) 14:09
- Counter-daily-bias long after SSL (relative equal lows) taken and price dipped into FVG; target = intraday BSL (bulk of position off there); best case = high of day (doesn't need it).
- Retail sees "bear flag" → targeted. Three intraday drives lower taking yesterday's low with no follow-through = supports long.
- Pyramid: add on bullish OB (use uppermost opening price of the down-close candles; may only touch wick). Stop under low inside lower end of FVG; move to breakeven after expansion; take 4 of 6 off above BSL; remainder stopped at trail.
- "Caffeine bar" = big green displacement candle. People shorting rebalanced 8:30 imbalances are targeted.

## Ep27 Counter-trend ideas (gLK4Qm6jte8) 23:53
- Daily: relative equal highs (12,553) = draw; doesn't need to be reached for a profitable setup toward it.
- Friday: retracement/position squaring before weekend → counter-trend bullish day after bearish week.
- 9:30 manipulation took overnight LONDON LOW → rally; lunch (12:10) creates retracement/high; at 1:30 algo seeks liquidity; buy in DISCOUNT (below equilibrium of AM low→high) inside FVG + OB at ~2:05–2:25 PM → displacement.
- Top-down 4→3→2m; scaled exits above halfway (premium profit scaling). Don't trade on the phone.
- If you want highest probability, trade in sync with early session move (8:30–9:30 window principles); counter-trend allowed for contrarian personalities.
- Positive self-talk annotations → reticular activating system (car-buying analogy); pseudo-experience.

## Ep28 (j0Z2EbuJXGU) 2:36 — SILENT PRESENTATION (no transcript); "study prior to review" (reviewed in Ep29).

## Ep29 Review; SMT; close-proximity entries (QkokVv0owSE) 17:41
- Bullish bias (draw NQ 12,553.25 relative equal highs). Day before Fed chair speech = LOW VOLATILITY / small range day; event days (retail sales 8:30 + Fed 2:00) = volatile — don't trade as learner.
- At 9:30 short-term high taken, decline with NO FVG → not a short. A short FVG below 50% of displacement leg doesn't qualify (premium rule).
- SMT: NQ made lower low vs 10 AM low but ES refused → bullish divergence (SMT = "smart money technique/tool"), confirming existing bullish bias.
- CLOSE PROXIMITY ENTRY: if you miss the exact FVG, entering very close to it is acceptable (8 candles gave chances). Added on secondary FVG after another MSS. ES long 3,994.5/3,996.25 → exit 4,022.5; <2 handles heat.

## Ep30 Fed chair day, PM session (CL94EnGqB4Q) 12:16
- Ahead of 2:00 PM speech: Judas rally fell 1 tick short of AM high; then broke down below NY LUNCH LOWS (12–1) relative equal lows into an imbalance → "rigged": longs stopped/squeezed out before real move.
- RULE: when afternoon continuation higher expected, the LUNCH LOWS often get swept first, then resume (mirror bearish: lunch highs).
- Model did NOT produce a short setup on the sell-off (no qualifying FVG) → keeps you out; real move then gave longs (OB + FVG).
- ~3:00 PM algorithms spool price toward liquidity (12,553.25 hit). 15m OTE + FVG.

## Ep31 ES short toward prior low (OYNpIeu9czw) 9:42
- ICT as "scout" pointing to liquidity (e.g., May 16 low); student = "sniper" finds entry. No trade calls/spoon feeding.
- Not only at the open: can use an FVG later in the session to get involved with a move toward the draw.
- 15m bearish OB (up-close candle before drop) hit → 5m FVG (overshoot allowed in volatility) → 3-candle swing high formed → short at close of that candle; stop above. Moved stop after aggressive break (high volatility = money management). Partial at first objective; limit at prior low. Lunch consolidation; stops ahead of lunch.

## Ep32 Consolidation day / 3–4 PM setup (hzoMJQlEv5M) 19:50
- OUTSIDE DAY = higher high AND lower low than previous day; down-close outside day + falling just short of an old low → next day often choppy.
- Middle of range = ~50% probability either way; trade only per current dealing range.
- CONSOLIDATION DAY profile: initial range forms, price stays inside until 3:00 PM; 3:00–4:00 PM (formerly bond close; equities close/MOC) algo runs one side (e.g., BSL above relative equal highs, squeezing shorts) then returns to the MIDDLE OF THE DAY'S RANGE. Setup: run above BSL → swing low broken + FVG → short → target day's midpoint (partial) / lower.
- If chopped up, wait for 3:00 PM.

## Ep33 Week review (8z6My18WZqA) 16:01
- Waited for a KEY short-term low (39,15.25) to break before engaging (avoid ultra-aggressive breaks of minor lows in volatile markets).
- Break of key level + FVG on 5m (not visible on 15m) = trade; subsequent FVG shorts after each old low broken (sell-side pools).
- "Old support broken returns as resistance" is NOT the logic; the FVG at that location is. Without FVG don't trust the level.
- When in a hurry toward weekly draw, FVG entry may not reach premium of the 15m leg but is premium on the 1m dealing range.
- PM 1:30 → retrace to premium imbalance; after 3:00 PM algorithmic spool into close.
- Son's live account (+300% in 3 weeks; atypical, high leverage — not promised).

## Ep34 Sunday gap / NWOG as dynamic level (t8flQP5jy-Q) 18:36
- Index futures reopen Sunday 6:00 PM NY: the SUNDAY OPENING GAP (Friday close → Sunday open) — plot across the whole week; acts as dynamic support/resistance (above it → support; below → resistance); valuation around it, especially in consolidation/FOMC weeks.
- Perfect delivery: FVG candle low 3,926.75 = later candle high exactly.
- Morning sloppy, afternoon cleaner; target 3,953 (rounded) hit.
- Gaps with missing data tend to get filled (draw up into it).
- FIB ANCHORING (common mistake): for longs measure the IMPULSE leg low → high (in direction of trade) and buy at/below 50% (discount) or in FVG; for shorts measure high → low and sell at/above 50%. Don't use the opposite leg.

## Ep35 SMT at 9:30 after early run (MdYrslpUezU) 16:22
- Daily bearish OB sensitive levels: LOW, OPEN, MEAN THRESHOLD (50%). Price trading into mean threshold of an up-close (bearish OB) candle while bullish = bodes well for continuation through it.
- Midnight small Judas → low of day. Dealing range: most recent short-term low → short-term high (choose the most recent leg); buy in discount FVG.
- SMT setup: compare ES vs NQ LOWS (TradingView compare, plot on LOW): NQ lower low, ES higher low = accumulation ("spring/bomb") → long. SMT divergences appear around 8:30, 9:30 and news; only meaningful WITH bias — otherwise they appear and disappear.
- If big early run before/at 7:00 AM → expect deep retracement and look for SMT around the 9:30 open to set up the next leg.
- Bullish order flow: series of dealing-range lows → discount FVG → rally; down-close candles supporting; don't short into multiple supporting ranges.
- Holiday weekend: Friday before holiday = light volume afternoon (gambler's volume); don't trade the holiday (Memorial Day).

## Ep36 Discount long after sell-side cleared (pWnMpdN_g98) 9:12
- Contract roll: June → September (U) rollover ~ 2nd week of June.
- Hourly dealing range: swing low→high, below equilibrium + FVG = "oversold" without indicators.
- 9:30 sank price taking relative equal lows (SSL), no model short on that drop (rush to clear sell-side), then MSS → FVG → long 4,120 (5 contracts) → partial 3 @4,139.25, final 2 @4,143.75. Stop below swing low.
- If 8:30 news didn't take the lows, deep retracement likely.
- First week of month / NFP week: ICT likes trading done by WEDNESDAY; once satisfied for the week, stop. No clear objective → sit on hands.

## Ep37 Breaker + FVG daily; NFP-week discipline (HuZurY0ghDI) 24:10
- BREAKER (bullish): low, high, lower low (sweep), then break above the high in between → the high/area extended in time; price returns to it. Daily FVG + breaker overlap → rally.
- Bias: from a swing low, each day bullish until the next short-term high (BSL) taken; then retrace a day or two into FVG, then continue.
- NFP Friday: don't speculate as learner; study which liquidity is reached before 8:30 and what happens after (1m/5m). If above FVG high at 8:30 and high untaken → expect attempt at the high.
- WEEKLY DISCIPLINE: stop trading by Wednesday NY session (especially NFP weeks); if nothing from Sunday open to Wednesday NY, don't force. Thursday/Friday of NFP weeks lose precision.
- Day = Power of 3 on lower TF: open, drop into daily FVG low (low of day), rally, close high — "noise" is daily logic on small interval.
- JOURNAL ENTRY: mark OB/FVG, note time from hit to delivery (e.g., 6 min to start, ~20 min to target), position relative to midnight open, session/lunch timing; positive "foresaw it" phrasing; review weekends.
- NY lunch short-term low swept then drift up to take old high (stop run).

## Ep38 Changing bias intraday; lunch rules; multiple entry patterns (36184dDAqtM) 48:06
- Initial draw (4,070) not reached, no setup → no loss. Signs to change gears: multiple lows taken without shorting opportunity, then 15m MSS higher + FVG retrace → new narrative: afternoon run to PREVIOUS DAY'S HIGH.
- FVG need NOT fully rebalance (contrast with Chris Lori "liquidity voids"). Key = where is price drawing.
- Narrative = what price should do, why, and what it will encounter to prove it.
- 15m → 5m: shade the 15m displacement leg & FVG, then drop to 5m (carry HTF context).
- The YouTube model = a SCALPING model (1–5m); for day trading the daily range use 15m & 5m with same entry criteria.
- Bullish day: price near/below MIDNIGHT open → low of day (here ~9:10) → MSS → 15m FVG.
- LUNCH RULES: bullish + morning rally + CONSOLIDATION into lunch → after lunch, sweep lunch lows (sell stops) then rally. If price is RETRACING (not consolidating) into lunch = fast market, "works through lunch" (floor traders stayed) → retracement into discount FVG + short-term low sweep during lunch → buy.
- Dealing range for daily-range trading: once price is above midnight open, use the most recent swing low → swing high (don't refer back below midnight open).
- Management: 10 contracts; half off at prior imbalance/BSL zone (could fail), 3 more, last one; raise stop under FVG; if FVG re-violated → kill trade. Take "lion's portion" of middle of the move.
- SMT for longs: compare LOWS (NQ lower low vs ES higher low in discount FVG) = real accumulation; buy sell stops inside FVG on classic "buy day" (open at midnight, low of day, rally).
- ENTRY PATTERN MENU (bullish): (1) OTE 62–79% of low→high; (2) "TURTLE SOUP": low taken by lower low + OTE; (3) FVG below 50% — buy at top edge, stop below lower low; (4) buy-stop above swing high prior to FVG tag ("buying strength", not preferred).
- Contract roll: switch when next contract open interest > current (barchart).
- Waiting patience before AND during the trade; giving up the AM session is fine.

## Ep39 Large range day; "Caleb's model" (yFpHbBnsK_c) 1:23:06 — KEY SIMPLIFIED MODEL
- [01-07] Pre-market bias + draw (relative equal lows 4,070 → daily FVG); transpose daily levels to hourly; keep annotations simple. Not every relative equal low is a "hit-and-reverse" — narrative decides (here: run through and continue = large range day).
- [08-12] Hourly FVG + bearish OB: bodies held between levels (wicks fine). Power of 3 day: Judas above midnight open into premium → break → attack SSL → hold partial for 3–4 PM delivery into daily FVG.
- [13-16] Bearish: short at/above midnight opening price.
- [16-22] AFTERNOON SESSION RULES: first ask — is daily range expanding higher/lower, reversed in AM (counter-trend PM), or consolidating ahead of big news next day? Bearish: lunch highs get swept (at/after 1:00 the algo reprices to take stops above lunch/short-term highs) then sells. "Large range days can form with a busy lunch."
- [20-22] BEARISH BREAKER defined: price runs a buy-side pool (higher high) then reverses below the short-term low; return to the down-close candle before the run (lowest down-close candle) = short, ONLY with narrative (knowing the draw) — otherwise it's a gamble.
- [24] Algorithmic sell day: no "broken support becomes resistance" retest; either on board or watch it go.
- [25-33] Son Caleb's live account: $2,810 → $18,300 (~4 weeks, ~400%) — atypical; full-time coaching. One-trick pony model for a short attention span; index futures (no FX spread issues).
- [33-38] TIME FIRST: time of day, day of week, week of month, month of year, seasonals encoded. Price levels useless until time is considered; time useless unless price is at a key PD array. "Macros" = short instructions (seek level, move to premium/discount, consolidate).
- [43-44] Manual intervention (FOMC/rate) can remove normal daily-range "boundaries" (Pac-Man maze analogy). Use economic calendar: medium/high impact news days to engage; no news → practice, lower risk.
- [44-50] CALEB'S MODEL (time windows): 8:30, 9:30, 1:30 (+ 3:00–4:00 MOC macro). At 8:30 on bearish day: price above midnight open, runs a short-term high (BSL) → short-term low broken + FVG → short on retrace → aim at SSL; TAKE 5 POINTS (ES) and get out. 5 pts = minimum threshold (less = commissions kill you). Later: partial at 5, hold remainder for liquidity pool.
- [53-56] 1 ES contract × 5 pts = $250/day → 25 pts/week = $1,250/week. Low-hanging fruit (like 25 pips/week on BabyPips; reach and stop).
- [59-61] 9:30 setup: opening drop, then rally into FVG + clear 4,105 BSL → real move lower.
- [63-68] Trade mgmt: partial, stop just better than breakeven; when price traded ABOVE a bearish OB (up-close candle) after multiple SSL levels taken with little movement → institutional order flow broken → take 3 contracts off; remaining stopped above breakeven. "Stop loss is paid to do its job."
- [68-70] Session rules for Caleb: ONE live trade in AM (8:30 OR 9:30); if loss at 8:30 may try 9:30; if AM profitable → PM on demo only; if AM missed/lost → may trade PM (1:30). Discipline over greed; contentment.
- [72-73] 1:30 PM: return to bearish breaker, displacement, relative equal lows broken → FVG short → 5 pts.
- Money management lesson promised next.

## Ep40 Daily bias rules; news-driven FX; risk-on/off intermarket (koN1ge8bewI) 48:05
- [04-06] Daily swing high at an old high (3-bar; not Williams 5-bar fractal) → expect lower next day; daily bullish OB (down-close candle open) may impede the decline (mean threshold).
- [08-11] FX: trade only HIGH (red) or MEDIUM (orange) impact news, not yellow. NY killzone 7–10 AM. Pre-news run builds premium/takes BSL (manipulation). Conservative: wait for news release, then displacement + MSS + FVG. Pre-news FVG entry riskier.
- [13-16] Elongated one-sided imbalance → expect rebalance; stop above upper FVG. Pip risk scalable in FX (position size).
- [15-17] Fib the displacement leg; sell only ≥50% (premium) — entry range e.g. 1.2944–1.2947.
- [17-18] LONDON CLOSE 10:00–11:00 AM NY = profit-taking hour: have ~80% of position off; opposite end of daily range often forms 10–11 (crude oil inventory days CAD: 10–noon).
- [19-28] DAILY BIAS RULES (ICT simplification): (1) every-day bias is unrealistic — don't need it daily. (2) Determine likely WEEKLY EXPANSION: weekly chart — is price drawn to an old high, an old low, an FVG above, or an FVG below? (or no data → lackluster). Not predicting weekly close/range, just direction of the volume/"action". (3) Top-down weekly → daily → 4H → 1H → 15m → 5m, then 5/4/3/2/1m for the FVG. (4) Focus ONLY on days with HIGH or MEDIUM impact news for your market, during killzones; setups originate around those events. "Plan your trade, trade your plan."
- [28-31] The every-day trader has more losses; best setups occur when calendar events are in play — journaling proves it.
- [31-35] FOMC-like whipsaw both sides = ignore wicks; use the real range. FVG must be ABOVE 50% to count as premium (FVG overlapping equilibrium not ideal).
- [35-37] LONDON creates the high or low of the day ~70% of the time if directional bias correct (e.g., bullish: low of day in London, NY retraces into OB/FVG). Buying before 9:30 fine if setup there (early setup).
- [37-41] Nested hierarchy: HTF discount → LTF discount → OB+FVG; targets: BSL, low of hourly FVG, high of hourly FVG (three targets).
- [41-45] RISK-ON/RISK-OFF: USDCAD lower (news) = dollar weak = risk-on → ES higher. Use the market with the news driver to frame bias for others. 10-second chart for ICT's own pyramid entries.
- [46-49] FX SMT pair selection: if news is on EUR but GBPUSD fails to make lower low while EURUSD does (risk-on), buy the stronger (GBPUSD); AUD vs NZD similarly. Relative strength via correlated pairs.
- Money management lesson = Ep41 (final).

## Ep41 FINAL: Risk management & stop management (2XhDi5GoNUI) 50:08
- [01-06] Expectation (3,805) failed around Fed chair 10 AM; took +2 scratch; after a failed expectation on a high-impact event, step away; no new positions held into lunch.
- [05-08] Larger FVG overrun into deeper FVG; low of session at 1:00 (end of lunch) after closing FVG; PM session 1:30–4:00 (1:30 cleaner).
- [11-12] An FVG formed WITHOUT displacement below the short-term low = not tradable.
- [16-18] "FLAGSHIP / GOLD STANDARD" ICT pattern: FVG + ORDER BLOCK + OTE (62–79% retracement, below equilibrium) after MSS.
- [18-21] WORKED EXAMPLE: limit buy 3,754.75 (¼ pt under candle low); stop 3,745.75 (low) = 9 pts risk; target candle high 3,780.25 = 25.5 pts → ~2.8R ("better than 2.5R").
- [21-26] POSITION SIZING: $10,000 × 1% = $100 risk. $100 / 9 pts = $11.1 per point. ES mini $50/pt → can't. MES micro $5/pt → floor(11.1/5) = 2 micros → actual risk $90; reward 25.5 × $10 = $255 ≈ 2.55% (ICT said ~2¼%). Ignore commissions in sizing (treat as tax). Use free lot-size calculators.
- [26-30] 1%/day compounding ≈ 22%/month (20 trading days). Pros consider 12–15%/yr stellar, 20%+ blockbuster. 1%/day is unrealistic for new students; average (e.g., one 5% trade/week).
- [31-32] Two orders: first exits at first target, second at bigger target (3,805.5) → ~6.75% day hypothetically.
- [32-36] DRAWDOWN PROTOCOL: after a loss at 1% → next trade risk 0.5%; must recover 50% of the loss before returning to full 1%. If 0.5% trade also loses → next 0.25% (lowest). Three straight losses = only −1.75% total. Never double up (revenge) → 10% drawdown spiral.
- [34-36] Funded accounts: learn skill set, aim 10–15%/month, then stop; don't push.
- [36-40] Drawdown = a loan you'll collect interest on; long-term view. Losses = tax on success.
- [42-43] ALWAYS a hard stop. "I know when I'll get out" = you don't have it together.
- [43-45] If you lost 2% → next trade 1%.
- [44-46] Don't escalate risk to chase R multiples (3% × 5R fantasy).
- [46-49] STOP MANAGEMENT RULE: range = entry → target. When price moves 50% of that range in your favor → trim stop by 25% (reduce initial risk distance by a quarter). When price reaches 75% of the range → stop to BREAKEVEN. Meanwhile watch: down-close candles supporting, runs of short-term lows with energy, FVG re-accumulation.
- [49-50] "Competition-level" leverage = 3–4.5% (ICT, not for students): take partial at a static number (e.g., 15–20 points).
- [50-51] 6 months → see things; 1 year → understand. Model repeats more than it fails.
