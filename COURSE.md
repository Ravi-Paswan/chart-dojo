# Chart Dojo Pro — course content (readable export)

Generated from `content/course/*.json` (the main course, one lesson per episode) and `content/units/*.json` (the Topics library) by `scripts/build.py`. Edit the JSON, not this file. Correct answers are listed first; the app shuffles them.

# Part 1 — The course, episode by episode

## Unit 01 — Episodes 1–5: Foundations
*What the model is, the elements of a setup, the shift and displacement*

### 🧭 What the mentorship is (and isn't)  `ep01`
Sources: [Ep 1 · 1:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=60s), [Ep 1 · 3:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=180s), [Ep 1 · 7:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=420s), [Ep 1 · 27:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=1620s)

**Goals:** Know the scope of the 2022 model; Set a realistic first-year goal

**One stripped-down model**

The 2022 mentorship leaves most of the ICT 'candy store' out. You learn **one** framework: where price is likely to go (**liquidity**), **when** to look (time windows) and **one** entry (a **fair value gap** after a market structure shift).

It's taught on **index futures** (ES, NQ), and the same logic is shown on forex.

**Yearner, learner, earner**

Wanting results is the *yearner* stage. The *learner* backtests and journals. The *earner* trades on their own, without signals or a teacher's calls. Don't become codependent on the instructor.

**One good setup a week**

You don't need a trade every day. **One good setup a week** is a realistic target while learning. Consistency matters more than perfection.

**Demo first**

Start on **paper or demo**. Use TradingView for charts; small accounts use **micro** contracts. Keep charts simple: mark where buy-side and sell-side liquidity sit, do the homework, backtest and journal.

**Rules:**
- Learn on demo first
- Think in one repeatable setup
- Aim for one quality setup a week

**Common mistakes:**
- Expecting a setup every session
- Relying on someone else's calls

1. What is the core idea the 2022 mentorship teaches?
   - ✅ One repeatable model built on liquidity, time and a fair value gap entry
   - Dozens of patterns to pick from each day
   - Indicator crossovers with ICT names
   - *Why:* ICT strips everything down to one model so a beginner can find the same setup again and again. ([Ep 1 · 3:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=180s))

2. A realistic early target for setups is…
   - ✅ About one good setup a week
   - Five trades a day
   - One trade every session without exception
   - *Why:* ICT says a trained trader should find at least one good setup a week — consistency, not volume. ([Ep 1 · 27:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=1620s))

3. Which instruments are the main teaching vehicle?
   - ✅ Index futures like ES and NQ
   - Only crypto
   - Only individual stocks
   - *Why:* The mentorship is predominantly index futures, with forex examples showing the same logic. ([Ep 2 · 1:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=60s))


### 🧩 Elements to a trade setup  `ep02`
Sources: [Ep 2 · 13:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=780s), [Ep 2 · 14:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=840s), [Ep 2 · 16:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=960s), [Ep 2 · 17:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1020s), [Ep 2 · 22:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1320s), [Ep 2 · 24:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1440s), [Ep 2 · 26:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1560s), [Ep 2 · 29:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1740s), [Ep 2 · 35:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2100s), [Ep 2 · 45:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2700s), [Ep 2 · 48:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2880s)

**Goals:** Frame the week before you look for a trade; Read the setup in order: liquidity run, break, gap, entry, target

**Start with the week**

Before the week opens, ask one question: is the **weekly candle** more likely to expand **higher or lower**? You're not predicting the close, only which side the range grows.

What feeds the answer: **seasonal tendencies**, **interest rates**, **earnings season** and the tone of the **daily chart**.

**The daily chart does the heavy lifting**

Most of your analysis belongs on the **daily** chart. That's where the **draw on liquidity** usually shows up, and every day's candle gives you **feedback** on the weekly idea: is it expanding the way you expected?

**Where the stops sit**  _(worked example: `liqZones`)_

Price is drawn, like a paper clip to a magnet, to one of two things: **liquidity** or an **imbalance**.

- **Buy stops** rest above old highs.
- **Sell stops** rest below old lows.

Relative equal highs look like resistance to retail traders. Here they're a **pool of buy stops** waiting to be run.

**Expect the stop hunt**

Before a **significant move lower**, anticipate a run on **buy stops**: a short-term high taken out first. Before a strong rally, expect a short-term low taken and **sell stops** run.

When those buy stops trigger they become market buy orders, the counterparty smart money needs to sell short at a high price.

**The imbalance**  _(worked example: `fvgTap`)_

A single candle moves so fast that the **previous candle's high** and the **next candle's low** don't overlap (in a rally). Price was only delivered on one side: that's inefficient.

ICT calls it a **fair value gap**. In a move down, mark **candle 1's low** and **candle 3's high**.

**Drop to 1, 2 or 3 minutes**

After the run on buy stops, let price form a **short-term low**. When that low **breaks**, look for the gap on the **1, 2 or 3 minute** chart. Those timeframes show index imbalances best.

Sell as price trades **back up into the gap**. Don't wait for confirmation: once the next low is taken, you're chasing.

**Premium and discount**  _(worked example: `pdMC`)_

Put a fib on the range from low to high. The **50%** level splits it:

- Above 50%: **premium** (expensive).
- Below 50%: **discount** (cheap).

Short from a premium. Once the algorithm is in a sell program and reprices toward a discount, a rush of buyers doesn't stop it; they get squeezed.

**The whole sequence**

1. Know which way you expect the **weekly** range to expand.
2. Wait for a **run on liquidity** the *other* way (bearish week: a run up through an old high).
3. A **short-term low breaks** on a lower timeframe.
4. A **fair value gap** forms: that's the trigger.
5. **Split the range** at 50% and sell in the premium.
6. Target the **nearest** old low or imbalance. Take the low-hanging fruit.

**Rules:**
- Weekly direction first, then the daily draw
- Bearish: buy stops run → short-term low breaks → FVG → sell into it
- Short in premium, target the nearest opposing liquidity

**Common mistakes:**
- Treating relative equal highs as resistance
- Waiting for 'confirmation' after the gap and chasing
- Aiming for the lowest low instead of the nearest target

**Drills:** `liqZones`, `sweepTap`, `fvgTap`, `pdMC`, `checklistOrder`

1. What are you trying to determine with weekly bias?
   - ✅ Whether the weekly candle is likely to expand higher or lower
   - The exact weekly close
   - The weekly high and low to the tick
   - *Why:* You're not predicting the close — just the likely expansion. ([Ep 2 · 13:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=780s))

2. Price is drawn to one of two things. Which?
   - ✅ Liquidity (stops) or an imbalance
   - Moving averages or trendlines
   - Round numbers or news
   - *Why:* ICT: it's drawing to stops (liquidity) or running to an imbalance. ([Ep 2 · 17:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1020s))

3. Retail traders see relative equal highs as resistance. This model sees them as…
   - ✅ A pool of buy stops likely to be run
   - A place to buy
   - Meaningless
   - *Why:* The books say put stops above resistance; those stops are liquidity. ([Ep 2 · 24:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1440s))

4. Before a significant move lower, what should you anticipate?
   - ✅ A stop hunt above a short-term high (buy stops)
   - A gap down at the open
   - A long consolidation
   - *Why:* ICT's note: anytime a significant move lower is expected, anticipate a raid on buy stops first. ([Ep 2 · 22:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1320s))

5. When buy stops above a high are triggered they become…
   - ✅ Market buy orders that smart money can sell into
   - Limit sell orders
   - Cancelled orders
   - *Why:* Triggered buy stops flood the market with buyers at a high price — the counterparty for shorts. ([Ep 2 · 22:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1320s))

6. Which three candles mark a bearish fair value gap?
   - ✅ Candle 1's low down to candle 3's high
   - Candle 2's high down to its low
   - Candle 1's high down to candle 3's low
   - *Why:* In the down move, candle one's low and candle three's high don't overlap; that gap is the FVG you sell into. ([Ep 2 · 29:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1740s))

7. Price is above the 50% level of the current range. It is in…
   - ✅ Premium
   - Discount
   - Equilibrium
   - *Why:* Above 50% is premium — expensive relative to the range. ([Ep 2 · 35:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2100s))

8. Which target comes first under the model?
   - ✅ The nearest opposing liquidity — low-hanging fruit
   - The lowest low of the year
   - Wherever you feel like
   - *Why:* Don't get fancy — take the closest target and let the market go further without you. ([Ep 2 · 48:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2880s))


### 🔀 Internal range liquidity and the market structure shift  `ep03`
Sources: [Ep 3 · 3:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=180s), [Ep 3 · 10:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=600s), [Ep 3 · 19:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1140s), [Ep 3 · 24:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1440s), [Ep 3 · 33:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1980s), [Ep 3 · 38:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2280s), [Ep 3 · 41:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2460s), [Ep 3 · 44:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2640s)

**Goals:** Tell a real market structure shift from noise; Use internal range liquidity and the two-gap rule

**Shift needs liquidity first**  _(worked example: `mssTap`)_

A break of a short-term high or low only means something if price **first ran liquidity** the other way.

Bullish: price trades down into **sell stops** (below an old low, a double bottom, or whatever retail calls support), *then* breaks a short-term high. That's a **market structure shift (MSS)**. A break in the bigger context is a structure *break*; intraday ICT calls it a *shift*.

**Anticipate it, don't force it**

When price runs relative equal highs or dives into sell-side, you **anticipate** a shift. You don't need to know yet whether it's a buy.

The shift candle **doesn't have to close** beyond the short-term swing. Once it closes, watch the next candle: does it leave a **fair value gap**? Enter when a later candle dips back into the gap, and target the buy stops above.

**What happens in the gap**

When price trades back into the gap, fast algorithms are throwing orders in, but that volume isn't what moves price. The algorithm that **offers** price keeps repricing higher. Limit orders may not fill; market orders get slippage.

**Order block: a change in delivery**  _(worked example: `obTap`)_

ICT's definition: an **order block** is a **change in the state of delivery**. The best ones come with a **gap** and **liquidity already taken**. A run of consecutive candles can be one order block; extend it forward in time.

**Two gaps**  _(worked example: `twoFvgMC`)_

If there are two gaps, let price trade into the **far** one and sacrifice the better entry. If price comes back into the **near** gap, enter there and don't expect the far one to be revisited.

**Annotate every study chart**

In the empty space on each chart, write:

- how long from the **shift** to the **gap fill**,
- how long from **entry to target**,
- how much **drawdown** you'd have taken.

Those numbers build realistic expectations.

**Rules:**
- A shift counts only after liquidity is taken
- Enter on the retrace into the gap after the shift
- Two gaps: enter on the near one, stop beyond the far one

**Common mistakes:**
- Calling every swing break a shift
- Trying to get in before the shift forms

**Drills:** `mssTap`, `mssValidMC`, `obTap`, `twoFvgMC`, `irlErlTap`

1. Why is breaking a short-term high significant in a bullish MSS?
   - ✅ Only because sell-side liquidity was taken just before
   - Because any break is bullish
   - Because it shows buying pressure
   - *Why:* ICT: the break is significant only on the basis that liquidity was taken out first. ([Ep 3 · 10:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=600s))

2. Which term does this playlist use for the intraday structural change?
   - ✅ Market structure shift (MSS)
   - Change of character (CHoCH)
   - Wyckoff spring
   - *Why:* ICT chose 'shift' for intraday and reserves 'break' for more context; CHoCH isn't used here. ([Ep 3 · 3:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=180s))

3. ICT's own definition of an order block is…
   - ✅ A change in the state of delivery
   - The last opposite candle before a move
   - A supply/demand zone
   - *Why:* He says plainly: it is a change in the state of delivery. ([Ep 3 · 24:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1440s))

4. Targeting an opposing FVG while short, which edge is the first objective?
   - ✅ The near edge (its high)
   - The far edge (its low)
   - Its middle only
   - *Why:* The candle low that marks the high end of the gap was the first objective inside it. ([Ep 3 · 19:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1140s))

5. London session in New York time is…
   - ✅ 2:00–5:00 AM
   - 7:00–10:00 AM
   - 8:30–11:00 AM
   - *Why:* He gives London 2–5 AM NY time and New York 7–10 AM, Asia 7–9 PM. ([Ep 3 · 33:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1980s))

6. Ep 3 asks you to note how much drawdown a setup would have put on your position. Why?
   - ✅ So you know what heat to expect before it reaches target
   - So you can avoid every setup with drawdown
   - Because drawdown decides the bias
   - *Why:* Recording duration, distance and drawdown builds realistic expectations for holding real trades. ([Ep 3 · 38:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2280s))


### 🧪 Worked examples: no gap, no trade  `ep04`
Sources: [Ep 4 · 1:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=60s), [Ep 4 · 4:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=240s), [Ep 4 · 5:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=300s)

**Goals:** Apply the gap rule strictly; Log the right numbers for each example

**An ES example**

ES on a 2-minute chart. Put a fib on the range: 50% is **equilibrium**. Price runs the highs into a premium.

The **first** break lower leaves **no fair value gap**, so there's no trade. A later break **does** leave a gap: short into it and target the old low or imbalance below equilibrium.

**8:30 starts the hunt**

On index futures the search starts at **8:30 AM** New York. Before that, you're marking levels, not trading.

**Rules are specific**  _(worked example: `validSetupMC`)_

In the NQ example, relative equal highs get run and price breaks lower, but **without a gap**. It doesn't meet the criteria, so you wait. **No FVG, no trade.**

**Log it**

For every example you study, write the entry and exit, the time from the shift to the retrace into the gap, the time from entry to target, and the **heat** (drawdown) taken.

**Rules:**
- No FVG, no trade
- Start the hunt at 8:30 AM

**Common mistakes:**
- Taking the first break even though it left no gap

**Drills:** `validSetupMC`, `journalTemplate`

1. Price ran the highs and broke lower, but no FVG formed. Trade?
   - ✅ No — no FVG, no trade
   - Yes, at market
   - Yes, with double size
   - *Why:* Rules are specific: without the gap it doesn't meet the criteria. ([Ep 4 · 1:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=60s))

2. Which of these does ICT want logged for each backtested example?
   - ✅ Time to retrace, time to target and the heat taken
   - Only the P&L
   - Only the date
   - *Why:* In Ep 4 he asks how long it took to reach the FVG and the target, and how much heat you'd weather. ([Ep 4 · 5:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=300s))


### 🐘 Intraday order flow and the daily range  `ep05`
Sources: [Ep 5 · 9:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=540s), [Ep 5 · 10:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=600s), [Ep 5 · 14:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=840s), [Ep 5 · 17:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1020s), [Ep 5 · 18:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1080s), [Ep 5 · 20:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1200s), [Ep 5 · 26:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1560s), [Ep 5 · 27:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1620s), [Ep 5 · 32:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1920s), [Ep 5 · 45:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=2700s)

**Goals:** Find the morning swing to hunt; Recognise displacement and the 1:30 PM setup

**Don't trade lunch**

No new trades from **12:00 to 1:00 PM** New York. Everything in this model runs on **New York local time**.

**The morning swing**  _(worked example: `threeDrivesTap`)_

Before **8:30 AM**, find the most **obvious swing high or low** on the 15-minute chart. Then drop to the **5-minute** for the entry.

Watch for three pushes into the old high (ICT's 'three little Indians'). The third doesn't have to take the high: buy stops are being hit in stages, so liquidity is already being taken. If price just keeps rising steadily without those pushes, expect the high to be run.

**Displacement**  _(worked example: `dispZones`)_

ICT's picture: an **elephant falling into a kiddie pool**. A huge splash. You want a big, energetic candle, not slow, overlapping ones. After displacement, look for the gap.

**The afternoon: 1:30 PM**

After **1:30 PM**, mark the first swing high and low of any importance. It's the same as the morning: look for a stop hunt.

Bullish: the **lunch lows** (sell stops) get violated, and that stop hunt is enough to start a buy program. The algorithm keeps offering higher prices, regardless of volume. Buy and hold for the close.

**No sweep? Look for displacement**

If the afternoon never trades below the swing low, look for a **sudden displacement higher** instead, then buy the retrace into its gap.

**One real move is enough**

Look for the **real** move in the morning and the **real** move in the afternoon. If you caught the morning one, don't trade the afternoon: practise it on demo.

**Rules:**
- No new trades 12–1 PM
- Hunt the obvious swing before 8:30
- Displacement must be energetic
- Morning winner → afternoon on demo

**Common mistakes:**
- Treating slow, overlapping candles as displacement
- Giving back a morning win in the afternoon

**Drills:** `dispZones`, `threeDrivesTap`, `swingTap`, `sessionMC`

1. Which clock do the model's time windows use?
   - ✅ New York local time
   - Your local time
   - London time
   - *Why:* ICT repeats this constantly: set TradingView to New York or nothing lines up. ([Ep 5 · 9:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=540s))

2. ICT's analogy for displacement is…
   - ✅ An elephant falling into a kiddie pool
   - A paint roller
   - A bus timetable
   - *Why:* The water is obviously displaced — the move should be just as obvious. ([Ep 5 · 18:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1080s))

3. Price took liquidity, then drifted slowly through a low with small overlapping candles. What do you have?
   - ✅ No displacement — no setup yet
   - A strong short signal
   - A guaranteed reversal
   - *Why:* A weak, anemic move isn't displacement; wait for energy. ([Ep 5 · 20:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1200s))

4. Three successively higher swing highs into an old high. Must the third take the old high?
   - ✅ No — liquidity is already being taken in stages
   - Yes, always
   - Only on Fridays
   - *Why:* ICT says you don't need the third high to take out the old high; it's already running liquidity. ([Ep 5 · 17:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1020s))

5. Which window is 'no trade' for new positions?
   - ✅ 12:00–13:00 NY (lunch)
   - 8:30–9:30 NY
   - 14:00–15:00 NY
   - *Why:* Noon to one is a no-trade period — don't trade it, not even demo. ([Ep 5 · 10:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=600s))

6. When does ICT prefer to start looking for afternoon trades?
   - ✅ About 1:30 PM
   - 12:15 PM
   - 3:55 PM
   - *Why:* He prefers 1:30 after lunch — cleaner, and an algorithmic macro runs then. ([Ep 5 · 32:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1920s))

7. You hit a strong winner in the morning. ICT's rule for the afternoon?
   - ✅ Paper/demo only — don't give it back
   - Trade bigger while you're hot
   - Trade every window
   - *Why:* If you get one in the morning, don't trade the afternoon live; go to demo. ([Ep 5 · 45:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=2700s))


## Unit 02 — Episodes 6–10: Order flow, bias and Power of 3
*Smart money narrative, daily bias, forex, Power of 3 and news*

### 🎯 Market efficiency and institutional order flow  `ep06`
Sources: [Ep 6 · 3:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=180s), [Ep 6 · 7:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=420s), [Ep 6 · 11:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=660s), [Ep 6 · 13:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=780s), [Ep 6 · 15:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=900s), [Ep 6 · 17:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1020s), [Ep 6 · 20:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1200s), [Ep 6 · 22:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1320s), [Ep 6 · 33:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1980s), [Ep 6 · 41:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2460s), [Ep 6 · 45:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2700s)

**Goals:** Read the day the way smart money does; Draw the gap precisely and manage the trade with IRL and ERL

**What smart money asks**

Smart money looks at **liquidity** and the **narrative**: is the market bullish or bearish, and will today's range go lower first to sucker traders short and run sell stops, so longs can be bought before a rally into the afternoon or close?

They use the uninformed, speculative money (and the liquidity it leaves) as their counterparty. **Time** of day matters more than any indicator.

**The bearish gap, drawn right**  _(worked example: `fvgTap`)_

Three candles. In a bearish gap, the top is **candle 1's low** and the bottom is **candle 3's high**.

The easiest entry is a **limit order just above candle 3's high**. The stop goes above **candle 2's high**, or above **candle 1's high** if you're still learning and want more room. Bullish is the mirror: bottom = candle 1's high, top = candle 3's low.

**Why gaps get revisited**

In the gap price was offered on one side only. ICT's picture: rolling paint fast in one direction leaves **porous patches**, so you roll back over them. The best bearish gaps form **after a run into buy-side liquidity**.

**A real bearish shift**

Price runs above an old high, then **displaces** lower with energy, preferably **closing** below the short-term low. A wick poking through isn't convincing. The entry gap lives **inside that displacement leg**.

**At 8:30: mark the level**

At **8:30 AM** draw a vertical line, look left and mark the **first swing high** you see: that's your buy-side liquidity. When price trades into that area, drop to the 5-minute, then the 1, 2 and 3-minute for the gap.

The first run at the **9:30** equities open is often **opposite** to the real move.

**Partials and the final target**  _(worked example: `irlErlTap`)_

With two contracts: take one off at the **50%** level and the other at the **sell-side** target.

- **Internal range liquidity** (a gap inside the range): partials.
- **External range liquidity** (stops beyond the range): close the trade.

Don't trail the stop until a significant, **intermediate-term** low is taken.

**Rules:**
- Bearish gap: candle 1 low → candle 3 high; limit just above candle 3
- The gap must be inside the displacement leg after a liquidity run
- Partials at internal range liquidity, exit at external

**Common mistakes:**
- Accepting a wick-through as a shift
- Trailing the stop before an intermediate-term low breaks

**Drills:** `fvgTap`, `fvgTap`, `mssTap`, `irlErlTap`, `fvgEdgesMC`

1. For a bearish FVG, the TOP of the gap is…
   - ✅ Candle 1's low
   - Candle 1's high
   - Candle 3's low
   - *Why:* Bearish: the upper end is candle one's low, the lower end is candle three's high. ([Ep 6 · 17:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1020s))

2. For a bullish FVG, the BOTTOM of the gap is…
   - ✅ Candle 1's high
   - Candle 3's high
   - Candle 2's open
   - *Why:* Bullish: candle one's high is the low of the gap; candle three's low is the high. ([Ep 6 · 22:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1320s))

3. ICT's analogy for why gaps get revisited is…
   - ✅ A paint roller leaving porous patches
   - A rubber band snapping back
   - A magnet losing power
   - *Why:* Rolling fast one way leaves pockets; you roll back to deposit paint evenly. ([Ep 6 · 13:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=780s))

4. Where are the 'optimal' bearish FVGs found?
   - ✅ After a run into buy-side liquidity
   - Anywhere in a downtrend
   - At the session open only
   - *Why:* He says optimal formations come after a run above an old high (buy-side). ([Ep 6 · 15:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=900s))

5. A bearish MSS needs price to…
   - ✅ Run above an old high, then break the short-term low with energy
   - Make one red candle
   - Touch a trendline
   - *Why:* Run buy stops, then displace below the short-term low. ([Ep 6 · 20:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1200s))

6. The bearish limit entry in the FVG is typically placed at…
   - ✅ Just above candle 3's high (the near edge)
   - Candle 1's high
   - The day's high
   - *Why:* Easiest entry: trading just above candle three's high. ([Ep 6 · 17:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1020s))

7. The first run at the 9:30 equities open is often…
   - ✅ Opposite to the real move of the day
   - The real move every time
   - Irrelevant
   - *Why:* Usually, not always, the first run at 9:30 is opposite to the real move. ([Ep 6 · 33:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1980s))

8. A sensible way to manage a short using both?
   - ✅ Partial at the internal FVG, final at the external sell stops
   - Final at the internal FVG, ignore external
   - Exit at breakeven always
   - *Why:* His Ep 6 trade took a partial at the discount FVG and the rest below the equal lows. ([Ep 6 · 45:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2700s))


### 🧱 Daily bias and consolidation hurdles  `ep07`
Sources: [Ep 7 · 3:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=180s), [Ep 7 · 5:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=300s), [Ep 7 · 7:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=420s), [Ep 7 · 10:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=600s), [Ep 7 · 14:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=840s), [Ep 7 · 21:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1260s), [Ep 7 · 23:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1380s), [Ep 7 · 25:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1500s), [Ep 7 · 29:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1740s)

**Goals:** Hold a daily bias until the draw is reached; Use the sister indices as a tell

**Bias after the daily gap fills**

The daily chart breaks lower and trades back up into its gap. Until price reaches the **sell-side** below, you expect lower prices: **bias bearish**. Not every day closes down, but you hunt intraday with that in mind.

Going **counter-trend**? Dial the leverage back.

**When bias gets hard**  _(worked example: `standAsideMC`)_

Once sell-side is taken and price hangs around **equilibrium**, bias becomes very hard to read. Drop to the intraday charts and simply trade the **liquidity pools**: run old highs, run old lows. Be nimble, take precise exits and don't overstay.

**Risk while learning**

ICT risks more than a learner should. Students should stay **under 1%** per trade, around **0.5% or 0.25%**, and on demo, indifferent to the result.

**Use the sister index**

ES, NQ and the Dow move in **tandem**. In ICT's example the NQ showed no gap on the 2-minute, but ES showed the shift, so he used ES's timing to go long NQ.

**A crack in correlation**  _(worked example: `smtMC`)_

At an old low, NQ and ES make new lows but the **Dow refuses**. That crack hints at **accumulation of longs**, but only matters if you were already looking to buy. By itself it means nothing.

The mirror tips a short: NQ and ES make higher highs, the Dow doesn't.

**Turtle soup and macros**

**Turtle soup** is ICT's name for a fake break of an old low (to buy) or an old high (to sell).

A **macro** is something inside the algorithm that enables or prevents the delivery of price at a given time. Algorithms run on **time first, then price**.

**Rules:**
- Hold the daily bias until the draw is reached
- Around equilibrium: trade intraday pools, be nimble
- SMT only confirms an existing idea

**Common mistakes:**
- Dropping the bias after one up-close day
- Trading divergence on its own

**Drills:** `dailyBiasMC`, `standAsideMC`, `tandemMC`, `smtMC`

1. How long do you hold a daily bias?
   - ✅ Until the draw on liquidity is reached (or clearly invalidated)
   - One day only
   - Forever
   - *Why:* Until it gets that high or low, you stay with that bias. ([Ep 7 · 7:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=420s))

2. ES shows MSS + FVG; NQ shows no FVG but is turning at the same time. What did ICT do?
   - ✅ Used ES's timing to enter NQ
   - Skipped NQ forever
   - Shorted NQ
   - *Why:* He used the S&P setup as his 'indicator' for the Nasdaq long. ([Ep 7 · 21:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1260s))

3. Should you trade SMT divergence by itself?
   - ✅ No — it confirms an idea you already had
   - Yes, it's a complete system
   - Only on the 1m
   - *Why:* By itself it doesn't mean anything; he blew accounts trading it alone in the '90s. ([Ep 7 · 26:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1560s))

4. What is 'turtle soup' in ICT's terms?
   - ✅ A fake break of an old low (to buy) or old high (to sell)
   - A gap fill
   - A moving-average bounce
   - *Why:* A fake break below an old low and rally, or above an old high and drop. ([Ep 7 · 25:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1500s))

5. Price has taken the daily sell-side and is hanging around equilibrium. How should you trade?
   - ✅ Trade intraday liquidity pools, nimbly, with precise exits
   - Hold for a new daily trend
   - Add to the original bearish position
   - *Why:* Ep 7: around equilibrium bias is hard to read, so trade the runs on old highs and lows and take precise exits. ([Ep 7 · 10:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=600s))


### 💱 Institutional order flow in forex  `ep08`
Sources: [Ep 8 · 5:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=300s), [Ep 8 · 8:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=480s), [Ep 8 · 10:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=600s), [Ep 8 · 12:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=720s)

**Goals:** Apply the same model to a currency pair; Project a target when there is no old high

**Same model, different market**

EUR/JPY daily: relative equal lows swept, two upside shifts, a retrace into the gap, then a draw toward the old high. The draw doesn't have to be hit; enough range from the open is enough.

**Forex kill zones**  _(worked example: `killzoneMC`)_

In New York time: **London 2:00–5:00 AM** and **New York 7:00–10:00 AM**. Mark midnight. Work top-down 15 → 5 → 3 → 1 minute inside the leg.

**How far can it go?**  _(worked example: `projectionMC`)_

In an expansion there's no range to trade inside and no old high nearby. Anchor a fib on the **previous swing**, from the low to the high that starts the trend out of consolidation. The target is the **−1 standard deviation**.

**Check the components**

For a cross like EUR/JPY, check the two currencies separately (euro futures vs yen). One strong, one weak gives you the bias.

**Rules:**
- FX kill zones: London 2–5 AM, NY 7–10 AM
- No old level? Project −1 standard deviation from the prior swing

**Common mistakes:**
- Looking for an old high when price is in open expansion

**Drills:** `projectionMC`, `killzoneMC`, `pairPickMC`

1. When are standard-deviation projections most useful?
   - ✅ When price is expanding and there's no obvious old high/low to target
   - Always, instead of liquidity
   - Never
   - *Why:* In Ep 8 he used −1 SD when there was no old high nearby. ([Ep 8 · 8:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=480s))

2. The forex New York killzone is…
   - ✅ 7:00–10:00 AM NY
   - 8:30–11:00 AM NY
   - 2:00–5:00 AM NY
   - *Why:* FX NY is 7–10; index futures use 8:30–11. ([Ep 17 · 11:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=660s))

3. In an expansion with no old high to aim for, Ep 8 targets…
   - ✅ The −1 standard deviation of the prior swing
   - The 50% of the day
   - The nearest round number
   - *Why:* Anchor a fib on the swing that starts the trend and use the −1 projection. ([Ep 8 · 8:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=480s))


### 🔱 Power of 3 and the New York PM session  `ep09`
Sources: [Ep 9 · 2:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=120s), [Ep 9 · 3:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=180s), [Ep 9 · 5:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=300s), [Ep 9 · 7:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=420s), [Ep 9 · 11:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=660s), [Ep 9 · 15:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=900s), [Ep 9 · 18:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=1080s), [Ep 9 · 25:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=1500s)

**Goals:** Describe a Power of 3 day; Know when to skip the morning

**An indecisive daily close**

Price trades back into a discount but doesn't take the recent swing low, and the daily candle closes **indecisive** under a gap. Even with a low to target below, that can mean a **retracement** up first.

**Power of 3**  _(worked example: `amdMC`)_

**Accumulation, manipulation, distribution.** On a **bullish** day the open sits near the low, price drops to make the low (the fake move), then rallies and closes near the high. Bearish is the mirror.

London and New York both tend to start with a fake run.

**Buy near the open**

Bullish: after the open, expect a small move lower. That's the one to hunt. If you miss it, get long as close to the **opening price** as you can. You can use the **8:30** open and mark it horizontally.

**Finding the order block**  _(worked example: `obTap`)_

The **consecutive down-close candles** right before a surge that leaves an **imbalance**. It's high probability when your narrative is bullish: mark them and anticipate a return.

**After a big overnight run**  _(worked example: `standAsideMC`)_

If London (2–5 AM) already ran a long way, **skip the NY morning**. Wait for the other side of lunch and expect the **lunch lows** or the morning lows to be taken, then go long.

Overnight longs will have stops under those lows: that's the liquidity.

**Wicks through the gap**

A wick can stab through the gap while the bodies respect it. In volatile conditions that doesn't invalidate it.

**Rules:**
- Bullish Power of 3: open → drop → rally → close high
- Big overnight run → skip the AM, trade after lunch

**Common mistakes:**
- Chasing a big overnight move at the NY open

**Drills:** `amdMC`, `openingRangeMC`, `standAsideMC`, `fvgFillMC`

1. On a bullish Power-of-3 day, where is the Judas swing?
   - ✅ A false move below the opening price
   - A rally above the open
   - At the close
   - *Why:* Bullish: open near the low, false move lower makes the low, then rally. ([Ep 9 · 3:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=180s))

2. Nasdaq rallied hugely overnight before NY. What does the model suggest for the NY morning?
   - ✅ Don't chase; avoid the AM and wait for the afternoon setup
   - Buy at the open
   - Short immediately
   - *Why:* Big overnight run → avoid the New York session, wait until after lunch. ([Ep 9 · 15:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=900s))

3. A wick pierces the far side of the gap but the body closes inside. The gap is…
   - ✅ Still being respected
   - Invalidated
   - Converted to an order block
   - *Why:* He calls this permissible; the bulk of the volume stays inside. ([Ep 9 · 25:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=1500s))

4. How does ICT find an order block in Ep 9?
   - ✅ Consecutive down-close candles right before a surge that leaves an imbalance
   - Any red candle near a support line
   - The largest candle of the day
   - *Why:* The down-close candles before a displacement that leaves an imbalance, when the narrative is bullish. ([Ep 9 · 7:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=420s))


### 📰 News, the open and Power of 3  `ep10`
Sources: [Ep 10 · 1:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=60s), [Ep 10 · 8:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=480s), [Ep 10 · 9:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=540s), [Ep 10 · 14:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=840s), [Ep 10 · 16:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=960s), [Ep 10 · 18:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1080s), [Ep 10 · 29:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1740s), [Ep 10 · 36:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2160s), [Ep 10 · 38:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2280s), [Ep 10 · 40:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2400s), [Ep 10 · 57:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=3420s)

**Goals:** Read the daily candle with Power of 3; Find where setups form around the open

**Every rally is a short candidate**

The model on the daily: price rallies, then breaks a short-term low and leaves an imbalance, pointing at the lowest lows. From then on any rally or up-close candle is a potential **short**.

**Power of 3 on the daily candle**  _(worked example: `amdMC`)_

- **Bearish**: open → rally (manipulation) → sell off → close near the low.
- **Bullish**: open → drop → rally → close near the high.

The key to bias: **is today's range more likely to expand higher or lower than the opening price?**

**The opening range**  _(worked example: `openingRangeMC`)_

Bearish day: measure from the **open to the high** of the rally and project that distance **below** the open. That band is where the gaps, stop raids and OTEs form, the **close-proximity entries**.

- **Accumulation**: shorts placed at and above the open.
- **Manipulation**: the sucker rally.
- **Distribution**: from the low of the day to the close.

**Where setups form**

1. Above the opening price.
2. At or near the opening price.
3. Inside the projected range below.

On strong down days the low often forms late, around **3:30 PM**. Learn to submit to the daily range and hold to the close.

**News at 8:30**  _(worked example: `topDownMC`)_

**8:30 AM** is when the news embargo lifts. Price pumping into a **premium** ahead of the report while the bias is bearish suggests the news will be used to sink it.

Top-down from the 5-minute: the **first** gap you find (5 → 4 → 3 → 2 → 1) is the one you use. None on the 1-minute? No trade.

**Breakers and margins**  _(worked example: `breakerTap`)_

A **breaker**: a high, a low, then a higher high, then a break lower. Price may trade back up into it; the stop goes just above the breaker candle.

And: if the exchange **raises margins**, it's tipping its hand that huge moves are coming.

**Rules:**
- Bias = will the range expand above or below the open?
- Shorts form in the band from the open to the Judas high, projected below
- Use the first timeframe that shows a gap

**Common mistakes:**
- Chasing after price leaves the opening range
- Searching every timeframe for a better gap

**Drills:** `amdMC`, `openingRangeMC`, `topDownMC`, `breakerTap`, `newsDayMC`

1. The 'key to bias' according to Ep 10 is knowing…
   - ✅ Whether the day's range is likely to expand higher or lower than the open
   - The exact closing price
   - The day's volume
   - *Why:* You just need to know if the daily range is more likely to expand higher or lower than the opening price. ([Ep 10 · 18:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1080s))

2. Bearish day. Open 100, Judas high 104. The opening-range band for short setups extends down to…
   - ✅ 96
   - 100
   - 108
   - *Why:* Take the open-to-high range (4) and project it below the open: 100 − 4 = 96. ([Ep 10 · 14:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=840s))

3. During a sustained bearish delivery, you see one up-close day. What now?
   - ✅ Expected occasionally — keep the bearish bias until the draw is hit
   - Flip to bullish
   - Stop trading for a month
   - *Why:* Not every candle is a down-close candle; don't make a big deal of one day. ([Ep 10 · 9:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=540s))

4. Why is 8:30 AM the crosshair time?
   - ✅ The news embargo lifts and the algorithm starts seeking liquidity
   - It's when London closes
   - It's the futures daily open
   - *Why:* News comes out at 8:30; that starts the hunt. ([Ep 10 · 1:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=60s))

5. You find an FVG on the 4m in the displacement leg. Do you keep searching on 3m/2m/1m?
   - ✅ No — stop at the first timeframe that shows one
   - Yes, always use the 1m
   - Yes, take the smallest gap
   - *Why:* First FVG you come to: if found on 4m you don't need to go lower. ([Ep 10 · 38:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2280s))

6. No FVG on the 5, 4, 3, 2 or 1-minute inside the leg. What now?
   - ✅ No trade
   - Use the 15m swing high instead
   - Enter at market
   - *Why:* If you don't have one on the 1-minute chart, you don't have a trade. ([Ep 10 · 38:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2280s))

7. ICT describes a trader as…
   - ✅ A professional manager of losing trades
   - Someone who never loses
   - A gambler with a system
   - *Why:* Every trade opens as a loser; traders manage losses and turn them into winners where possible. ([Ep 10 · 63:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=3780s))


## Unit 03 — Episodes 11–16: Structure for precision
*Swing hierarchy, order flow, live trades and multiple setups*

### 🏔️ Swings, opening prices and the Judas swing  `ep11`
Sources: [Ep 11 · 1:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=60s), [Ep 11 · 4:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=240s), [Ep 11 · 7:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=420s), [Ep 11 · 8:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=480s), [Ep 11 · 10:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=600s), [Ep 11 · 14:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=840s), [Ep 11 · 17:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=1020s), [Ep 11 · 21:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=1260s)

**Goals:** Define a swing high and its bigger cousins; Short the Judas rally above the 8:30 open

**A swing high is three candles**  _(worked example: `swingTap`)_

A **swing high** is a candle with a **lower high on each side**. The one in the middle is the swing high. Lows mirror it. Colour doesn't matter.

**Short, intermediate, long**  _(worked example: `hierarchyTap`)_

- **Short-term high**: any three-candle swing high.
- **Intermediate-term high**: a short-term high with **lower short-term highs** on both sides.
- **Long-term high**: an intermediate-term high with lower intermediate-term highs on both sides.

**Don't be lulled by the retrace**

The retracement back up into the gap can lull traders into expecting higher prices. With a daily level below as the draw, you're still thinking **lower**.

**Two opening prices**

- **Midnight** New York open: the whole daily candle (Power of 3).
- **8:30 AM** open: the morning session.

On a bearish day you want to **sell above the open**. At 8:30 the **Judas swing** rallies: short in the gap above the open, targeting the daily level.

**After a big win**

The mental hurdle: after a big winner, don't rush back into the next morning live. Scratch the itch on demo. Pushing your edge dulls it.

**Rules:**
- Swing high = lower high on each side
- Bearish: sell above the opening price
- After a big win: next session on demo

**Common mistakes:**
- Counting five candles for a swing
- Calling every down-close candle an order block

**Drills:** `swingTap`, `swingTap`, `hierarchyTap`, `openingPriceMC`

1. An intermediate-term high is…
   - ✅ A short-term high with a lower short-term high on each side
   - Any high on the 1-hour chart
   - The highest high of the week
   - *Why:* This nesting idea comes from Larry Williams' market structure and is how ICT classifies swings. ([Ep 11 · 12:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=720s))

2. Is every down-close candle after a run-up a bullish order block?
   - ✅ No — context (imbalance, liquidity, narrative) is required
   - Yes
   - Only on the daily
   - *Why:* He calls that a common misconception. ([Ep 11 · 8:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=480s))

3. Which opening price frames the whole daily candle for Power of 3?
   - ✅ The midnight New York open
   - The 9:30 equities open
   - The previous day's close
   - *Why:* For the entire daily range use the opening price at midnight. ([Ep 11 · 7:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=420s))

4. Which opening price frames the New York session?
   - ✅ The 8:30 AM open
   - The midnight open
   - The 4 PM close
   - *Why:* For the morning session he uses the 8:30 opening price. ([Ep 11 · 7:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=420s))


### 🔬 Market structure for precision technicians  `ep12`
Sources: [Ep 12 · 5:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=300s), [Ep 12 · 10:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=600s), [Ep 12 · 13:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=780s), [Ep 12 · 21:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1260s), [Ep 12 · 23:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1380s), [Ep 12 · 24:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1440s), [Ep 12 · 31:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1860s), [Ep 12 · 33:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1980s), [Ep 12 · 36:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2160s), [Ep 12 · 48:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2880s), [Ep 12 · 50:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3000s), [Ep 12 · 60:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3600s)

**Goals:** Label swings around gap rebalances; Use order flow to hold or exit

**The only two questions**

At the chart ask: is price likely to go **up for buy stops** or to rebalance a gap above, or **down for sell stops** or to rebalance a gap below? Not simply 'higher highs, so uptrend'.

The **daily** chart carries most of the volume, and the lower timeframes are subordinate to it.

**Rebalance = intermediate swing**  _(worked example: `hierarchyMC`)_

Every time price **rebalances** an old gap, label the swing it makes as an **intermediate-term** high or low.

An intermediate-term high has two classifications: a short-term high with lower short-term highs on both sides, **or** the high made trading up into an imbalance to rebalance it. If bearish, it should **not** be violated.

**Extreme weakness**

If that rebalance high isn't even higher than the two short-term highs around it, the market is **very weak**: the algorithm is tipping its hand.

Breaking a short-term low is minor; breaking an **intermediate-term low** is a significant break in structure.

**The order block, ICT style**  _(worked example: `obTap`)_

The order block is the **consecutive series of up-close candles** (bearish). If bearish and price rebalances, the next short-term high should be lower; you're anticipating a **failed swing** inside the order block. Hunt gaps inside its range on the 15-minute.

If price trades higher instead, the idea is flawed: wait for structure to line up again.

**Frame it, then refine**

The **daily** gives the logic. The **hourly** frames the trade. The **15-minute** is the get-in and get-out. If you don't like the risk there, drop lower. Don't mark every swing on every timeframe.

**Two ways to project targets**  _(worked example: `projectionMC`)_

1. After a short-term and intermediate-term low (or just an intermediate low) break, project from the long-term range for generic targets.
2. Below the long-term low: anchor a fib from the swing where the decline began down to the lowest low and use **−1.5** standard deviations.

**Speed bumps**  _(worked example: `orderFlowMC`)_

When bearish, **up-close candles** should keep price below them: speed bumps that may be touched but not traded through. When bullish, **down-close candles** should support price. Dipping just under one is only acceptable if a short-term low sits right there (a stop raid before re-accumulating).

**Rules:**
- Label every rebalance swing as intermediate-term
- A violated rebalance high cancels the bearish idea
- Up-close candles cap a bearish move

**Common mistakes:**
- Reading structure as just higher highs and higher lows
- Holding a short after the rebalance high breaks

**Drills:** `hierarchyTap`, `hierarchyMC`, `orderFlowMC`, `obValidMC`, `projectionMC`

1. Which timeframe holds the bulk of the volume and sets bias?
   - ✅ The daily chart
   - The 1-minute chart
   - Whichever chart looks cleanest
   - *Why:* He says the daily chart has the bulk of the volume and is what institutions and banks work off. ([Ep 12 · 21:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1260s))

2. Price rebalances a bearish fair value gap and turns down. How does ICT classify that turning high?
   - ✅ As an intermediate-term high that shouldn't be violated if bearish
   - As a long-term high automatically
   - As noise
   - *Why:* Every rebalance of an imbalance creates an intermediate-term swing in his framework. ([Ep 12 · 13:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=780s))

3. Your short is based on a rebalance high. Price trades above it. What now?
   - ✅ The idea is likely wrong — step aside and wait
   - Add to the short
   - Move the stop higher
   - *Why:* If that intermediate-term high is broken, your trade idea is probably flawed; don't force it. ([Ep 12 · 42:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2520s))

4. Which break is the more significant shift in structure?
   - ✅ Breaking an intermediate-term low
   - Breaking any short-term low
   - Breaking the previous candle's low
   - *Why:* ICT calls a break of an intermediate-term low a significant break in market structure. ([Ep 12 · 31:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1860s))

5. Can the algorithm see your specific stop?
   - ✅ No, but it knows where stops will be — beyond highs/lows and imbalances
   - Yes, it reads every order
   - Only on forex
   - *Why:* It can't see Michael's or Renee's stop; it knows where stops are logically placed. ([Ep 12 · 35:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2100s))

6. A bearish order block includes…
   - ✅ The consecutive series of up-close candles before the drop
   - Only the final up-close candle
   - Any red candle
   - *Why:* He corrects 'last up-close candle' teaching: the order block is one consecutive series. ([Ep 12 · 24:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1440s))

7. In a bearish price swing, up-close candles should act as…
   - ✅ Resistance that price doesn't trade above
   - Support
   - Targets
   - *Why:* If bearish, up-close candles should keep price from going higher. ([Ep 12 · 49:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2940s))

8. In a bullish swing, price dips just below a supporting down-close candle where a short-term low sits. This is…
   - ✅ Permissible — a stop raid before re-accumulation
   - Always a reversal
   - A reason to short
   - *Why:* Only permissible if there's a short-term low close by with sell stops below it. ([Ep 12 · 53:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3180s))

9. What makes an idea 'high probability' in ICT's one-sided test?
   - ✅ It's easy to frame one way and hard to frame the other
   - Both directions look equally good
   - An indicator agrees
   - *Why:* If you can easily frame bullish but it's a stretch to frame bearish, that's high probability. ([Ep 12 · 61:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3660s))


### 🪜 Precision structure in action  `ep13`
Sources: [Ep 13 · 2:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=120s), [Ep 13 · 6:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=360s), [Ep 13 · 10:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=600s), [Ep 13 · 13:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=780s), [Ep 13 · 15:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=900s), [Ep 13 · 18:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1080s), [Ep 13 · 22:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1320s), [Ep 13 · 24:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1440s), [Ep 13 · 25:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1500s), [Ep 13 · 33:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1980s), [Ep 13 · 36:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=2160s)

**Goals:** Spot a high-probability bullish order block; Trail, add and stop like ICT

**Ready means planned**

Before going live you need a written plan and months of consistency on demo. You must know the **trigger, stop, size and target** before you enter. Butterflies in your stomach mean you aren't ready or you're risking too much.

**A high-probability bullish order block**  _(worked example: `obTap`)_

All it takes:

- the **down-close candle**,
- the **gap** price leaves as it moves away, and
- a narrative that price is likely to go higher for **buy-side** liquidity.

If price later trades back into it, treat it as a bullish order block.

**The 9:30 trap**

The first move into the **9:30** equities open is often the wrong one (Judas). **Don't chase higher** right before the open.

ICT's checklist: in a **discount**? Inside the **order block**? After the open? Bullish and traded lower? Lower-timeframe block nested inside the higher one?

**Exit into willing buyers**

The ideal exit is the **buy-side** above, where shorts keep their buy stops. When price trades through, those stops become market buy orders: willing buyers you can sell to.

**Trailing under support**  _(worked example: `orderFlowMC`)_

Down-close candles should support a long. Keep the stop under the low of the candle that started the move. Once price clears the next set of down-close candles, raise the stop under them. If they break, you were right to bank profit.

Near the target, retracements often only dip partly into the gap: buy at that candle's low.

**Pyramid, biggest first**  _(worked example: `pyramidMC`)_

Build the **biggest** position first and add **smaller** each time: 3, then 2, then 1.

Setups form every week. That isn't an invitation to trade every day: one trade like this can be your whole week.

**Rules:**
- Bullish OB = down-close candle + gap + buy-side narrative
- Don't chase into the 9:30 open
- Pyramid largest first

**Common mistakes:**
- Adding bigger size on later entries
- Trading every day because setups exist

**Drills:** `obTap`, `orderFlowMC`, `meanThresholdTap`, `pyramidMC`

1. Which of these must be decided BEFORE you enter?
   - ✅ Trigger, stop, size and target
   - Only the entry price
   - Nothing — decide once you see how it moves
   - *Why:* Retail traders work it out after entry. A prepared trader knows every element in advance. ([Ep 13 · 6:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=360s))

2. Feeling butterflies while in a trade usually means…
   - ✅ You aren't ready or you're risking too much
   - The trade will win
   - You should add to the position
   - *Why:* ICT calls that anxiety a sign you're not ready and need to desensitise yourself to results. ([Ep 13 · 6:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=360s))

3. A down-close candle is one that…
   - ✅ Closes below its open
   - Has a long lower wick
   - Closes below the previous candle's low
   - *Why:* Up-close/down-close is purely about close vs open of that same candle. ([Ep 13 · 15:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=900s))

4. Which scaling sequence is a stable pyramid?
   - ✅ 3, then 2, then 1
   - 1, then 2, then 3
   - 1, 2, 4, 8
   - *Why:* Biggest position first, then smaller; the reverse is an unstable inverted pyramid. ([Ep 13 · 33:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1980s))

5. What makes a bullish order block high probability in Ep 13?
   - ✅ A down-close candle, the gap as price leaves it, and a draw to buy-side
   - An engulfing candle pattern
   - High volume on the candle
   - *Why:* He lists just three things: the down-close candle, the imbalance and the narrative for buy-side above. ([Ep 13 · 13:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=780s))


### 🟢 Live execution: fund the trade  `ep14`
Sources: [Ep 14 · 0:00](https://www.youtube.com/watch?v=NUdu1n-ML98&t=0s), [Ep 14 · 2:00](https://www.youtube.com/watch?v=NUdu1n-ML98&t=120s), [Ep 14 · 3:00](https://www.youtube.com/watch?v=NUdu1n-ML98&t=180s)

**Goals:** Manage a live long the ICT way

**The setup**

After a bullish market structure shift, ICT goes long NQ micros with a **limit order in the gap**. Context: price is filling the gap from Friday's close. Targets sit above, where retail sees resistance (buy-side liquidity).

**Fund the position**

At the first target he takes **half** off. That **funds** the position: the stop moves to **breakeven** and a limit order stays for the runner.

**Watch candles, not P&L**

Expect some consolidation near the gap (a 'bull flag' to retail). Watch how candles behave around the gap, and glance at ES moving in sympathy for confidence, instead of staring at the profit and loss.

**Rules:**
- Take half at the first target and move the stop to breakeven

**Common mistakes:**
- Watching the P&L instead of price

**Drills:** `partialsMC`, `tandemMC`

1. What does ICT do at the first target in Ep 14?
   - ✅ Takes half off and moves the stop to breakeven
   - Closes everything
   - Adds more contracts
   - *Why:* Taking half funds the position; the stop goes to breakeven and the runner keeps a limit at the next target. ([Ep 14 · 3:00](https://www.youtube.com/watch?v=NUdu1n-ML98&t=180s))

2. Why take a partial at the first target?
   - ✅ It funds the position so you can reduce risk on the rest
   - Brokers require it
   - It increases leverage
   - *Why:* Taking one off funds the trade; move the stop to breakeven and see what the range yields. ([Ep 16 · 23:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1380s))


### 🏛️ Live execution on an FOMC day  `ep15`
Sources: [Ep 15 · 0:00](https://www.youtube.com/watch?v=tGxuitjtO88&t=0s), [Ep 15 · 3:00](https://www.youtube.com/watch?v=tGxuitjtO88&t=180s), [Ep 15 · 6:00](https://www.youtube.com/watch?v=tGxuitjtO88&t=360s)

**Goals:** Trade the morning of a big news day safely

**The open can overshoot**

At the open, volatility can push price slightly **through the low** and stop you even when you're right. If price comes back into the gap, it's still a buy: the narrative hasn't changed.

Some sell stops under that short-term low get taken first, but that doesn't negate the gap.

**Target and heat**

The target is a gap in a **premium** above. Once price is moving, the stop goes to **entry**. If it takes you out, you're done for the day.

**FOMC days**

On FOMC days you can trade the **morning**, but **be done early**. The afternoon release brings volatility you don't need.

**Rules:**
- FOMC day: morning only, done early
- A brief overshoot at the open does not cancel the gap

**Common mistakes:**
- Trading the FOMC afternoon as a learner

**Drills:** `newsDayMC`, `fvgFillMC`

1. ICT trades on an FOMC day in Ep 15. When should you be done?
   - ✅ Early, in the morning session
   - At the 2 PM announcement
   - Only after the close
   - *Why:* On FOMC days you can trade the morning, but you finish early and avoid the afternoon release. ([Ep 15 · 6:00](https://www.youtube.com/watch?v=tGxuitjtO88&t=360s))

2. At the open, price pokes just below the low and comes back into your bullish gap. What now?
   - ✅ Still a buy; the narrative is intact
   - The setup is dead
   - Reverse to short
   - *Why:* A small overshoot at the volatile open is common; back inside the gap, the long still stands. ([Ep 15 · 3:00](https://www.youtube.com/watch?v=tGxuitjtO88&t=180s))


### 🚌 Multiple setups inside the sessions  `ep16`
Sources: [Ep 16 · 2:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=120s), [Ep 16 · 5:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=300s), [Ep 16 · 9:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=540s), [Ep 16 · 10:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=600s), [Ep 16 · 11:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=660s), [Ep 16 · 13:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=780s), [Ep 16 · 15:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=900s), [Ep 16 · 17:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1020s), [Ep 16 · 23:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1380s), [Ep 16 · 27:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1620s), [Ep 16 · 29:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1740s), [Ep 16 · 35:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2100s), [Ep 16 · 41:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2460s), [Ep 16 · 47:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2820s)

**Goals:** Project targets from candle bodies; Find two to three setups in a session

**The daily sets the stage**

A daily candle closes above **buy-side** and forms a swing high. Expect a bearish **Power of 3** next: a rally at the open, then a fade to close near the low. Below sit relative equal lows and a daily bullish **order block**: plenty of reasons for sell stops to be raided.

**Two opening prices**

**Midnight** and **8:30**. Bearish: you want price to trade **above** the opening price first (manipulation, the Judas swing), then expect it below the sell-side later in the day.

**Bodies, not wicks**  _(worked example: `anchorMC`)_

Anchor the fib on **candle bodies**: highest open or close to lowest open or close. In Ep 16 the first projection gave a partial and the **next** one hit the daily low to the tick, just under the daily order block.

Precision only counts with the narrative: liquidity taken, the order block, the gap rebalanced, then acceleration.

**Two to three setups each morning**

The morning usually gives **2–3** setups. No more than about four trades a day: two in the morning, two in the afternoon. Missed one? Trades are like **buses**: another one comes.

With two contracts, take one off at the first target, move the stop to breakeven and let the other run.

**Friday short covering**

On a Friday after the daily objective is hit in a discount, expect **short covering** and a retracement into a premium. Smart money covering shorts is no longer bearish: they target the PM session **buy-side**.

**Old highs as support**  _(worked example: `pdArrayMC`)_

Broken old highs can act as a **discount array** (support) when the narrative says higher, especially with a gap at the same spot. Relative equal lows broken before the order block also sell the crowd a 'support broken' story: more liquidity to buy from.

**Your unique model**

Annotate every chart **positively**, as if you saw it coming. Over time one setup will repeat for you across days and markets: that's your **unique model**.

**Rules:**
- Anchor projections on bodies
- About two setups per session; missing one is fine
- Annotate positively

**Common mistakes:**
- Anchoring fibs on the wicks for projections
- Getting angry about a missed trade

**Drills:** `anchorMC`, `projectionMC`, `partialsMC`, `pdArrayMC`, `sessionPlanMC`

1. For swing projections in normal conditions ICT anchors the fib on…
   - ✅ Candle bodies (highest/lowest open or close)
   - The wick extremes
   - The moving average
   - *Why:* He anchors on the highest body and the lowest body; wicks are distractions. ([Ep 16 · 9:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=540s))

2. In Ep 16, why did ICT trust the deeper projection as the target?
   - ✅ It lined up with a daily order block and relative equal lows below
   - It was a round number
   - It was the furthest level he could draw
   - *Why:* Precision only counts with narrative: the level sat just beneath a daily bullish order block and under relative equal lows (liquidity). ([Ep 16 · 11:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=660s))

3. What makes a projection level meaningful?
   - ✅ It lines up with liquidity and a PD array in the narrative
   - It's a round number
   - It's the −4 level
   - *Why:* Precision is only beneficial with the other narrative incorporated. ([Ep 16 · 12:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=720s))

4. Why take a partial at the first target?
   - ✅ It funds the position so you can reduce risk on the rest
   - Brokers require it
   - It increases leverage
   - *Why:* Taking one off funds the trade; move the stop to breakeven and see what the range yields. ([Ep 16 · 23:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1380s))

5. When the narrative is bullish, a broken old high can act as…
   - ✅ A discount array (support)
   - A premium array
   - Nothing
   - *Why:* Old highs being broken become support when the logic says price draws higher. ([Ep 16 · 35:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2100s))

6. How should you phrase backtest annotations?
   - ✅ Positively, as if you saw it coming
   - Critically, listing your mistakes
   - Not at all
   - *Why:* Self-talk builds pseudo-experience; never put negative comments in your annotations. ([Ep 16 · 41:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2460s))

7. What does ICT mean by your 'unique model'?
   - ✅ One setup you recognise repeatedly across days and markets
   - A secret indicator
   - A model nobody else can use
   - *Why:* A setup so similar every time that it repeats the same general idea on different days. ([Ep 16 · 47:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2820s))


## Unit 04 — Episodes 17–23: Forex, order blocks and fractals
*The model on currencies, order block details, intermarket and FOMC*

### 🇪🇺 Applying the model to forex  `ep17`
Sources: [Ep 17 · 1:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=60s), [Ep 17 · 4:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=240s), [Ep 17 · 5:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=300s), [Ep 17 · 8:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=480s), [Ep 17 · 11:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=660s), [Ep 17 · 12:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=720s), [Ep 17 · 14:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=840s), [Ep 17 · 18:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=1080s), [Ep 17 · 20:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=1200s), [Ep 17 · 24:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=1440s)

**Goals:** Run the model on EUR/USD; Find a bearish order block by its body

**Unfinished business**

EUR/USD daily: buy-side above relative equal highs taken. The recent down-close candles haven't reached the sell-side below yet, so there's **unfinished business**: you stay **bearish**.

**Institutional levels**

In forex, the big figure (**00**) and the **20, 50, 80** levels are where a lot of business gets done. A body-anchored projection that lands on a big figure and relative equal lows makes a strong target.

**Time plus price**

A rally above the opening price isn't a reason to sell by itself. Combined with the right **time of day**, it becomes one. Bearish: you want a rally **above the midnight open** into an imbalance: smart money is accumulating shorts up there.

**Finding the bearish order block**  _(worked example: `obTap`)_

Use the **body of the last up-close candle** before the displacement down. You know it's an order block because it comes with the **imbalance** and the displacement.

A retrace high that leaves an imbalance in a bearish story is an **intermediate-term high**. It shouldn't be taken out.

**Kill zones and news**  _(worked example: `killzoneMC`)_

FX New York kill zone: **7:00–10:00 AM**. Index futures: focus on **8:30–11:00 AM**. A high-impact release at 10 AM injects volatility the algorithm uses to run stops, and can stretch the window to about 11:30.

**Add some fluff**  _(worked example: `fluffMC`)_

Don't aim exactly at the level. In FX, finish **a few pips early** (3–5, or about 10 while you're new) because of the spread.

**Rules:**
- Bearish OB = body of the last up-close candle before displacement
- FX NY kill zone 7–10 AM; indices 8:30–11 AM
- Exit a few pips before the level

**Common mistakes:**
- Selling every rally above the open regardless of time
- Demanding the exact target price

**Drills:** `obTap`, `killzoneMC`, `fluffMC`, `pairPickMC`

1. The forex New York killzone is…
   - ✅ 7:00–10:00 AM NY
   - 8:30–11:00 AM NY
   - 2:00–5:00 AM NY
   - *Why:* FX NY is 7–10; index futures use 8:30–11. ([Ep 17 · 11:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=660s))

2. Which FX price levels does ICT call institutional?
   - ✅ 00, 20, 50 and 80
   - 13, 27, 61
   - Only 00
   - *Why:* He calls the zero, 20, 50 and 80 levels institutional price levels. ([Ep 17 · 4:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=240s))

3. You're short EURUSD expecting 1.0900. Where's a sensible take-profit?
   - ✅ Around 1.0905 (a few pips early)
   - Exactly 1.0900
   - 1.0890
   - *Why:* Fluff exits by 3–5 pips (10 if new) to allow for spread. ([Ep 17 · 21:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=1260s))

4. How does Ep 17 find the bearish order block?
   - ✅ The body of the last up-close candle before a displacement down that leaves an imbalance
   - The highest wick of the day
   - Any green candle near resistance
   - *Why:* The last up-close candle (its body) before the displacement, valid because of the imbalance. ([Ep 17 · 11:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=660s))


### 🗂️ Chart layout and the order block, again  `ep18`
Sources: [Ep 18 · 1:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=60s), [Ep 18 · 15:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=900s), [Ep 18 · 19:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1140s), [Ep 18 · 24:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1440s), [Ep 18 · 31:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1860s), [Ep 18 · 34:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2040s), [Ep 18 · 36:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2160s), [Ep 18 · 38:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2280s), [Ep 18 · 42:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2520s), [Ep 18 · 44:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2640s), [Ep 18 · 47:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2820s), [Ep 18 · 48:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2880s)

**Goals:** Set up the daily, hourly and 15-minute workflow; Know what makes an order block valid

**Three charts**

Daily top-left (**bias**), hourly bottom-left, and the **15-minute** as the biggest chart (the bellwether). Link them so your levels carry across. Set the chart to New York time.

**The intraday target**  _(worked example: `levelMapTap`)_

After five down days, expect a retrace into the daily gap: price only has to **trade into** it. The intraday target is the **previous day's low**, not the big daily draw.

Mark the **last three days'** highs and lows: there's a lot of liquidity there and a steady supply of setups. The low of the candle that **creates the gap** is often the most likely intraday target.

**Parent and child gaps**  _(worked example: `topDownMC`)_

The **15-minute** gap is the parent; 5-minute gaps inside it refine the entry. Once price runs the highs and displaces, it must at least reach the 15-minute gap.

**Valid order block**  _(worked example: `obValidMC`)_

All the consecutive up-close candles form the bearish order block, and it's **only valid with an imbalance**. Without the imbalance there's no order block. Price doesn't have to reach the last up-close candle.

**A change of gears**

Once price trades below the order block's open, the algorithm starts delivering sell-side and breaks the swing low. Any rally after that is setting up another leg lower: that high is an **intermediate-term high**, and your stop goes above it.

**A small gap above yours**  _(worked example: `twoFvgMC`)_

Short from a gap with a **smaller gap above it**? Expect price may trade up into that one, and size your stop for it.

**Kill zone = order time**

The kill zone is when you work out and **place** your order; the fill can come later. If it hasn't filled by about **11:30**, cancel it. Don't leave it good-till-cancelled.

**Rules:**
- Mark the last three days of highs and lows
- No imbalance, no order block
- Cancel unfilled kill-zone orders by 11:30

**Common mistakes:**
- Treating every up-close cluster as an order block
- Leaving orders open all day

**Drills:** `levelMapTap`, `obValidMC`, `twoFvgMC`, `topDownMC`

1. Which daily references does ICT have you mark (from his BabyPips days)?
   - ✅ The last three days' highs and lows (open/high/low/close)
   - The 200-day moving average
   - Pivot points
   - *Why:* Studying the last three days' OHLC gives a fresh supply of liquidity pools. ([Ep 18 · 19:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1140s))

2. Why not always wait for the deeper gap?
   - ✅ You'll often miss the fill; consistency beats occasional perfect entries
   - Deeper gaps never fill
   - The algorithm ignores deep gaps
   - *Why:* He warns over-zealous orders are fleeting; the rule is designed to avoid missing trades. ([Ep 18 · 43:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2580s))

3. Which gap is the 'parent'?
   - ✅ The higher-timeframe gap (e.g., 15m)
   - The smallest 1m gap
   - Whichever formed first on the clock
   - *Why:* Higher-timeframe imbalances are parent to the subordinate lower-timeframe ones. ([Ep 18 · 34:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2040s))

4. What must be present for an order block to be valid?
   - ✅ An imbalance created as price leaves it
   - A doji
   - An indicator signal
   - *Why:* 'It has to have an imbalance — without the imbalance there is no order block.' ([Ep 18 · 42:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2520s))

5. Your limit order from the killzone hasn't filled by 11:30. What does ICT advise?
   - ✅ Cancel it — don't leave it good-till-cancelled
   - Move it to market
   - Double the size
   - *Why:* Pull it; you want the entry on the day the setup formed. ([Ep 18 · 48:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2880s))


### 🔖 Mean threshold and purge and revert  `ep19`
Sources: [Ep 19 · 17:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=1020s), [Ep 19 · 21:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=1260s), [Ep 19 · 25:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=1500s), [Ep 19 · 49:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=2940s), [Ep 19 · 51:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=3060s), [Ep 19 · 60:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=3600s), [Ep 19 · 79:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4740s), [Ep 19 · 83:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4980s), [Ep 19 · 88:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5280s), [Ep 19 · 97:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5820s), [Ep 19 · 101:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=6060s)

**Goals:** Use the mean threshold of an order block; Read a purge and revert day

**Don't pick tops and bottoms**

Institutional order flow comes from the **higher-timeframe bias**. There's a lot of opportunity between intermediate-term highs and lows: you don't need the exact top or bottom.

**The order block is a bookmark**

The algorithm returns to the order block like a **bookmark**. For a bearish one, use the low and the open of the lowest up-close candle and extend them in time: those indecisive up-close candles right before the displacement are where price was delivered on the upside.

**Mean threshold**  _(worked example: `meanThresholdTap`)_

The **mean threshold** is the halfway point of an order block. For a bearish order block the levels, from easiest to hardest: the **low**, the **open**, the **mean threshold**, the **high** (least likely). As a learner, sell at the low-hanging fruit.

**Counter-trend OTE**  _(worked example: `oteTap`)_

The 62–79% retracement is ICT's **optimal trade entry**. Buying a gap low against the higher-timeframe bias to sell at the 62% level works, but it's contrarian: not for beginners.

**Purge and revert**  _(worked example: `purgeRevertMC`)_

The daily **purges** sell stops below a short-term low, then **reverts** toward the **high of the last three days**, where shorts keep their buy stops.

Smart money bought those sell stops, so now they're net long, and they need willing buyers above: the buy stops at relative equal highs.

**Below both opens**  _(worked example: `openingPriceMC`)_

Bullish: you prefer to buy **below the midnight open**. If price is already above it by 8:30, use the **8:30 open**. Still below **both** after 8:30? You're in a **deep discount**: the drop is a micro Judas swing for the session, inside the bigger one for the day.

**Rules:**
- Bearish OB levels: low, open, mean threshold, high
- Purge sell stops → revert to the last three days' high
- Below both opens while bullish = deep discount

**Common mistakes:**
- Picking tops and bottoms
- Trading contrarian OTEs as a beginner

**Drills:** `meanThresholdTap`, `purgeRevertMC`, `openingPriceMC`, `oteTap`

1. After a purge of sell-side liquidity, purge-and-revert targets…
   - ✅ The high of the last three days
   - The low of the week
   - The 200-day average
   - *Why:* Purge the sell stops, revert back to the high of the last three days. ([Ep 19 · 83:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4980s))

2. What retracement range does ICT call optimal trade entry?
   - ✅ 62% to 79%
   - 38% to 50%
   - 50% to 61.8%
   - *Why:* He states 62 and 79 retracement levels are what he teaches as the OTE range. ([Ep 19 · 49:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=2940s))

3. The mean threshold of an order block is…
   - ✅ Its 50% (median)
   - Its open
   - Its high
   - *Why:* Mean threshold is the half point or median of an order block. ([Ep 19 · 79:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4740s))

4. Bullish bias. At 8:30 price is above the midnight open. Which open matters now?
   - ✅ The 8:30 open
   - The midnight open
   - Neither
   - *Why:* If midnight is below where price is trading at 8:30, it's not a factor — use 8:30. ([Ep 19 · 97:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5820s))

5. Daily chart retraces to ~50% of the swing from its low to its high. A likely expectation?
   - ✅ Bullish days ahead, until the draw is reached
   - A crash
   - Nothing at all
   - *Why:* Back to equilibrium/short-term discount → bias likely bullish the next day(s). ([Ep 19 · 79:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4740s))

6. Why should you use realistic leverage even in a demo account?
   - ✅ Oversized paper trades condition you to ignore real risk
   - Demo accounts require it
   - It makes the account grow faster
   - *Why:* Over-leveraged demo trading for clout builds toxic habits; use the lowest realistic size. ([Ep 19 · 121:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=7260s))


### 🌙 A London session example  `ep20`
Sources: [Ep 20 · 8:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=480s), [Ep 20 · 9:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=540s), [Ep 20 · 14:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=840s), [Ep 20 · 15:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=900s)

**Goals:** Use the dollar to confirm a euro trade; Size risk in percent

**The dollar is the mirror**  _(worked example: `riskOnMC`)_

The dollar is **inverted** to EUR/USD. When the dollar hits its buying level, EUR/USD is at its selling level. In the example, EUR/USD ran above the **previous week's high** just as the dollar made its low.

**Displacement means moving away**

A gap only counts after price **moves away** from it. If the candle after the gap opens right at the low and sits there, there's no displacement yet. Wait for the break below the short-term low, then the retrace into the gap inside the kill zone.

**London kill zone**  _(worked example: `londonMC`)_

**2:00–5:00 AM** New York. On a bullish day the low is often made there (the high on a bearish day).

**Risk in percent**  _(worked example: `sizingCalc`)_

Risk a fixed percentage of the account: **1% at most**, and 0.5% or 0.25% while learning. Think in percent, not dollars.

**Targets**

First, the **equilibrium** of the swing. Final target: the gap below.

**Rules:**
- Max 1% risk, less while learning
- The gap needs displacement away from it

**Common mistakes:**
- Calling a gap valid when price never moved away from it

**Drills:** `riskOnMC`, `londonMC`, `sizingCalc`

1. What risk per trade does ICT recommend while learning?
   - ✅ Under 1% — ideally 0.25–0.5%
   - 3.5%
   - 10%
   - *Why:* 1% max, preferably half or a quarter of one percent. ([Ep 20 · 15:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=900s))

2. Why did ICT not use the first low as the short-term low to break in Ep 20?
   - ✅ Price never moved away from it with displacement
   - It was too far from the open
   - It formed in the Asian session
   - *Why:* The next candle opened right at that low: there was no energetic move away from the gap. ([Ep 20 · 9:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=540s))

3. EUR/USD runs above last week's high just as the dollar hits its buying level. What does that suggest?
   - ✅ A selling opportunity on EUR/USD
   - A buying opportunity on EUR/USD
   - Nothing; they are unrelated
   - *Why:* The dollar and EUR/USD move like a seesaw: a dollar buy is a euro sell. ([Ep 20 · 8:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=480s))


### ⚖️ Risk-off and the heavy market  `ep21`
Sources: [Ep 21 · 2:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=120s), [Ep 21 · 5:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=300s), [Ep 21 · 13:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=780s), [Ep 21 · 15:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=900s), [Ep 21 · 17:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1020s), [Ep 21 · 19:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1140s), [Ep 21 · 22:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1320s), [Ep 21 · 24:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1440s), [Ep 21 · 29:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1740s), [Ep 21 · 33:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1980s)

**Goals:** Read risk-on and risk-off; Trade a day that is too heavy to rally

**Risk-off**  _(worked example: `riskOnMC`)_

When money pours into the **dollar**, foreign currencies and nearly every other asset class tend to fall: **risk-off**. As the dollar rose, ES fell.

**Seasonals**

**May** tends to be a seasonal decline for stock indices. Look for signatures that support downward pressure and a reach for the relative equal lows on the daily.

**When the Judas never comes**  _(worked example: `openingPriceMC`)_

Bearish, but price **can't rally above the midnight open** or the **8:30 open**? That's **extremely bearish**: the market is too heavy to give you a rally to sell into.

It happens a lot. Either join with the small gaps already in motion, or miss it. You need **time and price** behind you before moving your stop.

**Which open, which session**

- **Midnight open**: frames the daily Power of 3 and the London session (2–5 AM). Bearish: look for a rally above it in London.
- **8:30 open**: frames the NY session (8:30–11).

**London open setup**  _(worked example: `twoFvgMC`)_

The day's only sound entry came in London: a break below a short-term low with **displacement**, a gap and a bearish order block. A spike into the upper imbalance is allowed: enter on the lower gap with a stop that survives it.

**The 9:30 whipsaw**

The **9:30** open brings initial volatility: it can clear both sides before the real move. Wait for it to unfold. If you must leave the screen mid-trade, close the position.

**Rules:**
- Dollar up = risk-off
- Bearish but can't rally above either open = extremely heavy
- Need time and price behind you before moving the stop

**Common mistakes:**
- Waiting for a Judas rally that never comes
- Buying oversold readings

**Drills:** `riskOnMC`, `openingPriceMC`, `twoFvgMC`, `stopPlaceMC`

1. The dollar index is rallying strongly. Typical effect?
   - ✅ Risk-off: indices and foreign currencies tend to fall
   - Risk-on: indices rally
   - No effect
   - *Why:* Dollar up is risk-off; money pours into the dollar and out of risk assets. ([Ep 21 · 2:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=120s))

2. Bearish bias, but price never rallies above either opening price. What does that tell you?
   - ✅ The market is extremely heavy — don't wait for a Judas rally
   - Bias is wrong, go long
   - The day will be flat
   - *Why:* Can't rally to a short-term premium above key opens → extremely bearish. ([Ep 21 · 17:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1020s))

3. You're short from a bearish FVG and see a second small FVG just above it. What does the rule say?
   - ✅ Enter at the lower gap; your stop must allow a stab into the upper one
   - Only enter at the upper gap
   - Skip the trade
   - *Why:* If there are two, anticipate a run into the second; entry on the first, risk covers the second. ([Ep 21 · 20:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1200s))

4. You must leave the screen mid-trade. ICT's advice?
   - ✅ Close the position completely
   - Widen the stop and hope
   - Remove the stop
   - *Why:* If you're not going to be in front of the charts, simply close the entire position. ([Ep 21 · 22:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1320s))

5. In June (US daylight time), NY 8:30 AM is what time in India?
   - ✅ 6:00 PM IST
   - 7:00 PM IST
   - 8:00 PM IST
   - *Why:* In June New York is on EDT (UTC−4). 08:30 EDT = 12:30 UTC = 18:00 IST, because IST is UTC+5:30. ([Ep 21 · 13:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=780s))


### 🌀 Fractals of the model, SMT and fib settings  `ep22`
Sources: [Ep 22 · 1:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=60s), [Ep 22 · 8:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=480s), [Ep 22 · 9:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=540s), [Ep 22 · 11:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=660s), [Ep 22 · 13:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=780s), [Ep 22 · 17:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=1020s), [Ep 22 · 18:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=1080s), [Ep 22 · 21:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=1260s), [Ep 22 · 29:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=1740s), [Ep 22 · 36:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2160s), [Ep 22 · 44:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2640s), [Ep 22 · 48:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2880s)

**Goals:** See the model repeat on every timeframe; Use SMT and the fib settings ICT uses

**The model, fractal**

On the 15-minute at the open: did it take a high? Break a low? With **displacement**? Trade back up into the gap? Yes to all, so you sell and ride the run to the relative equal lows. The same sequence repeats on the 5 and 1-minute charts.

**Premium by liquidity**  _(worked example: `pdMC`)_

Any time price trades **above an old high**, it's in a short-term **premium** (it's going into liquidity). Below an old low: a **discount**. Above the 8:30 open as well? That's Power of 3 at work.

Smart money sells to the buy stops, then offloads shorts into the sell stops below relative equal lows, where retail shorts the break.

**Narrative over structure**

Market structure isn't the answer: it frames the idea, but the idea has to fit the **narrative**: why should price go there today, given the climate, the calendar and the volatility on offer?

**Valid short checklist**

On the 1-minute: short-term low broken? Displacement? Back up into the gap? Above the opening price? That's enough for a valid short.

After **1:30 PM** on a bearish day, expect a retracement higher into an imbalance or relative equal highs: another short.

**Two gaps, one stop**  _(worked example: `twoFvgMC`)_

Two gaps after a run on buy stops: you can enter the first, but the stop must allow a stab into the higher one. Use the gaps that sit in a **premium** of the displacement range.

Refine the 5-minute order block on the 1-minute and enter near its **50%**.

**SMT**  _(worked example: `smtMC`)_

Bearish, and NQ makes a **higher high** while ES doesn't? NQ is running stops and ES is showing real weakness: distribution. Plot the comparison on the **high** for bearish SMT.

**Bodies for fibs**

Anchor fibs on the **bodies** (lowest open or close to highest). That's where the bulk of the volume is; the wicks are stop runs.

ICT's settings: 0, 0.5, 0.62, 0.705, 0.79, 1, and projections −0.5, −1, −1.5, −2.

**Rules:**
- Above an old high = short-term premium
- Structure frames; narrative decides
- Fibs on bodies in normal conditions

**Common mistakes:**
- Selling just because price is in premium
- Trusting structure without a narrative

**Drills:** `pdMC`, `smtMC`, `twoFvgMC`, `anchorMC`, `stopPlaceMC`

1. Price trades into a fair value gap; wicks poke above it but every body closes inside. What does that tell you?
   - ✅ The gap is being respected — bodies matter more than wicks
   - The gap is invalid because a wick went through
   - Nothing — candles are random
   - *Why:* ICT repeatedly points to bodies holding inside an imbalance while wicks reach for liquidity — that's permissible price action. ([Ep 22 · 9:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=540s))

2. Price has just traded above an old high. In ICT terms it is in…
   - ✅ A short-term premium
   - A deep discount
   - Neutral territory
   - *Why:* Any time price trades above an old high, that is a short-term premium. ([Ep 22 · 11:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=660s))

3. Can price stay in premium and keep rising?
   - ✅ Yes — like overbought, premium alone isn't a sell signal
   - No, it must reverse at once
   - Only in forex
   - *Why:* He compares it to overbought/oversold indicators — narrative decides. ([Ep 22 · 11:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=660s))

4. Bearish bias: NQ makes a higher high but ES does not. What does that tell you?
   - ✅ NQ is running stops and ES is showing real weakness
   - Both are bullish
   - ES is about to break out higher
   - *Why:* The failure to confirm is the crack in correlation: NQ took buy stops, ES shows distribution. ([Ep 22 · 44:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2640s))


### 🏁 FOMC: sweeps, runs and wicks  `ep23`
Sources: [Ep 23 · 1:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=60s), [Ep 23 · 3:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=180s), [Ep 23 · 5:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=300s), [Ep 23 · 6:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=360s), [Ep 23 · 10:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=600s), [Ep 23 · 12:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=720s)

**Goals:** Tell a sweep from a run; Know how ICT handles an FOMC afternoon

**The FOMC sequence**

Like NFP, the 2 PM statement brings an initial leg, another leg, a **fake-out**, and only then the real setup.

**Sweep or run**  _(worked example: `sweepOrRun`)_

- **Sweep**: trades just beyond a high or low and comes back into the range.
- **Run**: goes straight through and doesn't look back.

**Wicks on FOMC days**

In normal conditions ICT anchors fibs on **bodies**. On high-volatility events like FOMC he uses the **wick extremes** for the projection.

(Some study notes say bodies here; in the video he uses the wicks.)

**Eight setups**

The 'checkered flag' is where the bears' race ends: a gap below the 50% of the range. In this one session there were **eight** possible trades, and each could be someone's unique model. As a beginner: study FOMC and NFP, don't trade them.

**Rules:**
- Sweep returns into the range; run keeps going
- FOMC: wicks for projections; normal days: bodies

**Common mistakes:**
- Trading the first FOMC leg
- Calling every poke above a high a run

**Drills:** `sweepOrRun`, `newsDayMC`, `anchorMC`

1. Price pokes 2 points above Tuesday's high, then drops back into the range. That is a…
   - ✅ Sweep
   - Run
   - Breakout
   - *Why:* A sweep goes just above/below and reverses back into the range. ([Ep 23 · 5:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=300s))

2. Price trades straight through the high and never looks back. That is a…
   - ✅ Run
   - Sweep
   - Failure swing
   - *Why:* A run goes right over the level and continues. ([Ep 23 · 5:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=300s))

3. On an FOMC afternoon he anchors on…
   - ✅ The wick extremes
   - The bodies
   - The opening price only
   - *Why:* Because FOMC is more volatile, the extremes of the range are considered. ([Ep 23 · 12:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=720s))

4. Typical FOMC afternoon sequence?
   - ✅ Initial leg, another leg, a fake-out, then the real setup
   - One clean move at 2:00 exactly
   - No movement
   - *Why:* Like NFP: initial leg, another leg, a fake-out leg, then a real setup. ([Ep 23 · 1:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=60s))


## Unit 05 — Episodes 24–31: Model reviews
*Where setups form, premium-only entries, counter-trend ideas and reviews*

### 🚦 Where setups form: the two ways in  `ep24`
Sources: [Ep 24 · 2:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=120s), [Ep 24 · 7:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=420s), [Ep 24 · 17:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1020s), [Ep 24 · 23:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1380s), [Ep 24 · 30:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1800s), [Ep 24 · 31:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1860s), [Ep 24 · 33:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1980s), [Ep 24 · 35:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2100s), [Ep 24 · 36:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2160s), [Ep 24 · 37:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2220s), [Ep 24 · 38:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2280s)

**Goals:** Find the trigger after a liquidity run; Know the two ways a setup starts

**Your stage: discovery**

Right now you're in the **discovery** stage: backtest. 'Watch this' isn't trade advice; every button you push is your responsibility. Write the promise: *I will endure losses.*

**When the model does not form**  _(worked example: `validSetupMC`)_

NQ, ahead of NFP: price traded into a gap below an old low at 9:30 and took the sell stops, but never **displaced back above** the old low. No displacement, no gap: **no trade**. A valid model keeps you out of bad trades.

**The trigger**  _(worked example: `setupMC`)_

Bearish: the moment price runs through relative equal highs, find the **nearest short-term low**. That's the trigger. There's **no setup until it breaks with strong displacement**. Then look for the gap inside that leg.

**Two ways a setup starts**  _(worked example: `twoStrategiesMC`)_

1. A run through **relative equal highs or lows**.
2. Price trades **into an old higher-timeframe gap** (anywhere inside it), which works like the liquidity level.

Either way you then wait for the short-term swing to break with displacement.

**No setup, no loss**

No setup means no losing trade. Missing a move feels like a loss too, but don't live in it.

**Rules:**
- No trigger until the nearest short-term low breaks with displacement
- Setups start from a liquidity run or a trade into an old gap

**Common mistakes:**
- Shorting the run above the highs before the trigger breaks
- Trading without displacement

**Drills:** `setupMC`, `twoStrategiesMC`, `validSetupMC`, `checklistOrder`

1. Bearish setup: price runs above relative equal highs. What do you look for next?
   - ✅ The nearest short-term low — the trigger — to be taken with displacement
   - An immediate short at market
   - A bullish engulfing candle
   - *Why:* As soon as it goes above, pan back and find the nearest short-term low; until it's taken there's no setup. ([Ep 24 · 33:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1980s))

2. What are the two ways ICT says a setup starts in this model?
   - ✅ A run on relative equal highs/lows, or price trading into an old FVG
   - A moving-average cross or RSI 70
   - Gap up or gap down
   - *Why:* 'That's the two entry strategies for this model.' ([Ep 24 · 37:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2220s))

3. Price trades into the lower half of an old bearish FVG above. Must it reach the top before you look for the setup?
   - ✅ No — anywhere inside is fine
   - Yes, full fill required
   - Yes, it must exceed it
   - *Why:* It doesn't have to close it; anywhere in it is good. ([Ep 24 · 36:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2160s))

4. Price took the sell stops below an old low at 9:30, but never displaced back above it. Long?
   - ✅ No — no displacement, so no FVG to buy
   - Yes, it's a sweep
   - Yes, buy the low
   - *Why:* In Ep 24 he showed exactly this: no energetic move above the low → no trade. ([Ep 24 · 23:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1380s))


### 🛑 Premium-only entries and stop placement  `ep25`
Sources: [Ep 25 · 8:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=480s), [Ep 25 · 11:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=660s), [Ep 25 · 14:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=840s), [Ep 25 · 21:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=1260s), [Ep 25 · 27:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=1620s), [Ep 25 · 33:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=1980s), [Ep 25 · 38:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2280s), [Ep 25 · 42:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2520s), [Ep 25 · 43:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2580s), [Ep 25 · 44:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2640s), [Ep 25 · 47:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2820s), [Ep 25 · 56:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=3360s)

**Goals:** Only sell in a premium of the leg; Place and move the stop by structure

**Seasonals and the order block**  _(worked example: `meanThresholdTap`)_

Price shouldn't trade above the high of this bearish order block: that's the least likely level to be traded through. The target is the gaps below and the sell-side. Why? It's **May**: from the last week of April into May, ES, NQ, the Dow and the Russell tend to be weak.

**Who needs to buy back?**

Smart money sold to the buy stops and is now **net short**. To get out they have to buy back, as cheaply as possible: from the **sell stops** under the relative equal lows.

**Rebalancing yesterday**

After a big down Monday that closed near its low, the next day can rally back to the **previous day's low** to rebalance that range (a Judas), then continue lower. Retail calls it an indecisive day; it isn't.

**Order of liquidity**  _(worked example: `orderOfLiquidityMC`)_

Bearish: the **buy-side runs first** (at 9:30 in the example), then the sell-side is targeted. If price takes the low first and then runs up, that's not bearish.

8:30 is when the algorithm can start seeking liquidity; it may wait until 9:30. On a bearish day the 8:30–9:30 hour is the manipulation window.

**The hard premium rule**  _(worked example: `premiumFilterMC`)_

Fib the displacement leg, high to low. Only **sell in a premium** (at or above 50%). A gap below equilibrium is **not** a short, even if it's the only gap. Mirror for longs.

Strip down 5 → 4 → 3 → 2 minutes until you find the gap.

**The stop**  _(worked example: `stopRuleCalc`)_

Initial stop: **1–2 ticks above the high of the candle that creates the gap**. Volatile market and a wide logical stop? Keep the stop and trade smaller (micros).

Move it only after a **larger shift** in structure, such as a lower low breaking. If that stops you out, you were probably wrong anyway.

**Rules:**
- Bearish: buy-side runs first, then sell-side
- Sell only at or above 50% of the displacement leg
- Stop 1–2 ticks above the gap-creating candle

**Common mistakes:**
- Shorting a gap that sits in a discount
- Tightening the stop before structure shifts

**Drills:** `premiumFilterMC`, `stopRuleCalc`, `orderOfLiquidityMC`, `stopPlaceMC`

1. On a bearish day, which sequence fits the model?
   - ✅ Buy-side taken first, then sell-side targeted
   - Sell-side taken first, then a rally through the highs
   - Neither side is ever taken
   - *Why:* In Ep 25 he stresses the buy-side run first at 9:30; the low being taken first would not be bearish. ([Ep 25 · 28:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=1680s))

2. The only FVG in the bearish displacement leg sits below 50% of the leg. Is it a valid short?
   - ✅ No — it's in discount; you don't sell there
   - Yes, any FVG works
   - Yes, if it's on the 1m
   - *Why:* From the high to the low, you need price at 50% or higher before selling. ([Ep 25 · 38:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2280s))

3. For a bearish OB acting as resistance, which level is LEAST likely to be traded through?
   - ✅ Its high
   - Its low
   - Its open
   - *Why:* He calls the high the most unlikely level to be traded to. ([Ep 25 · 8:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=480s))

4. Which month did ICT highlight as seasonally weak for stock indices?
   - ✅ May
   - December
   - January
   - *Why:* Late April into May tends to be weak for the S&P, Nasdaq, Dow and Russell. ([Ep 25 · 12:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=720s))

5. The minimum initial stop for a bearish FVG entry goes…
   - ✅ Just above the candle that creates the FVG
   - Just above the entry price
   - Below the entry
   - *Why:* Use the candle that creates the FVG — one or two ticks above it. ([Ep 25 · 43:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2580s))

6. The market is very volatile and the logical stop is wide. ICT's answer?
   - ✅ Keep the logical stop and trade smaller (e.g., micros)
   - Tighten the stop
   - Skip stops
   - *Why:* Use micros if you need that much stop to sleep at night. ([Ep 25 · 44:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2640s))

7. When does the algorithmic trading day begin?
   - ✅ Midnight New York time
   - When Wellington opens
   - At 9:30 AM New York
   - *Why:* He states the algorithm runs on New York time and the day begins at midnight. ([Ep 25 · 47:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2820s))

8. Roughly how long does ICT suggest backtesting plus forward testing before a model is 'yours'?
   - ✅ About 6 months (≈3 back + 2–3 forward)
   - One week
   - Two days of demo trading
   - *Why:* He suggests three months of serious backtesting and two to three months of forward testing. ([Ep 25 · 56:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=3360s))


### 📼 Tape reading a counter-bias long  `ep26`
Sources: [Ep 26 · 2:00](https://www.youtube.com/watch?v=k26euOG6zAk&t=120s), [Ep 26 · 4:00](https://www.youtube.com/watch?v=k26euOG6zAk&t=240s), [Ep 26 · 6:00](https://www.youtube.com/watch?v=k26euOG6zAk&t=360s)

**Goals:** Read a counter-bias long as it unfolds

**The setup**

Against the daily bias, relative equal lows (sell-side) get taken and price dips into a gap. The target is the **intraday buy-side**, where most of the position comes off; the high of the day is a bonus, not a requirement.

**Signs it is a long**

Retail sees a 'bear flag'. Three drives lower take yesterday's low but get **no follow-through**. Then a big displacement candle up (ICT's 'caffeine bar').

**Adding and managing**  _(worked example: `pyramidMC`)_

Add on the bullish order block: use the **uppermost opening price** of the down-close candles (price may only touch it with a wick). Stop under the low inside the lower end of the gap; breakeven after the expansion; most of the position off above the buy-side, the rest on a trail.

**Rules:**
- Counter-bias trades target nearby intraday liquidity, not the extreme

**Common mistakes:**
- Holding a counter-bias trade for a home run

**Drills:** `pyramidMC`, `partialsMC`

1. In the Ep 26 counter-bias long, where does most of the position come off?
   - ✅ At the intraday buy-side liquidity
   - At the daily high
   - At breakeven
   - *Why:* The bulk comes off above the intraday buy-side; the high of the day is a bonus. ([Ep 26 · 4:00](https://www.youtube.com/watch?v=k26euOG6zAk&t=240s))

2. Which level does ICT use to add on a bullish order block in Ep 26?
   - ✅ The uppermost opening price of the down-close candles
   - The lowest wick of the block
   - The previous day's close
   - *Why:* He adds at the top opening price of the down-close candles; price may only wick into it. ([Ep 26 · 6:00](https://www.youtube.com/watch?v=k26euOG6zAk&t=360s))


### ↩️ Counter-trend ideas  `ep27`
Sources: [Ep 27 · 2:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=120s), [Ep 27 · 5:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=300s), [Ep 27 · 9:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=540s), [Ep 27 · 12:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=720s), [Ep 27 · 16:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=960s), [Ep 27 · 20:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=1200s)

**Goals:** Frame a Friday counter-trend day; Buy in a discount after 1:30 PM

**You don't need the target**

NQ daily is drawn toward relative equal highs. You look on the lower timeframes for a way to join the expansion up there, but you **don't need price to get there** to make money.

**Manipulation at 9:30**

At 9:30 a manipulation move down takes the **overnight London low**, then price rallies. The NY session makes the low of the day (Judas), rallies into a high around **lunch**, then retraces.

At **1:30** the algorithm seeks liquidity again. If it's going higher, it first seeks **sell-side in a discount**.

**Why counter-trend here**

The daily trend has been down a long time. It's Friday: people want to square positions before the weekend, so the algorithm squeezes them. A displacement up is a shift in a day that's likely bullish, counter to the higher timeframe.

**The 2-minute entry**  _(worked example: `partialsMC`)_

The down-close candles before the displacement are the order block. A shift with a gap, price retraces, you go long. Take the first partial at **half the range** once in a premium.

**Highest probability**

If you want the highest probability, trade **with** the early session move. Counter-trend ideas suit contrarian personalities. And don't trade from your phone.

**Rules:**
- Counter-trend: target nearby liquidity, take partials in premium
- Friday: watch for position squaring

**Common mistakes:**
- Fighting the early session move as a beginner

**Drills:** `partialsMC`, `journalTemplate`

1. Why did ICT expect a counter-trend rally on the Friday in Ep 27?
   - ✅ Traders square positions before the weekend, so price retraces
   - Fridays always reverse the weekly trend
   - The news calendar was empty
   - *Why:* After a long move down, position squaring before the weekend squeezes shorts. ([Ep 27 · 16:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=960s))

2. After 1:30 PM on a day expected to go higher, what does the algorithm seek first?
   - ✅ Sell-side liquidity in a discount
   - The high of the week
   - The midnight open
   - *Why:* At 1:30 it seeks liquidity: if it is going higher, it first takes sell-side in a discount. ([Ep 27 · 16:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=960s))


### 🔍 A 2-minute example and its review (Eps 28–29)  `ep29`
Sources: [Ep 28 · 0:00](https://www.youtube.com/watch?v=j0Z2EbuJXGU&t=0s), [Ep 29 · 3:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=180s), [Ep 29 · 4:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=240s), [Ep 29 · 5:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=300s), [Ep 29 · 7:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=420s)

**Goals:** Use SMT to confirm a long; Take close-proximity entries

**Ep 28: study first**

Episode 28 is a short, silent chart study (ES and NQ on the 1-minute). Look at it before Episode 29, where ICT reviews it.

**A small-range day**

It's the day **before the Fed chair speaks**: expect low volatility and a small range. It can be traded, but it takes experience; as a learner, it's best avoided.

**No pattern, no short**  _(worked example: `premiumFilterMC`)_

Around 9:30 price takes a short-term high and drops, but there's **no gap** above the 50% of the leg. So there's no short, and you were bullish anyway.

**SMT confirms the long**  _(worked example: `smtMC`)_

NQ makes a **lower low** under the 10 AM low, but **ES refuses**. That divergence confirms the bullish bias you already had.

**Close-proximity entries**

After a sell-side grab, a displacement up and a shift with a gap, price gave **many chances** to go long. If you miss the exact gap by a little and the target isn't reached yet, entering close to it is fine.

**Rules:**
- SMT only confirms an existing bias
- Close-proximity entries are acceptable

**Common mistakes:**
- Shorting a drop with no gap in premium

**Drills:** `smtMC`, `premiumFilterMC`, `entryMenuMC`

1. Why did ICT pass on a 9:30 short in Ep 29?
   - ✅ The FVG wasn't above 50% of the displacement leg
   - It was a Friday
   - The spread was too wide
   - *Why:* The displacement leg would require the gap to be above 50% — it wasn't. ([Ep 29 · 5:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=300s))

2. What did ICT say about the day before a Fed chair speech?
   - ✅ Usually very low volatility, a small range day
   - The most volatile day of the month
   - Always bullish
   - *Why:* Ahead of the Fed chair it's going to be very quiet, a small range day. ([Ep 29 · 3:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=180s))

3. You missed the FVG entry by a little and price hasn't reached the target. A close-proximity entry is…
   - ✅ Acceptable
   - Never allowed
   - Only for FX
   - *Why:* In Ep 29 he shows getting in close to the FVG without it running away is fine. ([Ep 29 · 7:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=420s))

4. Bullish SMT looks like…
   - ✅ NQ makes a lower low while ES makes a higher low
   - Both make lower lows
   - Both make higher highs
   - *Why:* One index refuses the lower low — real accumulation. ([Ep 35 · 8:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=480s))


### 🎙️ Fed chair day: the afternoon  `ep30`
Sources: [Ep 30 · 1:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=60s), [Ep 30 · 4:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=240s), [Ep 30 · 7:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=420s), [Ep 30 · 10:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=600s)

**Goals:** Expect the lunch lows to be swept before a PM rally

**The rigged drop**  _(worked example: `lunchMC`)_

Ahead of the 2 PM speech, a Judas rally falls one tick short of the morning high. Then price drops below the **lunch lows** (relative equal lows) into an imbalance. Longs who bought the flag break are trapped and morning longs trail their stops under those lows: both get taken out before the real move.

**The rule**

When you expect the afternoon to **continue higher**, the **lunch lows** often get swept first. Bearish mirror: the lunch highs.

**No model, no trade**  _(worked example: `validSetupMC`)_

The sell-off had **no qualifying gap**, so the model kept you out of shorting it. The real move up then gave longs off the order block and the gap.

**The 3 PM push**

Around 3 PM the algorithm spools price toward the liquidity above. On the 15-minute, price fell back into an OTE of the range and rallied to the buy-side.

**Rules:**
- Bullish PM: expect the lunch lows to be swept first

**Common mistakes:**
- Shorting a sell-off that left no gap

**Drills:** `lunchMC`, `validSetupMC`

1. Bullish day, consolidation into lunch. What often happens after lunch?
   - ✅ The lunch lows get swept, then price continues higher
   - A gap down
   - Price stays flat to the close
   - *Why:* Afternoon continuation higher usually sees the lunch lows swept first. ([Ep 30 · 1:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=60s))

2. The afternoon sell-off in Ep 30 left no qualifying gap. What does the model tell you?
   - ✅ Stay out of the short; wait for the real move
   - Short it anyway
   - Go long immediately
   - *Why:* With no gap there is no model short; the real move up came after. ([Ep 30 · 7:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=420s))


### 🎖️ A top-down short toward the prior low  `ep31`
Sources: [Ep 31 · 1:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=60s), [Ep 31 · 3:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=180s), [Ep 31 · 5:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=300s), [Ep 31 · 7:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=420s)

**Goals:** Refine a 15-minute idea down to a 2-minute entry

**Scout and sniper**

ICT is the **scout**: he points at the liquidity (here, the May 16 low). You're the **sniper**: you find the entry. No trade calls.

**Not only at the open**

You can use a gap **later in the session** to join a move toward the draw.

**The entry**  _(worked example: `entryMenuMC`)_

The 15-minute **bearish order block** is hit; the 5-minute gap is overshot a little (volatility). On the 2-minute a swing high forms: once the next candle closes, get short with the stop **just above that swing high**. Less risk.

**Lunch plays**

Bearish: look for the **lunch high** to be taken for the next move down, then price runs into a gap. Another play follows: consolidation, stops taken, a run into a gap in OTE.

**Rules:**
- Scout the liquidity first, then snipe the entry
- A fresh swing high after the gap can be the entry

**Common mistakes:**
- Waiting for someone else to call the trade

**Drills:** `entryMenuMC`, `twoStrategiesMC`

1. In Ep 31, after price trades through the gap and forms a swing high, where is the stop?
   - ✅ Just above that swing high
   - Below the gap
   - At the daily high
   - *Why:* He shorts once the candle closes and puts the stop just above the new swing high. ([Ep 31 · 5:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=300s))

2. In ICT's scout and sniper picture, what is the student's job?
   - ✅ Find the entry toward the liquidity he points at
   - Wait for his trade calls
   - Pick the daily target
   - *Why:* He scouts the liquidity; you snipe the entry. No spoon feeding. ([Ep 31 · 3:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=180s))


## Unit 06 — Episodes 32–41: Time, bias and risk
*Consolidation days, SMT, daily bias keys, the starter model and risk*

### 🔁 The consolidation day and 3 PM  `ep32`
Sources: [Ep 32 · 1:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=60s), [Ep 32 · 4:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=240s), [Ep 32 · 6:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=360s), [Ep 32 · 7:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=420s), [Ep 32 · 11:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=660s), [Ep 32 · 17:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=1020s)

**Goals:** Recognise a choppy day early; Trade the 3–4 PM run back to the middle

**After an outside day**  _(worked example: `standAsideMC`)_

An **outside day** makes a higher high and a lower low than the day before. A big down-close outside day that falls just short of an old low often leads to a **choppy** day.

In the middle of the range the odds are about **50/50**: it's as likely to go up as down.

**The consolidation day**  _(worked example: `consolidationDayMC`)_

The market builds an initial range and stays in it until the afternoon. Between **3 and 4 PM** (market-on-close), the algorithm often runs one side, such as the buy stops above relative equal highs, then returns toward the **middle of the day's range**.

**The 3 PM setup**

ICT drew vertical lines at 3 and 4 PM in advance. Price ran above the buy stops (squeezing shorts and inviting breakout buyers), then: short-term low broken? Gap? Back into it? Yes: short, back toward the middle of the range.

**Chopped up? Wait**

If you're getting chopped up on a day like this, **wait until 3 PM**.

**Rules:**
- Middle of the range = 50/50
- Consolidation day: watch 3–4 PM for a run then a return to mid-range

**Common mistakes:**
- Forcing trades in the middle of a range

**Drills:** `consolidationDayMC`, `standAsideMC`

1. On a consolidation day, what often happens between 3 and 4 PM?
   - ✅ A run on one side's liquidity, then a move back toward the middle of the range
   - Nothing until next day
   - A guaranteed trend continuation
   - *Why:* In Ep 32 he outlined the 3–4 PM run on buy stops and pullback to the day's midpoint. ([Ep 32 · 17:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=1020s))

2. Price is back in the middle of the range after an outside day. What are the odds of the next move?
   - ✅ About 50/50, up or down
   - Strongly up
   - Strongly down
   - *Why:* Ep 32: in the middle of the range it is a 50/50 probability, so you only trade the current dealing range or stand aside. ([Ep 32 · 4:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=240s))

3. What is an outside day?
   - ✅ A day with a higher high and a lower low than the day before
   - A day that gaps outside the weekly range
   - A day with no news
   - *Why:* Ep 32: an outside day is higher than the previous day and lower than it too. ([Ep 32 · 1:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=60s))


### 🧯 A gap outside the premium, and broken support  `ep33`
Sources: [Ep 33 · 3:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=180s), [Ep 33 · 8:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=480s), [Ep 33 · 9:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=540s), [Ep 33 · 11:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=660s), [Ep 33 · 14:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=840s)

**Goals:** Wait for a key level to break before engaging; Short the gap, not the broken support

**Wait for the key low**

ICT wanted a **key short-term low** broken before taking any trade: the area above was just consolidation, and he didn't want to catch a minor break followed by a run over the highs. Know that price **wants** to go down first.

**Not support turned resistance**  _(worked example: `fvgFillMC`)_

After each old low breaks, he shorts the **gap** that forms there. Think 'support broken, return into the gap', not 'old low turned resistance'.

**No gap, no trust** in the level. The levels come from liquidity, not support and resistance.

**When price is in a hurry**  _(worked example: `premiumFilterMC`)_

Usually you measure the displacement leg and wait for a premium. When price is rushing toward the weekly draw, the entry may only be premium on the **1-minute** leg. Price ran back into a gap **after 3 PM**, then spooled lower into the close.

**Then the long**

You could short down to the sell-side, then go long off the sell-side sweep, targeting the gap in the premium of that range.

**Rules:**
- Short the gap after a break, not 'old support'
- Let a key low break before engaging in chop

**Common mistakes:**
- Shorting a retest just because 'support became resistance'

**Drills:** `fvgFillMC`, `premiumFilterMC`, `consolidationDayMC`

1. Price broke an old low and rallies back to it. Why would ICT short there?
   - ✅ Because a fair value gap sits at that spot
   - Because old support always turns into resistance
   - Because the RSI is overbought
   - *Why:* He says the FVG is the reason. Without the gap he doesn't trust the level as broken support. ([Ep 33 · 9:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=540s))

2. Why did ICT wait for the key low to break before any trade in Ep 33?
   - ✅ The area above was consolidation; he wanted proof price wanted lower
   - The news had not come out
   - He only trades after lunch
   - *Why:* In choppy conditions he avoids minor breaks and waits for the key level, so he knows price wants to go down. ([Ep 33 · 3:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=180s))


### 🗓️ Sunday's opening gap  `ep34`
Sources: [Ep 34 · 0:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=0s), [Ep 34 · 3:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=180s), [Ep 34 · 9:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=540s), [Ep 34 · 12:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=720s), [Ep 34 · 17:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=1020s)

**Goals:** Plot the Sunday gap for the week; Measure the impulse in your direction

**The Sunday gap**  _(worked example: `sundayGapMC`)_

Index futures reopen **Sunday 6 PM** New York. The gap between Friday's close and Sunday's open, plotted across the **whole week**, attracts a lot of price action: it acts as dynamic **support or resistance**.

**Delivery around it**

In the example, a morning sell-off fills the Sunday gap and taps the top of a 15-minute gap, then reverses toward the buy-side target. Price retraces through lunch to the opening range, rebalances inside the old gap, accumulates, and finally rallies to the target.

If price trades down from a swing high into the Sunday gap, look for it to run above that high.

**Measure the right leg**  _(worked example: `rangePickMC`)_

Looking for longs? Measure the **impulse up** and buy in its discount. Don't draw the fib on the leg down and look to short its premium. Look for impulsive swings **in the direction you want to trade**.

**Rules:**
- Plot the Sunday opening gap all week
- Fib the impulse in your trade direction

**Common mistakes:**
- Measuring the leg against your trade

**Drills:** `sundayGapMC`, `rangePickMC`, `weekPlanMC`

1. Index futures reopen for the week at…
   - ✅ Sunday 6 PM New York
   - Monday 9:30 AM New York
   - Sunday midnight London
   - *Why:* He refers to the session starting again around 6 PM and the Sunday gap. ([Ep 34 · 0:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=0s))

2. Above the Sunday opening gap, the gap tends to act as…
   - ✅ Support
   - Resistance
   - Nothing
   - *Why:* If it's above it, look for it to act as support; if below, resistance. ([Ep 34 · 9:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=540s))

3. For a long, which leg do you measure?
   - ✅ The impulse low → high in the direction you're trading
   - The previous decline high → low
   - The whole week
   - *Why:* Use the impulsive swing in your trade direction, then buy its retracement into discount. ([Ep 34 · 17:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=1020s))


### 🧲 SMT at 9:30 after an early run  `ep35`
Sources: [Ep 35 · 0:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=0s), [Ep 35 · 3:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=180s), [Ep 35 · 6:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=360s), [Ep 35 · 7:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=420s), [Ep 35 · 8:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=480s), [Ep 35 · 12:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=720s)

**Goals:** Use the mean threshold of a daily block; Expect SMT near 9:30 after an early run

**Sensitive levels**  _(worked example: `meanThresholdTap`)_

The daily draw is an imbalance and a bearish **order block**. Watch its **low, open and mean threshold**. Price trading into the mean threshold while bullish bodes well for continuation through it.

**Pick the most recent leg**  _(worked example: `rangePickMC`)_

The leg down came in one pass; the leg up came in **two stages**. Use the **most recent** stage as the dealing range and wait for price to drop into its discount.

**SMT**  _(worked example: `smtMC`)_

NQ makes a **lower low** while ES makes a **higher low**: NQ is taking liquidity, ES is **accumulating**. They usually move together; around **8:30, 9:30** and news they diverge. With a bias it's helpful; without one, divergences appear and disappear. Plot the compare line on the **low**.

**Don't short into support**

Framework and bias keep you from shorting here. Down-close candles keep supporting price, and you'd need to break through many ranges. The intent is to go higher, not up to go down.

**Early run → SMT at 9:30**

A strong run **before about 7 AM** means a deep retracement is likely. Expect an SMT setup near **9:30** to start the next leg.

**Rules:**
- SMT needs a bias
- Early run before 7 AM → look for SMT near 9:30

**Common mistakes:**
- Shorting against several supporting ranges

**Drills:** `smtMC`, `meanThresholdTap`, `rangePickMC`

1. Price trades up into a daily bearish OB's mean threshold while the bias is bullish. ICT read it as…
   - ✅ Bodes well for continuation through it
   - Guaranteed reversal
   - Meaningless
   - *Why:* Taking the mean threshold boded well for continuation to the short-term high in Ep 35. ([Ep 35 · 0:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=0s))

2. Bullish SMT looks like…
   - ✅ NQ makes a lower low while ES makes a higher low
   - Both make lower lows
   - Both make higher highs
   - *Why:* One index refuses the lower low — real accumulation. ([Ep 35 · 8:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=480s))

3. To check bullish SMT on TradingView's compare line, set the source to…
   - ✅ Low
   - Close
   - Volume
   - *Why:* You're comparing lows, so plot on the low. ([Ep 35 · 7:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=420s))

4. A strong run happens before 7 AM. What does Ep 35 expect next?
   - ✅ A deep retracement, then an SMT setup near 9:30
   - The high of the day is in
   - No trading until the afternoon
   - *Why:* After an early run he expects a deep retracement and looks for SMT near 9:30 to set up the next leg. ([Ep 35 · 12:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=720s))


### ⏬ Hourly down to 1-minute: a discount long  `ep36`
Sources: [Ep 36 · 2:00](https://www.youtube.com/watch?v=pWnMpdN_g98&t=120s), [Ep 36 · 5:00](https://www.youtube.com/watch?v=pWnMpdN_g98&t=300s), [Ep 36 · 8:00](https://www.youtube.com/watch?v=pWnMpdN_g98&t=480s)

**Goals:** Buy a discount after the sell-side is cleared

**Oversold without indicators**

On the hourly, price drops below **equilibrium** into a gap: oversold, no indicators needed.

**The 5-minute long**

Shift, displacement, gap, then price drops into the gap, which sits in a **discount** of the displacement range. Long, aiming at the high of the day. It ended up trading higher, into a gap deep in a premium.

**Clearing the board**  _(worked example: `pdMC`)_

On the 1-minute, price consolidates in a premium, then drops to take sell-side. Lucky longs from the bottom get stopped out: the algorithm clears the board before going higher. You're **buying those sell stops**.

The big drop had **no model entry**: a rush to clear sell-side. If the 8:30 news didn't take the lows, a deep retracement is likely.

**Rules:**
- Buy in a discount after the sell-side is cleared
- A rush with no model entry is clearing liquidity

**Common mistakes:**
- Shorting the rush lower that left no setup

**Drills:** `pdMC`, `validSetupMC`

1. The 9:30 drop in Ep 36 left no model entry. How does ICT read it?
   - ✅ A rush to clear sell-side before going higher
   - The start of a crash
   - A reason to short every bounce
   - *Why:* No setup on the way down: it was clearing sell stops, then the model gave a long. ([Ep 36 · 8:00](https://www.youtube.com/watch?v=pWnMpdN_g98&t=480s))

2. On the hourly, price is below equilibrium and inside a gap. That condition is…
   - ✅ Oversold, without needing indicators
   - Overbought
   - Neutral
   - *Why:* Below equilibrium of the hourly range, in a gap: a discount, oversold. ([Ep 36 · 5:00](https://www.youtube.com/watch?v=pWnMpdN_g98&t=300s))


### 📆 Top-down long and NFP-week discipline  `ep37`
Sources: [Ep 37 · 0:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=0s), [Ep 37 · 1:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=60s), [Ep 37 · 5:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=300s), [Ep 37 · 11:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=660s), [Ep 37 · 13:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=780s), [Ep 37 · 20:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=1200s)

**Goals:** Hold a bullish daily bias until the high is taken; Stop trading by Wednesday in NFP weeks

**Daily gap plus breaker**  _(worked example: `breakerTap`)_

Price fills the daily gap, which lines up with a bullish **breaker**. If buy-side isn't taken overnight and price is above the gap's high at 8:30, expect an attempt at the high.

**NFP rules**  _(worked example: `weekPlanMC`)_

On **NFP weeks, stop trading by Wednesday's New York session**. NFP day itself: don't trade it as a learner. Study it.

**Daily bias tip**  _(worked example: `dailyBiasMC`)_

After price leaves a low and makes a swing low, it's easy to assume a return to the most recent swing high. Each day up to it is **bullish** until that high is taken; then expect a day or two of retracement into a gap.

**The day is Power of 3**

On the 15-minute: accumulation around the **midnight open**, a manipulation drop in the morning, then the rally. The 2-minute gave the only entry: price fell into a **discount + gap + order block** off the displacement leg; sell at the 5-minute gap above.

**Rules:**
- NFP weeks: done by Wednesday NY
- Bullish until the swing high is taken, then expect a retrace

**Common mistakes:**
- Trading NFP Friday as a learner

**Drills:** `dailyBiasMC`, `breakerTap`, `weekPlanMC`, `sundayGapMC`

1. By when does ICT train students to stop trading for the week?
   - ✅ Wednesday's New York session
   - Friday's close
   - Monday's open
   - *Why:* If you haven't bagged anything from Sunday's open to Wednesday's NY session, don't trade. ([Ep 37 · 11:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=660s))

2. For a learner, FOMC and NFP days are best used for…
   - ✅ Study, not trading
   - Maximum size
   - Overnight holds
   - *Why:* He repeatedly says don't try to trade them while learning. ([Ep 37 · 2:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=120s))

3. After a swing low forms, how long does Ep 37 stay bullish?
   - ✅ Until the next swing high is taken, then expect a retracement
   - Exactly three days
   - Until the next Monday
   - *Why:* Each day is bullish until that high is taken; then a day or two of retracement into a gap. ([Ep 37 · 5:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=300s))


### ⚙️ Changing gears with bias  `ep38`
Sources: [Ep 38 · 2:00](https://www.youtube.com/watch?v=36184dDAqtM&t=120s), [Ep 38 · 5:00](https://www.youtube.com/watch?v=36184dDAqtM&t=300s), [Ep 38 · 11:00](https://www.youtube.com/watch?v=36184dDAqtM&t=660s), [Ep 38 · 17:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1020s), [Ep 38 · 22:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1320s), [Ep 38 · 23:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1380s), [Ep 38 · 28:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1680s), [Ep 38 · 29:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1740s), [Ep 38 · 41:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2460s), [Ep 38 · 42:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2520s), [Ep 38 · 43:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2580s)

**Goals:** Spot when the original bias has failed; Use the lunch rules and the classic buy day

**The draw that never came**

You expected a run to 4070. Instead several lows get taken as price inches toward it, the market reverses, and you were never offered a short. The previous day's high and a bearish gap above become **new draws**.

**The new narrative**  _(worked example: `changeGearsMC`)_

Displacement and a short-term shift on the 15-minute. If price digs into that gap, repels and takes the short-term high to the left, the stage is set for an **afternoon run** to the previous day's high. Buy in the gap the shift created.

**Partials before the obvious high**

An imbalance sits just under relative equal highs: take **partials before** the buy-side, in case it's only a stop run.

Inside a daily range the market is harder to read. Bullish: buy at or near the opening price. A 15-minute shift with a gap after price goes down is a **day trade** setup, not a scalp.

**Lunch: consolidation vs retracement**  _(worked example: `lunchMC`)_

Bullish, the morning ran, then **consolidation** into lunch: after lunch, expect the **lunch lows** to be swept.

If it's **retracing** into lunch instead, the algorithm works through lunch: it can drop into the gap and take the short-term low during lunch.

**Know before you enter**

Once price crosses the level you might think it's running to the previous high, but you don't know yet: no entry. When it drops into the gap and rallies, **now** you know. Displacement? An energetic run? Measure it and buy the discount.

**The classic buy day**  _(worked example: `amdMC`)_

Open at **midnight**, trade **down** to make the low of the day, **rally**. Buy the OTE or gap after the low, ideally buying the sell stops under a short-term low with SMT as a bonus.

**Rules:**
- Failed draw + 15m shift + gap = new narrative
- Consolidation into lunch → lunch lows swept; retracement → works through lunch
- Partials before obvious buy-side

**Common mistakes:**
- Clinging to the morning bias after it fails
- Entering before the narrative is confirmed

**Drills:** `changeGearsMC`, `lunchMC`, `amdMC`, `entryMenuMC`

1. Your expected draw lower isn't reached; the 15m shifts higher and a retrace into its FVG holds. The likely new narrative?
   - ✅ An afternoon run higher (e.g., to the previous day's high)
   - The original short is still valid
   - No information
   - *Why:* That's how ICT changed gears in Ep 38, targeting the previous day's high. ([Ep 38 · 28:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1680s))

2. Price is retracing (not consolidating) into lunch. ICT reads that as…
   - ✅ A fast market that may work through lunch
   - A no-trade signal for the week
   - A reversal of bias
   - *Why:* A retracement going into lunch signals they're going to work through lunch. ([Ep 38 · 22:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1320s))

3. In ICT's 'classic buy day', what happens after the midnight open?
   - ✅ Price trades down to make the low of the day, then rallies
   - Price rallies straight up from the open
   - Price consolidates until 3 PM
   - *Why:* Ep 38: open at midnight, trade down, create the low of the day, rally; buy the OTE or FVG after the low. ([Ep 38 · 42:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2520s))

4. Must price fully fill an FVG before continuing?
   - ✅ No — trading into it is enough; the draw matters more
   - Yes, always to the far edge
   - Yes, to the exact 50%
   - *Why:* ICT contrasts himself with 'liquidity void' teaching: he doesn't insist imbalances fully rebalance. ([Ep 38 · 5:00](https://www.youtube.com/watch?v=36184dDAqtM&t=300s))

5. Which bullish entry did ICT call 'not preferred'?
   - ✅ A buy stop above the swing high after the FVG tag (buying strength)
   - OTE
   - FVG in discount
   - *Why:* He lists it but says it's not his preferred strategy. ([Ep 38 · 43:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2580s))


### ⏱️ Time first: the 5-point starter model  `ep39`
Sources: [Ep 39 · 1:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=60s), [Ep 39 · 8:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=480s), [Ep 39 · 16:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=960s), [Ep 39 · 18:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1080s), [Ep 39 · 20:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1200s), [Ep 39 · 32:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1920s), [Ep 39 · 43:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2580s), [Ep 39 · 44:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2640s), [Ep 39 · 48:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2880s), [Ep 39 · 53:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3180s), [Ep 39 · 59:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3540s), [Ep 39 · 65:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3900s), [Ep 39 · 68:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4080s), [Ep 39 · 72:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4320s)

**Goals:** Put time before price; Run the three-window, 5-point model

**Narrative decides**

Bias bearish, draw clear: 4070 and the daily gap below. Not every relative equal low is a hit-and-reverse: here the narrative said **run through and continue**. If short, take partials at 4070, leave runners and submit to the daily range: the delivery into the daily gap came **between 3 and 4 PM**.

**Afternoon rules**  _(worked example: `lunchMC`)_

Before any afternoon trade, ask: is the daily range expanding higher or lower? Did it reverse in the morning? Is it consolidating before big news tomorrow?

Bearish: the market clears the stops of morning shorts during lunch; at 1 PM the algorithm reprices to take the buy stops above. Large-range days often have a busy lunch.

**The breaker**  _(worked example: `breakerTap`)_

Price runs a pool of liquidity, then trades back below the short-term low. If it trades back up into that area and the narrative is **bearish**, it's valid. Without knowing what price is reaching for, it's a gamble.

**Time first**

The algorithm leans on **time of day, day of week, week of month, month of year** and **seasonals**. Price levels mean little until the time is right.

Engage on days with **medium or high impact** news. No news? Practise, but not at your normal risk.

**The starter model**  _(worked example: `starterMathMC`)_

Three windows: **8:30, 9:30** and the **afternoon (1:30)**. At 8:30 on a bearish day: price above the midnight open takes a short-term high, then a short-term low breaks with a gap. Short the retrace, aim at the sell-side, and **take 5 points**, then just watch.

One ES contract × 5 points × 5 days = **$1,250** a week.

**The session rules**  _(worked example: `sessionPlanMC`)_

One live trade in the morning (8:30 **or** 9:30). Lost at 8:30? You may try 9:30. Won in the morning? The afternoon is **paper**. Missed or lost the morning? You may trade 1:30.

Count how many 5-point moves appear at these times. It builds pseudo-experience that turns into real experience.

**Rules:**
- Time first: day, week, month, season
- Three windows; one 5-point win; then paper
- Breaker only with a known draw

**Common mistakes:**
- Treating every relative equal low as a reversal
- Trading on with live money after a morning win

**Drills:** `starterMathMC`, `sessionPlanMC`, `breakerTap`, `lunchMC`

1. Price runs through relative equal lows. Must it reverse?
   - ✅ No — on a large range day it can run through and continue to a bigger draw
   - Yes, always
   - Only on Mondays
   - *Why:* In Ep 39 ICT warns that teaching 'always reverse at equal lows' is wrong; narrative decides. ([Ep 39 · 6:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=360s))

2. A bearish breaker requires…
   - ✅ A run above a prior high (buy-side) followed by a break below the swing low
   - Three equal lows
   - A gap up at the open
   - *Why:* It runs a buy-side pool and then reverses below the short-term low. ([Ep 39 · 20:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1200s))

3. A breaker pattern without a clear draw on liquidity is…
   - ✅ A gamble — not a breaker setup
   - Still high probability
   - A buy signal
   - *Why:* If you leave out where the market is reaching for, it's not a breaker, it's a guess. ([Ep 39 · 20:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1200s))

4. Which of these is NOT one of the time factors ICT lists in Ep 39?
   - ✅ The trading volume of the previous day
   - Day of the week
   - Week of the month
   - *Why:* He lists time of day, day of week, week of month, month of year and seasonal influences. Volume is not on the list. ([Ep 39 · 32:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1920s))

5. Which time windows did ICT list for his son's model?
   - ✅ 8:30, 9:30 and 1:30 (plus the 3–4 PM hour)
   - Only 4 PM
   - Midnight only
   - *Why:* He takes him to the market at 8:30, 9:30 and the afternoon, and mentions the 3–4 PM macro. ([Ep 39 · 73:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4380s))

6. Under the rule ICT gave his son, if the morning trade is profitable, the afternoon is…
   - ✅ Demo/paper only
   - Double size
   - Mandatory to trade
   - *Why:* If he makes money in the morning, he paper trades the afternoon — discipline over greed. ([Ep 39 · 67:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4020s))

7. Why does ICT pick 5 points as the minimum objective?
   - ✅ Less than that and commissions kill you; it's easy to find
   - It's a Fibonacci number
   - The exchange requires it
   - *Why:* Anything less is ultra short-term scalping and commission costs will kill you. ([Ep 39 · 48:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2880s))

8. One ES contract, 5 points a day, 5 days. Gross weekly?
   - ✅ $1,250
   - $250
   - $5,000
   - *Why:* $50 × 5 = $250/day × 5 = $1,250. ([Ep 39 · 53:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3180s))


### 🗝️ The keys to daily bias  `ep40`
Sources: [Ep 40 · 4:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=240s), [Ep 40 · 8:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=480s), [Ep 40 · 15:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=900s), [Ep 40 · 17:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1020s), [Ep 40 · 19:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1140s), [Ep 40 · 25:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1500s), [Ep 40 · 31:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1860s), [Ep 40 · 32:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1920s), [Ep 40 · 35:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2100s), [Ep 40 · 41:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2460s), [Ep 40 · 45:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2700s)

**Goals:** Frame bias from the weekly expansion; Use the calendar and intermarket to time it

**Manipulation before 8:30**

A daily swing high forms after buy-side is taken, so the next day is expected lower. The rally **before 8:30** that runs a short-term high into a gap is the manipulation. First partial at the gap below, final target the sell-side. You need price **above equilibrium** to short.

**You don't need a daily bias**  _(worked example: `weeklyDrawMC`)_

Trying to have a bias every day is unrealistic. Work out the direction of the **weekly expansion**:

- running to an old **low** or an old **high**?
- reaching for an **imbalance** above or below?
- or not moving because there's no data that week?

Ask **who is in the crosshairs**: who has been making money, and where are their stops?

**Then find the news**  _(worked example: `newsDayMC`)_

Where are the high and medium impact events for your market, and on what day and time? Expecting the week to expand lower, you want the news to run price up into a gap or above stops, then a displacement down and a gap to short, inside the kill zone.

**Ignore the whipsaw**  _(worked example: `rangePickMC`)_

A move that whipsaws both sides (FOMC-style) is manipulation: ignore those wicks. **The real range is the swing that follows.**

A gap that **overlaps equilibrium** isn't a premium gap; wait for price to dig into the premium. **London** creates the day's high or low most of the time when your bias is right.

**Risk-on, risk-off**  _(worked example: `riskOnMC`)_

- **Risk-on**: foreign currencies, index futures and stocks up; dollar down.
- **Risk-off**: dollar up, almost everything else down.

A Canadian release sending USD/CAD lower (dollar weak) made it easy for ES to rally that morning. Go into the day with a risk-on or risk-off idea and look for supporting intermarket evidence.

**Rules:**
- Frame the weekly expansion, then time it with the calendar
- Ignore whipsaw wicks; a gap must be fully in premium
- Risk-on: dollar down, indices up

**Common mistakes:**
- Forcing a bias every single day
- Using a gap that overlaps equilibrium

**Drills:** `weeklyDrawMC`, `newsDayMC`, `rangePickMC`, `riskOnMC`, `londonMC`

1. Price whipsaws both sides on a rate announcement, then swings. Which range do you measure?
   - ✅ The swing that follows, ignoring the whipsaw wicks
   - From the highest wick to the lowest wick
   - From the day's open to the current price
   - *Why:* Ep 40: the whipsaw is manipulation and already done. Ignore those wicks; the real range is the swing after it. ([Ep 40 · 31:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1860s))

2. Which calendar events does ICT focus on for setups?
   - ✅ High and medium impact (red/orange)
   - Only low impact (yellow)
   - None — he ignores news
   - *Why:* He's interested in red or medium impact, not yellow. ([Ep 40 · 8:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=480s))

3. How often does ICT say London creates the high or low of the day (with correct bias)?
   - ✅ About 70% of the time
   - Never
   - Exactly 100%
   - *Why:* London creates the high or the low most of the time — 70% if your directional bias is correct. ([Ep 40 · 34:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2040s))

4. USDCAD drops on a high-impact Canadian release. What does that suggest for ES that morning?
   - ✅ Easier to rally (risk-on)
   - Easier to fall
   - Nothing
   - *Why:* Lower dollar → risk-on → easier for the S&P to go higher. ([Ep 40 · 41:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2460s))

5. What usually happens between 10 and 11 AM NY in FX?
   - ✅ London close profit-taking; the opposite end of the day's range often forms
   - The Asian session opens
   - Nothing
   - *Why:* London close is the profit-taking hour; have ~80% off. ([Ep 40 · 17:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1020s))

6. Risk-on morning: EURUSD makes a lower low, GBPUSD doesn't. Which is the better buy?
   - ✅ GBPUSD — it showed relative strength
   - EURUSD
   - Neither
   - *Why:* The one that fails to make a lower low is the relative strength leader. ([Ep 40 · 45:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2700s))


### 🛡️ Risk management and stop management  `ep41`
Sources: [Ep 41 · 1:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=60s), [Ep 41 · 5:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=300s), [Ep 41 · 11:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=660s), [Ep 41 · 16:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=960s), [Ep 41 · 18:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1080s), [Ep 41 · 21:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1260s), [Ep 41 · 25:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1500s), [Ep 41 · 27:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1620s), [Ep 41 · 32:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1920s), [Ep 41 · 34:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2040s), [Ep 41 · 36:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2160s), [Ep 41 · 42:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2520s), [Ep 41 · 46:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2760s)

**Goals:** Size a trade from the stop; Run the drawdown protocol and the stop rule

**When the idea fails**

Around a 10 AM Fed event, price ran intraday buy-side but not the hourly level ICT wanted. A failed expectation on a high-impact event: step away. The afternoon then drew up to the hourly target after a lunch stop run into a deep-discount gap.

A smaller gap sitting right on top of a bigger one? Price will likely run through it into the bigger one.

**Wait for 1:30**

ICT prefers to start the afternoon at **1:30**: cleaner price action. A gap that forms without displacement below the short-term low isn't tradable.

**The gold standard**  _(worked example: `oteTap`)_

A short-term shift at a key time, then a drop into an **order block with a gap, in OTE**. That's the gold-standard pattern.

Worked example: limit a tick under the gap at 3754.75, stop about **9 points** away, target about **25.5 points** above: roughly **2.5R**.

**Size from the stop**  _(worked example: `sizingCalc`)_

$10,000 × 1% = $100 risk. $100 ÷ 9 points = $11 a point. An ES mini is $50 a point: too big. A micro is $5: **2 micros**.

**The drawdown protocol**  _(worked example: `drawdownSim`)_

Lose at 1%? Next trade **0.5%**, until you've made back **half** of the loss. Lose again? **0.25%**. Three losses in a row cost only 1.75%. Never double up to win it back.

**The stop rule**  _(worked example: `stopRuleCalc`)_

Range = entry → target. When price has covered **50%** of it, **trim the stop by 25%**. At **75%**, move it to **breakeven**. Meanwhile watch delivery: down-close candles supporting price? Runs below short-term lows with energy? Re-accumulation in gaps? Then you're on the right side: hold.

**Rules:**
- Size = risk ÷ (stop × point value)
- After a loss: half risk; again: quarter
- 50% of the way: trim the stop 25%; 75%: breakeven

**Common mistakes:**
- Doubling up after a loss
- Jamming the stop to breakeven too early

**Drills:** `sizingCalc`, `drawdownSim`, `stopRuleCalc`, `oteTap`

1. What does ICT call the 'gold standard' pattern of the channel?
   - ✅ FVG + order block + OTE
   - Head and shoulders
   - A moving average cross
   - *Why:* In the final episode he names FVG with an order block and OTE as the flagship pattern. ([Ep 41 · 16:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=960s))

2. $10,000 account, 1% risk, 9-point stop on ES. How many contracts?
   - ✅ 2 MES micros (ES minis don't fit)
   - 1 ES mini
   - 5 ES minis
   - *Why:* $100 ÷ 9 = $11.1/pt; ES needs $50/pt; MES $5/pt → 2 micros. ([Ep 41 · 25:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1500s))

3. You lose a trade risked at 1%. Next trade risk per the protocol?
   - ✅ 0.5%
   - 2%
   - 1%
   - *Why:* After a loss, reduce the next trade to half of one percent. ([Ep 41 · 32:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1920s))

4. You lost $100 (1%). When can you go back to full 1% risk?
   - ✅ After recovering $50 (half the loss)
   - Immediately
   - After a full month
   - *Why:* You must make back fifty percent of what you lost before returning to full risk. ([Ep 41 · 32:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1920s))

5. Three consecutive losses under the protocol (1%, 0.5%, 0.25%) total…
   - ✅ −1.75%
   - −3%
   - −6%
   - *Why:* 1 + 0.5 + 0.25 = 1.75%. ([Ep 41 · 34:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2040s))

6. Entry 100, target 120, stop 92 (long). Price reaches 110. Per the rule, the stop moves to…
   - ✅ 94
   - 100
   - 92
   - *Why:* 110 is 50% of the range → trim the 8-point stop distance by 25% (2 points): 92 → 94. ([Ep 41 · 46:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2760s))

7. Same trade: price reaches 115. The stop goes to…
   - ✅ 100 (breakeven)
   - 94
   - 110
   - *Why:* At 75% of the expected range, the stop goes to breakeven. ([Ep 41 · 46:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2760s))

8. 1% per day for 20 trading days compounds to roughly…
   - ✅ 22%
   - 20%
   - 100%
   - *Why:* Compounding turns 20 × 1% into about 22% for the month. ([Ep 41 · 27:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1620s))


# Part 2 — Topics library

## Topic 00 — Start here
*How this course works, NY time, and the futures basics*

### 🧭 What you are learning (and what you aren't)  `orientation`
Sources: [Ep 1 · 1:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=60s), [Ep 1 · 3:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=180s), [Ep 1 · 7:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=420s), [Ep 2 · 9:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=540s), [Ep 1 · 27:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=1620s)

**Goals:** Know the scope of the 2022 model; Know what 'success' looks like in the first year

**One stripped-down model**

The 2022 mentorship deliberately leaves most of the ICT 'candy store' out. You learn **one** repeatable framework: where price is likely to go (liquidity), **when** to look (time windows), and **one** entry pattern (a fair value gap after a market structure shift).

It is taught on **index futures** (ES, NQ) but the same logic is shown on forex.

**Yearner → Learner → Earner**

Wanting results is the *yearner* stage. The *learner* backtests and journals. The *earner* trades independently, without signals or a teacher's calls.

The goal of this app is to get you to stage two and keep you there long enough to reach stage three.

**Consistency over perfection**

You do not need a trade every day. **One good setup a week** is a realistic target while learning. You will be wrong sometimes — the model is about logic you can repeat, not a promise of winners.

**Rules:**
- Learn on paper/demo first
- Think in repeatable setups, not individual trades
- Aim for one quality setup a week

**Common mistakes:**
- Expecting a setup every session
- Jumping to live money after a few good demo trades
- Relying on someone else's calls

1. What is the core idea the 2022 mentorship teaches?
   - ✅ One repeatable model built on liquidity, time and a fair value gap entry
   - Dozens of patterns to pick from each day
   - Indicator crossovers with ICT names
   - *Why:* ICT strips everything down to one model so a beginner can find the same setup again and again. ([Ep 1 · 3:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=180s))

2. A realistic early target for setups is…
   - ✅ About one good setup a week
   - Five trades a day
   - One trade every session without exception
   - *Why:* ICT says a trained trader should find at least one good setup a week — consistency, not volume. ([Ep 1 · 27:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=1620s))

3. Which instruments are the main teaching vehicle?
   - ✅ Index futures like ES and NQ
   - Only crypto
   - Only individual stocks
   - *Why:* The mentorship is predominantly index futures, with forex examples showing the same logic. ([Ep 2 · 1:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=60s))


### 🛡️ Demo first, responsibility always  `demo-first`
Sources: [Ep 13 · 4:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=240s), [Ep 24 · 7:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=420s), [Ep 24 · 31:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1860s), [Ep 25 · 1:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=60s), [Ep 41 · 49:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2940s)

**Goals:** Know the learning sequence; Own every button you press

**The learning sequence**

1. **Backtest**: mark up old charts with the model.
2. **Forward test**: watch it live, paper trade.
3. Build a written trading plan.
4. Only after months of consistent demo results do *you* decide about live money.

ICT suggests roughly **3 months of backtesting plus 2–3 months of forward testing** before you can call a model yours.

**Nobody makes you click**

Commentary like 'watch this level' is a study prompt, not a signal. If you take a trade, the result — good or bad — is yours. That is also why your eventual success will be yours.

**Are you ready?**

If you feel butterflies, nausea or a tug-of-war while in a position, your risk is too high or your preparation too thin. Before entering you should already know: the trigger, the stop, the size, the target and whether you'll take partials.

**Rules:**
- Backtest → forward test → plan → (maybe) live
- Know entry, stop, size and target before you enter

**Common mistakes:**
- Treating a study prompt as a trade call
- Deciding the stop after you're in

1. Roughly how long does ICT suggest backtesting plus forward testing before a model is 'yours'?
   - ✅ About 6 months (≈3 back + 2–3 forward)
   - One week
   - Two days of demo trading
   - *Why:* He suggests three months of serious backtesting and two to three months of forward testing. ([Ep 25 · 56:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=3360s))

2. Which of these must be decided BEFORE you enter?
   - ✅ Trigger, stop, size and target
   - Only the entry price
   - Nothing — decide once you see how it moves
   - *Why:* Retail traders work it out after entry. A prepared trader knows every element in advance. ([Ep 13 · 6:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=360s))

3. Feeling butterflies while in a trade usually means…
   - ✅ You aren't ready or you're risking too much
   - The trade will win
   - You should add to the position
   - *Why:* ICT calls that anxiety a sign you're not ready and need to desensitise yourself to results. ([Ep 13 · 6:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=360s))


### 🕗 Everything runs on New York time  `ny-time`
Sources: [Ep 5 · 9:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=540s), [Ep 21 · 13:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=780s), [Ep 25 · 48:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2880s), [Ep 18 · 31:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1860s)

**Goals:** Set charts to New York time; Convert NY windows to your local time, including daylight saving

**Set the chart clock to New York**

Every time window in this course is **New York local time** (America/New_York). Set your charting platform's time zone to New York and the windows will line up, no matter where you live.

**Daylight saving is handled for you**

New York switches between EST (UTC−5) and EDT (UTC−4). If your chart is set to New York, you never have to think about it.

For India (IST, UTC+5:30, no DST): NY 8:30 AM is **6:00 PM IST** in summer (EDT, mid-March to early November) and **7:00 PM IST** in winter (EST). NY midnight is 9:30 AM IST in summer and 10:30 AM IST in winter. The app shows both clocks.

**The algorithmic day starts at midnight NY**

The trading day, for this model, begins at **00:00 New York time** — not in Wellington or Sydney. That midnight candle's open is one of the two reference prices you'll use every day.

**Rules:**
- Chart time zone = New York
- The day starts at midnight NY

**Common mistakes:**
- Using local time on the chart
- Forgetting the US DST switch when converting manually

**Drills:** `tzConvert`

1. Which clock do the model's time windows use?
   - ✅ New York local time
   - Your local time
   - London time
   - *Why:* ICT repeats this constantly: set TradingView to New York or nothing lines up. ([Ep 5 · 9:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=540s))

2. When does the algorithmic trading day begin?
   - ✅ Midnight New York time
   - When Wellington opens
   - At 9:30 AM New York
   - *Why:* He states the algorithm runs on New York time and the day begins at midnight. ([Ep 25 · 47:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2820s))

3. In June (US daylight time), NY 8:30 AM is what time in India?
   - ✅ 6:00 PM IST
   - 7:00 PM IST
   - 8:00 PM IST
   - *Why:* In June New York is on EDT (UTC−4). 08:30 EDT = 12:30 UTC = 18:00 IST, because IST is UTC+5:30. ([Ep 21 · 13:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=780s))

4. In January (US standard time), NY 8:30 AM is what time in India?
   - ✅ 7:00 PM IST
   - 6:00 PM IST
   - 8:30 PM IST
   - *Why:* In winter New York is on EST (UTC−5). 08:30 EST = 13:30 UTC = 19:00 IST. ([Ep 21 · 13:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=780s))


### 📄 Index futures basics  `futures-basics`
Sources: [Ep 2 · 4:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=240s), [Ep 5 · 2:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=120s), [Ep 5 · 4:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=240s), [Ep 10 · 46:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2760s), [Ep 38 · 41:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2460s)

**Goals:** Ticks, handles and contract values; Month codes, expiry and rollover

**Ticks and handles**

A **handle** (a point) is **4 ticks**.

- **ES** (E-mini S&P 500): $12.50 per tick, **$50 per point**.
- **NQ** (E-mini Nasdaq-100): **$20 per point**.
- **Micros** (MES, MNQ) are one tenth: $5 and $2 per point.

Micros let a small account follow the same logic with less leverage.

**Month codes and expiry**

Index futures trade in four delivery months: **H = March, M = June, U = September, Z = December**. `ESH2022` = E-mini S&P, March 2022.

Contracts expire on the **third Friday** of the delivery month. Don't trade the expiring contract after that.

**When to roll**

About a week before expiry, compare **open interest** (barchart.com). When the next contract's open interest is larger than the front month's, switch to it — that's where the liquidity is.

**Respect the leverage**

NQ can move 100 points in a minute in fast markets. Cheap 'discount' margin lets you hold far more than your account can survive. ICT's view: roughly $10k is the absolute minimum for one NQ mini in volatile conditions — learners should use micros.

**Rules:**
- 1 point = 4 ticks
- ES $50/pt, NQ $20/pt; micros are 1/10
- Roll when the next month's open interest is larger

**Common mistakes:**
- Trading the expiring month
- Sizing by margin instead of by risk

**Drills:** `contractMath`

1. How much is one point (handle) worth on one ES contract?
   - ✅ $50
   - $20
   - $5
   - *Why:* ES is $12.50 per tick × 4 ticks = $50 per point. ([Ep 2 · 5:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=300s))

2. What does the letter Z mean in a futures symbol like ESZ2022?
   - ✅ December delivery
   - March delivery
   - Micro contract
   - *Why:* H = March, M = June, U = September, Z = December. ([Ep 5 · 2:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=120s))

3. When do index futures contracts expire?
   - ✅ The third Friday of the delivery month
   - The last day of every month
   - The first Monday of the quarter
   - *Why:* ICT: the third Friday of the delivery month is expiration. ([Ep 5 · 3:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=180s))

4. When should you roll to the next contract month?
   - ✅ When its open interest becomes larger than the front month's
   - On the first day of the delivery month
   - Whenever price looks better there
   - *Why:* He monitors open interest the week before expiry and trades the contract with more liquidity. ([Ep 5 · 4:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=240s))

5. An MNQ (micro Nasdaq) contract is worth how much per point?
   - ✅ $2
   - $20
   - $50
   - *Why:* Micros are one tenth of the mini: NQ $20 → MNQ $2 per point. ([Ep 3 · 10:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=600s))


## Topic 01 — Reading price structure
*Candles, swings, the swing hierarchy, MSS and displacement*

### 🕯️ Candles: bodies, wicks and timeframes  `candles`
Sources: [Ep 10 · 10:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=600s), [Ep 19 · 11:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=660s), [Ep 22 · 9:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=540s), [Ep 12 · 21:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1260s)

**Goals:** Read open/high/low/close; Know why bodies matter more than wicks in this model

**Open, high, low, close**  _(worked example: `candleAnatomy`)_

Each candle records four prices for one interval. **Up-close** (bullish) candles close above their open; **down-close** (bearish) candles close below it. The model leans heavily on *which* candles are up-close or down-close — that's how order blocks are found later.

**Bodies carry the story**

When price reacts to a level, ICT looks at whether the **candle bodies** respect it. Wicks often poke through a gap or level and snap back — that's normal, especially in volatile markets. Bodies holding inside a zone is the signature of the algorithm respecting it.

**Higher timeframe sets direction**

The daily chart is where institutions work and where the draw on liquidity is usually found. Lower timeframes (15m down to 1m) are for timing entries. Lower-timeframe swings are subordinate to the higher timeframe.

**Rules:**
- Judge respect of a level by candle bodies
- Bias from the daily, timing from 15m→1m

**Common mistakes:**
- Invalidating a zone because a wick poked through it

**Drills:** `candleAnatomy`, `bodyRespect`

1. Price trades into a fair value gap; wicks poke above it but every body closes inside. What does that tell you?
   - ✅ The gap is being respected — bodies matter more than wicks
   - The gap is invalid because a wick went through
   - Nothing — candles are random
   - *Why:* ICT repeatedly points to bodies holding inside an imbalance while wicks reach for liquidity — that's permissible price action. ([Ep 22 · 9:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=540s))

2. Which timeframe holds the bulk of the volume and sets bias?
   - ✅ The daily chart
   - The 1-minute chart
   - Whichever chart looks cleanest
   - *Why:* He says the daily chart has the bulk of the volume and is what institutions and banks work off. ([Ep 12 · 21:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1260s))

3. A down-close candle is one that…
   - ✅ Closes below its open
   - Has a long lower wick
   - Closes below the previous candle's low
   - *Why:* Up-close/down-close is purely about close vs open of that same candle. ([Ep 13 · 15:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=900s))


### 〰️ Swing highs and swing lows (3 candles)  `swings`
Sources: [Ep 5 · 14:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=840s), [Ep 10 · 18:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1080s), [Ep 16 · 1:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=60s), [Ep 40 · 4:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=240s)

**Goals:** Identify 3-candle swing points; Know why stops rest beyond them

**Three candles, not five**  _(worked example: `swingTap`)_

A **swing high** is a candle whose high is higher than the candle immediately left and immediately right. A **swing low** is the mirror. Candle colour doesn't matter.

ICT is explicit: you don't need a 5-bar fractal — by the time it confirms, you've missed the move.

**Swings are where stops live**

Above swing highs rest **buy stops** (shorts' protective stops and breakout buy orders). Below swing lows rest **sell stops**. That resting liquidity is what the market reaches for.

**The first swing to the left**

At key times (8:30 AM, 1:30 PM) you look to the left for the **first obvious swing high and swing low** on the 15-minute chart. Those two levels frame the session's stop hunt.

**Rules:**
- Swing = 3 candles
- Buy stops above swing highs, sell stops below swing lows

**Common mistakes:**
- Waiting for 5-candle fractals
- Thinking candle colour matters for a swing

**Drills:** `swingTap`, `swingTap`

1. How many candles define an ICT swing high?
   - ✅ Three: a high with a lower high on each side
   - Five, like a Williams fractal
   - Any candle with a long upper wick
   - *Why:* ICT: a swing is three candles; waiting for five means you've missed the boat. ([Ep 10 · 18:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1080s))

2. Does the colour of the three candles matter for a swing?
   - ✅ No — only the highs (or lows) matter
   - Yes — the middle candle must be bullish
   - Yes — all three must be the same colour
   - *Why:* He says it does not matter if the candles are up or down closes. ([Ep 5 · 14:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=840s))

3. What usually rests just below a swing low?
   - ✅ Sell stops (sell-side liquidity)
   - Buy stops
   - Nothing of interest
   - *Why:* Long traders protect positions below lows; those sell stops are sell-side liquidity. ([Ep 2 · 20:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1200s))


### 🪜 Short-, intermediate- and long-term swings  `swing-hierarchy`
Sources: [Ep 11 · 10:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=600s), [Ep 11 · 14:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=840s), [Ep 12 · 13:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=780s), [Ep 12 · 23:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1380s), [Ep 12 · 40:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2400s)

**Goals:** Classify STH/ITH/LTH; Use an intermediate-term high to invalidate or confirm an idea

**Nesting swings**  _(worked example: `hierarchyTap`)_

- **Short-term high (STH)**: any 3-candle swing high.
- **Intermediate-term high (ITH)**: a short-term high with *lower* short-term highs on both sides.
- **Long-term high (LTH)**: an intermediate-term high with lower intermediate-term highs on both sides.

Old-school chartists marked these with one, two and three circles. Lows mirror this.

**The rebalance shortcut**

ICT adds a second way to spot an intermediate-term swing: **the swing that forms when price rebalances a fair value gap** is immediately an intermediate-term high (or low). In a bearish market that high should **not** be traded through.

**Extreme weakness**

If a rebalance high is **not even higher** than the short-term highs around it, the market is showing extreme weakness — anticipate failure and a break lower. If that intermediate-term high *is* broken, your bearish idea is wrong: step aside.

**Significant breaks**

Breaking a short-term low is minor. Breaking an **intermediate-term low** is a significant break in structure — that's when you start projecting targets lower.

**Rules:**
- ITH = STH with lower STHs both sides, or the high formed on an FVG rebalance
- A violated ITH cancels the idea

**Common mistakes:**
- Reading structure as only 'higher highs/lower lows'
- Forcing a trade after the key ITH is broken

**Drills:** `hierarchyTap`, `hierarchyMC`

1. An intermediate-term high is…
   - ✅ A short-term high with a lower short-term high on each side
   - Any high on the 1-hour chart
   - The highest high of the week
   - *Why:* This nesting idea comes from Larry Williams' market structure and is how ICT classifies swings. ([Ep 11 · 12:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=720s))

2. Price rebalances a bearish fair value gap and turns down. How does ICT classify that turning high?
   - ✅ As an intermediate-term high that shouldn't be violated if bearish
   - As a long-term high automatically
   - As noise
   - *Why:* Every rebalance of an imbalance creates an intermediate-term swing in his framework. ([Ep 12 · 13:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=780s))

3. Your short is based on a rebalance high. Price trades above it. What now?
   - ✅ The idea is likely wrong — step aside and wait
   - Add to the short
   - Move the stop higher
   - *Why:* If that intermediate-term high is broken, your trade idea is probably flawed; don't force it. ([Ep 12 · 42:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2520s))

4. Which break is the more significant shift in structure?
   - ✅ Breaking an intermediate-term low
   - Breaking any short-term low
   - Breaking the previous candle's low
   - *Why:* ICT calls a break of an intermediate-term low a significant break in market structure. ([Ep 12 · 31:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1860s))


### 🔀 Market structure shift (MSS)  `mss`
Sources: [Ep 3 · 2:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=120s), [Ep 3 · 5:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=300s), [Ep 3 · 13:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=780s), [Ep 6 · 18:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1080s), [Ep 6 · 20:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1200s)

**Goals:** Spot a valid MSS; Know why liquidity must be taken first

**Shift, not just break**

ICT uses **market structure shift** for the intraday event: a likely draw in the other direction for the day. 'Break' implies a bigger, multi-day change. (Other courses call something similar CHoCH — that term isn't used in this playlist.)

**Liquidity first, then the break**  _(worked example: `mssTap`)_

A bullish MSS: price runs **below an old low** (sell stops), then trades back **above the short-term high** that formed just before that low. The break only matters **because liquidity was taken first.**

Bearish is the mirror: run above an old high, then break the short-term low.

**Close beyond, with energy**

In his precise rules (Ep 6) the break should be **energetic** and preferably **close** beyond the short-term swing. A wick that pokes through and comes back isn't convincing.

**Rules:**
- No liquidity taken → no MSS
- Displacement must close beyond the short-term swing

**Common mistakes:**
- Calling every broken swing an MSS
- Accepting a wick-only break

**Drills:** `mssTap`, `mssValidMC`

1. Why is breaking a short-term high significant in a bullish MSS?
   - ✅ Only because sell-side liquidity was taken just before
   - Because any break is bullish
   - Because it shows buying pressure
   - *Why:* ICT: the break is significant only on the basis that liquidity was taken out first. ([Ep 3 · 10:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=600s))

2. A bearish MSS needs price to…
   - ✅ Run above an old high, then break the short-term low with energy
   - Make one red candle
   - Touch a trendline
   - *Why:* Run buy stops, then displace below the short-term low. ([Ep 6 · 20:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1200s))

3. Price runs a high, then only wicks below the short-term low and closes back above. Valid MSS?
   - ✅ Not convincing — he wants an energetic move that closes beyond
   - Yes, any trade through counts
   - Yes, wicks are what matter
   - *Why:* A wick through and back isn't convincing; he prefers displacement that closes below. ([Ep 6 · 19:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1140s))

4. Which term does this playlist use for the intraday structural change?
   - ✅ Market structure shift (MSS)
   - Change of character (CHoCH)
   - Wyckoff spring
   - *Why:* ICT chose 'shift' for intraday and reserves 'break' for more context; CHoCH isn't used here. ([Ep 3 · 3:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=180s))


### 🐘 Displacement  `displacement`
Sources: [Ep 5 · 18:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1080s), [Ep 6 · 19:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1140s), [Ep 6 · 21:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1260s), [Ep 20 · 14:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=840s), [Ep 24 · 23:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1380s)

**Goals:** Tell displacement from a lazy move; Know where the entry gap forms

**An elephant in a kiddie pool**  _(worked example: `dispZones`)_

Drop an elephant into a children's pool and the water is *obviously* displaced. That's the move you want after a liquidity run: fast, big-bodied, one-sided candles. A lethargic drift doesn't qualify.

**The displacement leg**

From the **displacement high** (the high that ran liquidity) to the **displacement low** (where the short-term low was broken), that range is the displacement leg. **The entry fair value gap must form inside it.**

**It must move away**

After the gap forms, price should actually leave it. If the very next candle just sits at the gap, it hasn't shown intent yet — wait.

**The four price conditions**

ICT's core content (recapped in the mentorship notes) says price is always in one of **four conditions**:

- **Consolidation**: a tight range while orders build on both sides.
- **Expansion**: the impulse out of the range. This is where displacement lives.
- **Retracement**: the pullback into the move, where you hunt entries.
- **Reversal**: the move turns and the cycle starts again.

Every move starts from consolidation. You don't need to call the breakout direction: **wait for the expansion**, then ask where price is now, where it came from and where it's likely to go.

**Rules:**
- No displacement → no trade
- Hunt the FVG only inside the displacement leg
- Moves start from consolidation; wait for the expansion before acting

**Common mistakes:**
- Trading a slow grind as if it were displacement

**Drills:** `dispZones`

1. ICT's analogy for displacement is…
   - ✅ An elephant falling into a kiddie pool
   - A paint roller
   - A bus timetable
   - *Why:* The water is obviously displaced — the move should be just as obvious. ([Ep 5 · 18:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1080s))

2. Where do you hunt for the entry fair value gap?
   - ✅ Inside the displacement leg, between the liquidity-run extreme and the break
   - Anywhere on the chart
   - Only above the day's high
   - *Why:* The range from displacement high to displacement low is exactly where the FVG will form if there is a trade. ([Ep 6 · 20:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1200s))

3. Price took liquidity, then drifted slowly through a low with small overlapping candles. What do you have?
   - ✅ No displacement — no setup yet
   - A strong short signal
   - A guaranteed reversal
   - *Why:* A weak, anemic move isn't displacement; wait for energy. ([Ep 5 · 20:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1200s))


## Topic 02 — Liquidity
*Where the orders are and why price goes there*

### 🧲 Buy-side and sell-side liquidity  `bsl-ssl`
Sources: [Ep 2 · 14:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=840s), [Ep 2 · 17:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1020s), [Ep 6 · 2:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=120s), [Ep 6 · 5:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=300s), [Ep 12 · 36:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2160s)

**Goals:** Name the two kinds of liquidity; Explain the draw on liquidity

**Two pools**

**Buy-side liquidity (BSL)**: buy stops resting above old highs. **Sell-side liquidity (SSL)**: sell stops resting below old lows.

The algorithm can't see *your* stop, but it knows where stops will be — above highs, below lows, and around imbalances.

**Draw on liquidity**  _(worked example: `liqZones`)_

Think of price as a paper clip and certain levels as magnets. Price is drawing to one of **two things**: **liquidity** (stops beyond old highs/lows) or an **imbalance** (a fair value gap).

Before every chart session ask: up for buy stops or an FVG above, or down for sell stops or an FVG below?

**Smart money needs a counterparty**

To sell at a high price you need buyers at a high price. When buy stops trigger they become market buy orders — a flood of buyers that smart money sells into. That's why runs on highs often precede declines.

**Rules:**
- Price draws to liquidity or imbalance
- BSL above highs, SSL below lows

**Common mistakes:**
- Treating highs as 'resistance' instead of as a pool of orders

**Drills:** `liqZones`, `liqZones`, `drawMC`

1. Price is drawn to one of two things. Which?
   - ✅ Liquidity (stops) or an imbalance
   - Moving averages or trendlines
   - Round numbers or news
   - *Why:* ICT: it's drawing to stops (liquidity) or running to an imbalance. ([Ep 2 · 17:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1020s))

2. When buy stops above a high are triggered they become…
   - ✅ Market buy orders that smart money can sell into
   - Limit sell orders
   - Cancelled orders
   - *Why:* Triggered buy stops flood the market with buyers at a high price — the counterparty for shorts. ([Ep 2 · 22:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1320s))

3. Can the algorithm see your specific stop?
   - ✅ No, but it knows where stops will be — beyond highs/lows and imbalances
   - Yes, it reads every order
   - Only on forex
   - *Why:* It can't see Michael's or Renee's stop; it knows where stops are logically placed. ([Ep 12 · 35:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2100s))


### 🎣 The stop hunt before the real move  `stop-hunt`
Sources: [Ep 2 · 20:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1200s), [Ep 2 · 22:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1320s), [Ep 6 · 7:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=420s), [Ep 25 · 27:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=1620s), [Ep 39 · 18:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1080s)

**Goals:** Anticipate the opposite-side raid; Know the order of liquidity on a bearish day

**Write this in your notes**

Before a **significant move lower**, anticipate a stop hunt on **buy stops** — a short-term high gets taken. Before a significant rally, a short-term low and its sell stops usually get taken first.

**The sucker play**

In consolidation, price may first break *down* (tripping sell stops and inducing breakout shorts), then run *up* through the highs, punishing those shorts and collecting buy stops — and only then make the real move.

**Order matters**

On a bearish day you want to see **buy-side taken first** (a run above an old high or the prior day's low from below), then the sell-side targeted. If the low gets taken first and then price rallies, that's not bearish behaviour.

**Rules:**
- Bearish: expect buy stops raided first
- Bullish: expect sell stops raided first

**Common mistakes:**
- Shorting the first break lower in a consolidation

**Drills:** `sweepTap`, `orderOfLiquidityMC`

1. Before a significant move lower, what should you anticipate?
   - ✅ A stop hunt above a short-term high (buy stops)
   - A gap down at the open
   - A long consolidation
   - *Why:* ICT's note: anytime a significant move lower is expected, anticipate a raid on buy stops first. ([Ep 2 · 22:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1320s))

2. On a bearish day, which sequence fits the model?
   - ✅ Buy-side taken first, then sell-side targeted
   - Sell-side taken first, then a rally through the highs
   - Neither side is ever taken
   - *Why:* In Ep 25 he stresses the buy-side run first at 9:30; the low being taken first would not be bearish. ([Ep 25 · 28:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=1680s))

3. Why does price drop below a consolidation low before running the highs in his example?
   - ✅ To induce shorts and engineer more buy-side liquidity
   - Because sellers are stronger
   - It's random
   - *Why:* The 'sucker play' trips breakout shorts, whose stops then fuel the run on the highs. ([Ep 2 · 21:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1260s))


### 〽️ Relative equal highs and lows  `equal-highs-lows`
Sources: [Ep 2 · 24:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1440s), [Ep 3 · 1:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=60s), [Ep 5 · 25:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1500s), [Ep 19 · 88:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5280s), [Ep 39 · 19:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1140s)

**Goals:** Spot engineered liquidity; Read what retail sees there

**Too clean to last**  _(worked example: `eqTap`)_

Two or more highs at nearly the same price are **relative equal highs**. Retail sees 'strong resistance' and parks stops just above. To this model that's a clean pool of buy stops — clean, straight edges tend to get disrupted.

**Prefer the cleaner, higher pool**

If relative equal highs sit above a single old high, ICT prefers the equal highs as the reference: more stops, more obvious.

**Not automatic reversals**

Equal lows don't always get hit-and-reversed. Sometimes price **runs through and keeps going** (a large range day). Narrative — where the bigger draw is — decides which.

**Rules:**
- Relative equal highs/lows = engineered liquidity
- Narrative decides sweep-and-reverse vs run-and-continue

**Common mistakes:**
- Assuming every equal low is a reversal point

**Drills:** `eqTap`

1. Retail traders see relative equal highs as resistance. This model sees them as…
   - ✅ A pool of buy stops likely to be run
   - A place to buy
   - Meaningless
   - *Why:* The books say put stops above resistance; those stops are liquidity. ([Ep 2 · 24:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1440s))

2. Price runs through relative equal lows. Must it reverse?
   - ✅ No — on a large range day it can run through and continue to a bigger draw
   - Yes, always
   - Only on Mondays
   - *Why:* In Ep 39 ICT warns that teaching 'always reverse at equal lows' is wrong; narrative decides. ([Ep 39 · 6:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=360s))

3. Why do 'clean' straight-edged highs matter?
   - ✅ They advertise stops and tend to be disrupted
   - They are guaranteed resistance
   - They show low volume
   - *Why:* ICT notes the market doesn't like to leave clean, straight edges intact. ([Ep 5 · 33:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1980s))


### 🧹 Sweep vs run  `sweep-vs-run`
Sources: [Ep 23 · 5:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=300s), [Ep 23 · 6:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=360s)

**Goals:** Use the vocabulary precisely

**Two different words**  _(worked example: `sweepOrRun`)_

**Sweep**: price trades just beyond a high or low and **reverses back into the range** (stops taken, then reversal).

**Run**: price trades **through the level and keeps going** — an expansion move.

**Why it matters**

If your plan says 'sweep the high', you're looking for a reversal setup after it. If it says 'run the high', you're positioned *with* the move and the level is just a waypoint.

**Rules:**
- Sweep = beyond and back
- Run = through and continue

**Common mistakes:**
- Fading a run because you expected a sweep

**Drills:** `sweepOrRun`

1. Price pokes 2 points above Tuesday's high, then drops back into the range. That is a…
   - ✅ Sweep
   - Run
   - Breakout
   - *Why:* A sweep goes just above/below and reverses back into the range. ([Ep 23 · 5:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=300s))

2. Price trades straight through the high and never looks back. That is a…
   - ✅ Run
   - Sweep
   - Failure swing
   - *Why:* A run goes right over the level and continues. ([Ep 23 · 5:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=300s))


### 📍 Key liquidity levels: days, sessions, weeks  `key-levels`
Sources: [Ep 3 · 33:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1980s), [Ep 18 · 18:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1080s), [Ep 18 · 19:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1140s), [Ep 20 · 9:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=540s), [Ep 25 · 21:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=1260s)

**Goals:** Build the daily level map

**Previous days**

Mark the **previous day's high and low** — and ideally the last **three days'** opens, highs, lows and closes. High-frequency algorithms attack previous-day highs and lows; you'll never run out of liquidity pools to watch.

**Session highs and lows**

Mark the highs and lows of **Asia (7–9 PM NY)**, **London (2–5 AM NY)** and **NY (7–10 AM)**, plus any intraday high/low formed before the 9:30 equities open. They get swept or run.

**Weekly extremes**

The **previous week's high/low** is a big one: in Ep 20 EURUSD ran just above the prior week's high exactly as the dollar index hit a buying level — a false breakout and a short.

**Draw them while learning**

Experienced traders keep a naked chart. While learning, **draw the levels** as short line segments so you don't lose your bearings in the noise.

**Rules:**
- Mark PDH/PDL (last 3 days)
- Mark Asia, London and NY session extremes
- Mark previous week high/low

**Common mistakes:**
- Cluttering the chart with indicators instead of liquidity levels

**Drills:** `levelMapTap`

1. Which daily references does ICT have you mark (from his BabyPips days)?
   - ✅ The last three days' highs and lows (open/high/low/close)
   - The 200-day moving average
   - Pivot points
   - *Why:* Studying the last three days' OHLC gives a fresh supply of liquidity pools. ([Ep 18 · 19:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=1140s))

2. London session in New York time is…
   - ✅ 2:00–5:00 AM
   - 7:00–10:00 AM
   - 8:30–11:00 AM
   - *Why:* He gives London 2–5 AM NY time and New York 7–10 AM, Asia 7–9 PM. ([Ep 3 · 33:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1980s))

3. Why draw levels on the chart while learning?
   - ✅ To keep your bearings on where liquidity is
   - Because the algorithm uses your lines
   - To predict the close
   - *Why:* It helps you build the idea of where liquidity is and not get lost watching candles. ([Ep 2 · 23:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1380s))


### 🎯 Internal vs external range liquidity  `irl-erl`
Sources: [Ep 3 · 35:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2100s), [Ep 6 · 45:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2700s), [Ep 6 · 46:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2760s)

**Goals:** Use internal liquidity for partials and external for final targets

**Inside the range**

**Internal range liquidity**: short-term highs/lows (with their stops) or imbalances **inside** the price leg you're trading back into.

**Outside the range**

**External range liquidity**: the stops beyond the range's extremes — above the swing high or below the swing low that frame it.

**How it's used**  _(worked example: `irlErlTap`)_

Typical management: first partial at the **internal** target (e.g., an FVG in discount), final target at the **external** liquidity (e.g., sell stops below the equal lows).

**Rules:**
- Partials at internal, final at external

**Common mistakes:**
- Aiming every trade at the furthest external level

**Drills:** `irlErlTap`

1. An FVG in the middle of the current dealing range is…
   - ✅ Internal range liquidity
   - External range liquidity
   - A long-term high
   - *Why:* It's internal relative to the range's high and low. ([Ep 6 · 45:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2700s))

2. Stops below the lows that frame the range are…
   - ✅ External range liquidity
   - Internal range liquidity
   - An order block
   - *Why:* They're outside the range — external. ([Ep 6 · 45:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2700s))

3. A sensible way to manage a short using both?
   - ✅ Partial at the internal FVG, final at the external sell stops
   - Final at the internal FVG, ignore external
   - Exit at breakeven always
   - *Why:* His Ep 6 trade took a partial at the discount FVG and the rest below the equal lows. ([Ep 6 · 45:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2700s))


### 3️⃣ Three drives into an old high  `three-drives`
Sources: [Ep 5 · 15:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=900s), [Ep 5 · 16:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=960s), [Ep 5 · 17:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1020s)

**Goals:** Recognise liquidity being taken in stages

**Stair-step highs**

Three successively higher swing highs pressing toward an old high is a **three drives** pattern (ICT credits Raschke and Connors' *Street Smarts*). Each new high triggers the stops of shorts who sold the last one.

**It may not need the old high**  _(worked example: `threeDrivesTap`)_

Because liquidity is being taken in stages, the third drive **doesn't have to** take out the old high before the reversal. Informed traders are already building shorts. Then you wait for displacement and an FVG.

**Rules:**
- Three rising highs into an old high = staged liquidity grab

**Common mistakes:**
- Insisting the old high must be taken before shorting

**Drills:** `threeDrivesTap`

1. Three successively higher swing highs into an old high. Must the third take the old high?
   - ✅ No — liquidity is already being taken in stages
   - Yes, always
   - Only on Fridays
   - *Why:* ICT says you don't need the third high to take out the old high; it's already running liquidity. ([Ep 5 · 17:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1020s))

2. After a three-drives pattern, what still confirms the setup?
   - ✅ Displacement and an FVG
   - An RSI divergence
   - A doji
   - *Why:* The pattern frames the liquidity; the entry still needs displacement and a gap. ([Ep 5 · 17:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1020s))


### 🔁 Purge and revert  `purge-revert`
Sources: [Ep 19 · 83:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4980s), [Ep 19 · 84:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5040s), [Ep 19 · 110:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=6600s)

**Goals:** Use the last three days' high as a target after a purge

**The idea**

When price **purges** sell-side liquidity (takes a short-term low) in a deep discount, it tends to **revert** toward the **highest high of the last three days**, where shorts have trailed their buy stops.

**In context**

In Ep 19 the S&P had retraced to about 50% of its daily range, purged a short-term low, and then ran to the 15-minute relative equal highs/the 3-day high — framed in advance.

**Rules:**
- After a purge of sell stops, look for a reversion to the 3-day high

**Common mistakes:**
- Using it without a discount/narrative context

**Drills:** `purgeRevertMC`

1. After a purge of sell-side liquidity, purge-and-revert targets…
   - ✅ The high of the last three days
   - The low of the week
   - The 200-day average
   - *Why:* Purge the sell stops, revert back to the high of the last three days. ([Ep 19 · 83:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4980s))


## Topic 03 — Imbalance: the fair value gap
*The entry pattern of the 2022 model*

### 🕳️ The fair value gap, precisely  `fvg`
Sources: [Ep 2 · 17:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=1020s), [Ep 6 · 11:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=660s), [Ep 6 · 12:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=720s), [Ep 6 · 16:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=960s), [Ep 6 · 22:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1320s)

**Goals:** Draw bullish and bearish FVGs from the right candles; Explain why they get revisited

**Three candles**  _(worked example: `fvgTap`)_

A fair value gap is a **three-candle** formation where candle 2 moves so fast that candle 1 and candle 3 **don't overlap**.

- **Bearish FVG**: top = **candle 1's low**, bottom = **candle 3's high**.
- **Bullish FVG**: bottom = **candle 1's high**, top = **candle 3's low**.

Candle 2 is where the gap lives.

**Why it matters: one-sided delivery**

In that gap, price was only offered on one side — sellers in a bearish gap, buyers in a bullish one. ICT's analogy: a **paint roller** leaves porous patches when you roll fast in one direction; you roll back over them to even out the paint. Price tends to return to rebalance the gap.

**The best gaps follow liquidity**

The optimal bearish FVG forms **after a run into buy-side liquidity** and a displacement lower. You're not hunting every gap on the chart — only the one inside the displacement leg after liquidity was taken.

**Name check**

You'll also hear **BISI** (buy-side imbalance, sell-side inefficiency — a bullish gap) and **SIBI** (sell-side imbalance, buy-side inefficiency) for the bearish version. In this playlist ICT mostly just says 'fair value gap'.

**Rules:**
- Bearish FVG: candle 1 low → candle 3 high
- Bullish FVG: candle 1 high → candle 3 low
- Only gaps inside a displacement leg after a liquidity run count for the model

**Common mistakes:**
- Using candle 2's body to define the gap
- Trading every gap on the chart

**Drills:** `fvgTap`, `fvgTap`, `fvgEdgesMC`

1. For a bearish FVG, the TOP of the gap is…
   - ✅ Candle 1's low
   - Candle 1's high
   - Candle 3's low
   - *Why:* Bearish: the upper end is candle one's low, the lower end is candle three's high. ([Ep 6 · 17:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1020s))

2. For a bullish FVG, the BOTTOM of the gap is…
   - ✅ Candle 1's high
   - Candle 3's high
   - Candle 2's open
   - *Why:* Bullish: candle one's high is the low of the gap; candle three's low is the high. ([Ep 6 · 22:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1320s))

3. ICT's analogy for why gaps get revisited is…
   - ✅ A paint roller leaving porous patches
   - A rubber band snapping back
   - A magnet losing power
   - *Why:* Rolling fast one way leaves pockets; you roll back to deposit paint evenly. ([Ep 6 · 13:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=780s))

4. Where are the 'optimal' bearish FVGs found?
   - ✅ After a run into buy-side liquidity
   - Anywhere in a downtrend
   - At the session open only
   - *Why:* He says optimal formations come after a run above an old high (buy-side). ([Ep 6 · 15:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=900s))


### 🧱 How price treats a gap  `fvg-respect`
Sources: [Ep 9 · 25:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=1500s), [Ep 19 · 11:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=660s), [Ep 22 · 9:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=540s), [Ep 38 · 5:00](https://www.youtube.com/watch?v=36184dDAqtM&t=300s), [Ep 40 · 14:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=840s), [Ep 15 · 3:00](https://www.youtube.com/watch?v=tGxuitjtO88&t=180s), [Ep 33 · 9:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=540s)

**Goals:** Know what 'respect' looks like; Know that gaps don't always fully fill

**Bodies inside, wicks may poke**

A respected gap often shows wicks through it while **bodies stay inside**. ICT allows more 'colouring outside the lines' in volatile conditions. A wick through the far side doesn't by itself invalidate the gap.

**Doesn't need to fill completely**

Unlike 'liquidity void' teachings that expect every gap to be fully filled, ICT's view: price only needs to trade **into** the gap. Where it's drawing matters more than a full rebalance.

**Big one-sided candles**

A long, one-sided candle (or a gap with missing data) is a strong candidate for a revisit. The longer and more one-sided, the more likely price comes back to offer the other side.

**Not 'support turned resistance'**

Ep 33: when price breaks an old low and comes back up, ICT does **not** sell because 'old support becomes resistance'. He sells because there is a **fair value gap** at that spot.

**No FVG, no trust** in the level. The levels come from liquidity (where stops sit), not from support and resistance.

**Rules:**
- Entry can be at the first touch of the gap
- Judge by bodies, not wicks

**Common mistakes:**
- Waiting for a full fill and missing the move
- Shorting a broken low just because 'support turned resistance'

**Drills:** `bodyRespect`, `fvgFillMC`

1. Must price fully fill an FVG before continuing?
   - ✅ No — trading into it is enough; the draw matters more
   - Yes, always to the far edge
   - Yes, to the exact 50%
   - *Why:* ICT contrasts himself with 'liquidity void' teaching: he doesn't insist imbalances fully rebalance. ([Ep 38 · 5:00](https://www.youtube.com/watch?v=36184dDAqtM&t=300s))

2. A wick pierces the far side of the gap but the body closes inside. The gap is…
   - ✅ Still being respected
   - Invalidated
   - Converted to an order block
   - *Why:* He calls this permissible; the bulk of the volume stays inside. ([Ep 9 · 25:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=1500s))

3. Price broke an old low and rallies back to it. Why would ICT short there?
   - ✅ Because a fair value gap sits at that spot
   - Because old support always turns into resistance
   - Because the RSI is overbought
   - *Why:* He says the FVG is the reason. Without the gap he doesn't trust the level as broken support. ([Ep 33 · 9:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=540s))


### ✌️ When there are two gaps  `two-fvgs`
Sources: [Ep 3 · 41:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2460s), [Ep 3 · 44:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2640s), [Ep 18 · 44:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2640s), [Ep 21 · 22:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1320s), [Ep 22 · 26:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=1560s)

**Goals:** Apply the two-FVG rule for entries and stops

**The rule**  _(worked example: `twoFvgMC`)_

If you settle on a fair value gap and there's **another small gap just beyond it** (further from your target), expect price may stab into that second one.

- **Enter** on the nearer gap (don't get greedy for the far one).
- **Place your stop** so it survives a run into the far gap.

**For longs in a retracement**

Ep 3 version: with a higher gap and a lower gap below, ICT lets price trade into the **lower** gap, then enters when it comes back into the **higher** one. If price goes to the opposite area first, he nixes the trade.

**Why**

Over-zealous entries at the deepest gap look great on hindsight charts but miss fills in real time. The rule trades a little precision for consistency.

**Rules:**
- Enter on the nearer gap
- Stop must allow for the far gap

**Common mistakes:**
- Placing a limit only at the deepest gap
- A stop that sits inside the second gap

**Drills:** `twoFvgMC`

1. You're short from a bearish FVG and see a second small FVG just above it. What does the rule say?
   - ✅ Enter at the lower gap; your stop must allow a stab into the upper one
   - Only enter at the upper gap
   - Skip the trade
   - *Why:* If there are two, anticipate a run into the second; entry on the first, risk covers the second. ([Ep 21 · 20:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1200s))

2. Why not always wait for the deeper gap?
   - ✅ You'll often miss the fill; consistency beats occasional perfect entries
   - Deeper gaps never fill
   - The algorithm ignores deep gaps
   - *Why:* He warns over-zealous orders are fleeting; the rule is designed to avoid missing trades. ([Ep 18 · 43:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2580s))


### 🔭 Parent and child gaps (top-down)  `parent-fvg`
Sources: [Ep 10 · 38:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2280s), [Ep 10 · 40:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2400s), [Ep 18 · 34:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2040s), [Ep 18 · 36:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2160s), [Ep 38 · 11:00](https://www.youtube.com/watch?v=36184dDAqtM&t=660s)

**Goals:** Search timeframes in the right order; Respect the higher-timeframe gap

**Search 5 → 1**  _(worked example: `topDownMC`)_

Once you have the displacement leg, look for the FVG on the **5m**. None? Try **4m**, then **3m**, **2m**, **1m**. **Stop at the first timeframe that shows one.** If even the 1m has no FVG inside the leg — **no trade**.

**The higher one is the parent**

A 15m gap is the **parent**; 5m gaps inside it are children that refine the entry. Lower-timeframe imbalances don't form 'before' the higher one — the higher one frames the minimum expectation.

**Carry the context down**

Shade the 15m leg and gap, then drop to the 5m. If you look at only one timeframe without carrying the higher-timeframe context, you're trading blind.

**Rules:**
- Search 5→4→3→2→1, stop at the first gap
- No gap on any → no trade
- HTF gap is the parent

**Common mistakes:**
- Skipping straight to 1m and finding something to trade
- Ignoring the 15m frame

**Drills:** `topDownMC`

1. You find an FVG on the 4m in the displacement leg. Do you keep searching on 3m/2m/1m?
   - ✅ No — stop at the first timeframe that shows one
   - Yes, always use the 1m
   - Yes, take the smallest gap
   - *Why:* First FVG you come to: if found on 4m you don't need to go lower. ([Ep 10 · 38:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2280s))

2. No FVG on the 5, 4, 3, 2 or 1-minute inside the leg. What now?
   - ✅ No trade
   - Use the 15m swing high instead
   - Enter at market
   - *Why:* If you don't have one on the 1-minute chart, you don't have a trade. ([Ep 10 · 38:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2280s))

3. Which gap is the 'parent'?
   - ✅ The higher-timeframe gap (e.g., 15m)
   - The smallest 1m gap
   - Whichever formed first on the clock
   - *Why:* Higher-timeframe imbalances are parent to the subordinate lower-timeframe ones. ([Ep 18 · 34:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2040s))


## Topic 04 — Dealing ranges: premium, discount, OTE
*Where in the range you buy and where you sell*

### ⚖️ Equilibrium, premium and discount  `premium-discount`
Sources: [Ep 2 · 35:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2100s), [Ep 2 · 36:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2160s), [Ep 16 · 32:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1920s), [Ep 22 · 11:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=660s)

**Goals:** Split a range at 50%; Know which half you sell and buy in

**Split the range**  _(worked example: `pdMC`)_

Take a range from its low to its high and mark the **50% level — equilibrium**. Above it is **premium** (expensive), below it is **discount** (cheap).

Shorts belong in premium, longs in discount.

**Discount → premium → discount**

The algorithm repeatedly moves price from discount to premium and back, reaching for liquidity or imbalances along the way. When you short from premium, the expectation is a reprice into discount.

**Liquidity makes premium too**

Any time price trades **above an old high** it's in a short-term premium (it's in the buy-side liquidity). **Below an old low** is a discount. Like 'overbought', a premium can stay premium — narrative decides.

**Rules:**
- 50% = equilibrium
- Sell premium, buy discount

**Common mistakes:**
- Buying in premium because 'it's going up'

**Drills:** `pdMC`

1. Price is above the 50% level of the current range. It is in…
   - ✅ Premium
   - Discount
   - Equilibrium
   - *Why:* Above 50% is premium — expensive relative to the range. ([Ep 2 · 35:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2100s))

2. Price has just traded above an old high. In ICT terms it is in…
   - ✅ A short-term premium
   - A deep discount
   - Neutral territory
   - *Why:* Any time price trades above an old high, that is a short-term premium. ([Ep 22 · 11:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=660s))

3. Can price stay in premium and keep rising?
   - ✅ Yes — like overbought, premium alone isn't a sell signal
   - No, it must reverse at once
   - Only in forex
   - *Why:* He compares it to overbought/oversold indicators — narrative decides. ([Ep 22 · 11:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=660s))


### 📏 The hard rule: enter only in the right half  `premium-rule`
Sources: [Ep 25 · 38:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2280s), [Ep 25 · 39:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2340s), [Ep 29 · 5:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=300s), [Ep 40 · 15:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=900s), [Ep 33 · 14:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=840s)

**Goals:** Filter FVGs with the displacement leg's 50%

**Measure the displacement leg**  _(worked example: `premiumFilterMC`)_

Put your fib from the displacement **high to low** (bearish). Only an FVG **at or above 50%** of that leg qualifies for a short. An FVG sitting in the discount half is **not** a short entry, however tempting.

Bullish: low → high, buy only at or below 50%.

**Why it's a hard line**

ICT calls this a rule that keeps you out of many ill-fated trades. It won't make every trade a winner, but it stops you selling cheap and buying expensive.

**Use the right range**

Measure the **most recent impulse in the direction you're trading**. A common mistake (Ep 34): measuring the opposite leg and calling it discount. When price is racing to a weekly target, the gap may be premium only on the 1m dealing range — that still counts.

**Rules:**
- Shorts only from FVGs ≥ 50% of the bearish displacement leg
- Longs only from FVGs ≤ 50% of the bullish leg

**Common mistakes:**
- Shorting a gap in discount
- Measuring the wrong leg

**Drills:** `premiumFilterMC`

1. The only FVG in the bearish displacement leg sits below 50% of the leg. Is it a valid short?
   - ✅ No — it's in discount; you don't sell there
   - Yes, any FVG works
   - Yes, if it's on the 1m
   - *Why:* From the high to the low, you need price at 50% or higher before selling. ([Ep 25 · 38:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2280s))

2. For a long, which leg do you measure?
   - ✅ The impulse low → high in the direction you're trading
   - The previous decline high → low
   - The whole week
   - *Why:* Use the impulsive swing in your trade direction, then buy its retracement into discount. ([Ep 34 · 17:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=1020s))

3. Why did ICT pass on a 9:30 short in Ep 29?
   - ✅ The FVG wasn't above 50% of the displacement leg
   - It was a Friday
   - The spread was too wide
   - *Why:* The displacement leg would require the gap to be above 50% — it wasn't. ([Ep 29 · 5:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=300s))


### 🎚️ Optimal trade entry (62–79%)  `ote`
Sources: [Ep 19 · 50:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=3000s), [Ep 22 · 48:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2880s), [Ep 38 · 44:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2640s), [Ep 41 · 18:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1080s)

**Goals:** Mark the OTE zone; Combine it with a gap

**The zone**  _(worked example: `oteTap`)_

OTE is the **62% to 79%** retracement of a swing. For a long: fib from swing low to swing high, buy the pullback into 62–79%. For a short: high to low, sell the rally into 62–79%.

**What makes it 'optimal'**

An OTE level that lines up with a **fair value gap** (and an order block) is far stronger than a fib level alone. ICT calls **FVG + order block + OTE** the flagship pattern of the channel.

**Only the levels you need**

ICT's fib: 0, 0.5 (equilibrium), 0.62, 0.79, 1 — plus negative projections for targets. The 70.5% 'sweet spot' you may see elsewhere isn't mentioned in this playlist.

**Rules:**
- OTE = 62–79% retracement
- OTE + FVG + OB = flagship

**Common mistakes:**
- Trading a fib level with no imbalance or narrative

**Drills:** `oteTap`

1. What retracement range does ICT call optimal trade entry?
   - ✅ 62% to 79%
   - 38% to 50%
   - 50% to 61.8%
   - *Why:* He states 62 and 79 retracement levels are what he teaches as the OTE range. ([Ep 19 · 49:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=2940s))

2. What does ICT call the 'gold standard' pattern of the channel?
   - ✅ FVG + order block + OTE
   - Head and shoulders
   - A moving average cross
   - *Why:* In the final episode he names FVG with an order block and OTE as the flagship pattern. ([Ep 41 · 16:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=960s))


### 📐 Anchoring the fib: bodies vs wicks  `fib-anchoring`
Sources: [Ep 16 · 9:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=540s), [Ep 16 · 11:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=660s), [Ep 22 · 51:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=3060s), [Ep 23 · 12:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=720s)

**Goals:** Choose body or wick anchors; Know when to switch

**Normal conditions: bodies**

For swing projections and OTE, ICT anchors on **candle bodies**: the highest open-or-close in the swing high to the lowest open-or-close in the swing low. Wicks are treated as distraction from the bulk of the volume.

**Volatile events: wicks**

On high-volatility events like **FOMC**, he switches to the **extremes (wicks)** of the range, because the whole range is in play.

**Same tool, different anchor**

This is why people say 'ICT doesn't know how to use a fib'. He's measuring what the algorithm measures, not where the wicks poke.

**Rules:**
- Default: anchor on bodies
- FOMC/high-volatility: anchor on wicks

**Common mistakes:**
- Mixing anchors within one analysis

**Drills:** `anchorMC`

1. For swing projections in normal conditions ICT anchors the fib on…
   - ✅ Candle bodies (highest/lowest open or close)
   - The wick extremes
   - The moving average
   - *Why:* He anchors on the highest body and the lowest body; wicks are distractions. ([Ep 16 · 9:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=540s))

2. On an FOMC afternoon he anchors on…
   - ✅ The wick extremes
   - The bodies
   - The opening price only
   - *Why:* Because FOMC is more volatile, the extremes of the range are considered. ([Ep 23 · 12:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=720s))


### 🧮 Picking the dealing range  `dealing-range`
Sources: [Ep 19 · 79:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4740s), [Ep 35 · 3:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=180s), [Ep 38 · 23:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1380s), [Ep 16 · 4:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=240s), [Ep 40 · 31:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1860s), [Ep 40 · 32:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1920s)

**Goals:** Choose the swing points that define the range

**Most recent, most energetic**

The dealing range is usually from the **most recent swing low to swing high** (or vice versa) that started the current move — the most energetic, most recent leg.

**Daily dealing range and bias**

On the daily chart: from the last swing low to the high. When price retraces to about **50% (short-term discount)**, a bullish next day becomes likely, until the draw is reached.

**Respect the opening price**

When trading the daily range, once price is above the midnight opening price you stop referring to lows below it; use the latest swing low → swing high.

**Ignore the whipsaw wicks**

Ep 40: after an FOMC-style whipsaw that takes **both** sell-side and buy-side, ignore those long wicks. That was manipulation and it's done. **The real range is the swing that follows.**

And a gap that **overlaps equilibrium** is not a premium (or discount) gap. Wait for price to dig into the right half.

**Rules:**
- Range = latest swing that started the move
- Daily range at ~50% → expect continuation in trend direction
- After a two-sided whipsaw, measure the swing that follows

**Common mistakes:**
- Anchoring on an old swing that no longer matters

**Drills:** `rangePickMC`

1. Which swing points usually define the dealing range?
   - ✅ The most recent swing low and high that started the move
   - The year's high and low
   - Any two candles
   - *Why:* He uses the most recent, most energetic low and high. ([Ep 19 · 93:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5580s))

2. Daily chart retraces to ~50% of the swing from its low to its high. A likely expectation?
   - ✅ Bullish days ahead, until the draw is reached
   - A crash
   - Nothing at all
   - *Why:* Back to equilibrium/short-term discount → bias likely bullish the next day(s). ([Ep 19 · 79:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4740s))

3. Price whipsaws both sides on a rate announcement, then swings. Which range do you measure?
   - ✅ The swing that follows, ignoring the whipsaw wicks
   - From the highest wick to the lowest wick
   - From the day's open to the current price
   - *Why:* Ep 40: the whipsaw is manipulation and already done. Ignore those wicks; the real range is the swing after it. ([Ep 40 · 31:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1860s))


### 🧰 PD arrays: the toolbox  `pd-arrays`
Sources: [Ep 16 · 50:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=3000s), [Ep 16 · 37:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2220s), [Ep 19 · 82:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4920s)

**Goals:** List the premium and discount arrays used in this course

**What's a PD array?**

A **premium array** is a place you'd look to sell; a **discount array** is a place you'd look to buy. In this course they are:

- Old highs/lows (liquidity)
- Fair value gaps
- Order blocks (and their mean threshold)
- Breakers
- An **old high that's been broken** can act as a discount array (support) when the narrative is bullish.

**The matrix**

Combine the **range position** (premium/discount) with the **arrays** inside it. A discount array inside a discount is high probability; a discount array sitting in premium is suspect.

**Rules:**
- Buy discount arrays in discount; sell premium arrays in premium

**Common mistakes:**
- Treating every broken high as support without narrative

**Drills:** `pdArrayMC`

1. When the narrative is bullish, a broken old high can act as…
   - ✅ A discount array (support)
   - A premium array
   - Nothing
   - *Why:* Old highs being broken become support when the logic says price draws higher. ([Ep 16 · 35:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2100s))


## Topic 05 — Order blocks & institutional order flow
*Where delivery changed state, and how candles support a move*

### 🧊 What an order block really is  `order-block`
Sources: [Ep 3 · 14:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=840s), [Ep 3 · 24:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1440s), [Ep 12 · 24:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1440s), [Ep 18 · 40:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2400s), [Ep 19 · 21:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=1260s)

**Goals:** Define an OB as ICT does; Know which candles are included

**A change in the state of delivery**

A series of up-close candles delivers price higher starting from the **open of the first candle in the series**. When price trades **below that opening price**, delivery flips from offering buy-side to offering sell-side. That reference point is the order block. The mirror applies to down-close series.

ICT also calls it the algorithm's **bookmark** — a place it refers back to.

**The whole series, not the last candle**  _(worked example: `obTap`)_

A bearish OB is the **consecutive series of up-close candles** before the displacement down — not just 'the last up candle'. A bullish OB is the consecutive series of down-close candles before the rally.

**No imbalance, no order block**

What makes an OB valid is the **imbalance (FVG) created as price leaves it**, plus liquidity taken and a structure shift. 'Without the imbalance there is no order block.' That's also why it isn't supply and demand — there's no 'fresh zone' rule.

**Rules:**
- OB = consecutive opposite-colour series before displacement
- Valid only with an FVG + liquidity + MSS

**Common mistakes:**
- Calling every down-close candle a bullish OB
- Using only the last candle of the series

**Drills:** `obTap`, `obValidMC`

1. ICT's own definition of an order block is…
   - ✅ A change in the state of delivery
   - The last opposite candle before a move
   - A supply/demand zone
   - *Why:* He says plainly: it is a change in the state of delivery. ([Ep 3 · 24:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1440s))

2. A bearish order block includes…
   - ✅ The consecutive series of up-close candles before the drop
   - Only the final up-close candle
   - Any red candle
   - *Why:* He corrects 'last up-close candle' teaching: the order block is one consecutive series. ([Ep 12 · 24:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1440s))

3. What must be present for an order block to be valid?
   - ✅ An imbalance created as price leaves it
   - A doji
   - An indicator signal
   - *Why:* 'It has to have an imbalance — without the imbalance there is no order block.' ([Ep 18 · 42:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2520s))

4. Is every down-close candle after a run-up a bullish order block?
   - ✅ No — context (imbalance, liquidity, narrative) is required
   - Yes
   - Only on the daily
   - *Why:* He calls that a common misconception. ([Ep 11 · 8:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=480s))


### 🎯 OB levels and mean threshold  `ob-levels`
Sources: [Ep 13 · 25:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1500s), [Ep 19 · 81:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4860s), [Ep 21 · 5:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=300s), [Ep 35 · 0:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=0s), [Ep 25 · 8:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=480s)

**Goals:** Use the four sensitive levels of an OB

**Four reference points**

For a **bearish** OB (up-close candle/series) the sensitive levels from most to least likely to be reached: its **low**, its **open**, its **mean threshold** (50%) and its **high**. The high is the most unlikely to be traded through if the idea is right.

**Mean threshold**  _(worked example: `meanThresholdTap`)_

The **mean threshold** is the 50% of the order block (candle range). Price shouldn't close beyond it if the OB is going to hold. ICT keeps his initial stop beyond the OB and expects the mean threshold to defend.

**Easiest target first**

When an opposite OB is a target, the low (for a bearish OB above you) is the easiest. As a developing student, pick the easiest and be content.

**Rules:**
- Bearish OB: low, open, mean threshold, high (least likely)
- Mean threshold = 50% of the OB

**Common mistakes:**
- Targeting the far edge of an OB first

**Drills:** `meanThresholdTap`

1. The mean threshold of an order block is…
   - ✅ Its 50% (median)
   - Its open
   - Its high
   - *Why:* Mean threshold is the half point or median of an order block. ([Ep 19 · 79:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4740s))

2. For a bearish OB acting as resistance, which level is LEAST likely to be traded through?
   - ✅ Its high
   - Its low
   - Its open
   - *Why:* He calls the high the most unlikely level to be traded to. ([Ep 25 · 8:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=480s))

3. Price trades up into a daily bearish OB's mean threshold while the bias is bullish. ICT read it as…
   - ✅ Bodes well for continuation through it
   - Guaranteed reversal
   - Meaningless
   - *Why:* Taking the mean threshold boded well for continuation to the short-term high in Ep 35. ([Ep 35 · 0:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=0s))


### 🚧 Institutional order flow: candles as speed bumps  `order-flow`
Sources: [Ep 12 · 48:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2880s), [Ep 12 · 50:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3000s), [Ep 12 · 54:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3240s), [Ep 13 · 13:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=780s), [Ep 13 · 22:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1320s)

**Goals:** Judge whether a move is still healthy

**Bullish: down-close candles support**

In a bullish swing there are few down-close candles. When price retraces to them they should **support** price (it shouldn't trade back below them). Each new leg is launched from such candles.

**Bearish: up-close candles resist**

In a bearish swing, up-close candles act as **resistance — speed bumps**. Price may tap back into them but shouldn't trade above them.

**The exception**  _(worked example: `orderFlowMC`)_

Price may dip below a supporting down-close candle **if a short-term low is in close proximity** — that's a stop raid, then re-accumulation. With no such low nearby, a violation is a warning.

**Use it to manage trades**

As long as supporting candles hold, trust the move and keep holding. When price trades through an up-close candle that should have capped it (in a short), institutional order flow has broken — reduce or exit.

**Rules:**
- Bullish: down-close candles hold
- Bearish: up-close candles hold

**Common mistakes:**
- Panicking on a retracement into a supporting candle

**Drills:** `orderFlowMC`

1. In a bearish price swing, up-close candles should act as…
   - ✅ Resistance that price doesn't trade above
   - Support
   - Targets
   - *Why:* If bearish, up-close candles should keep price from going higher. ([Ep 12 · 49:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=2940s))

2. In a bullish swing, price dips just below a supporting down-close candle where a short-term low sits. This is…
   - ✅ Permissible — a stop raid before re-accumulation
   - Always a reversal
   - A reason to short
   - *Why:* Only permissible if there's a short-term low close by with sell stops below it. ([Ep 12 · 53:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3180s))

3. You're short; price trades above an up-close candle that should have capped it, after several sell-side levels were taken with little progress. ICT's response?
   - ✅ Take some or all of the position off — order flow has broken
   - Add more
   - Remove the stop
   - *Why:* In Ep 39 he took three contracts off once that candle was overtaken. ([Ep 39 · 65:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3900s))


### 💥 Breaker  `breaker`
Sources: [Ep 10 · 40:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=2400s), [Ep 37 · 0:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=0s), [Ep 39 · 20:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1200s), [Ep 39 · 21:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1260s)

**Goals:** Recognise a breaker and when it's tradable

**The shape**  _(worked example: `breakerTap`)_

**Bearish breaker**: a swing low, a high, then a **higher high** that runs buy-side liquidity, followed by a break **below the swing low**. The down-close candle before the run up (the one that should have supported) becomes resistance on the retrace.

**Bullish breaker**: low, high, **lower low** (sell-side run), then a break above the high in between.

**Narrative is required**

A breaker without knowing where price is drawing is 'a gamble, a guess'. Only use it when the higher-timeframe narrative points the same way.

**Stop placement**

ICT expects price to stay mostly in the **lower half of the breaker candle** (bearish). His stop goes just beyond the breaker candle rather than far above.

**Rules:**
- Breaker = failed swing after a liquidity run
- Only with narrative

**Common mistakes:**
- Trading any high-low-higher-high as a breaker

**Drills:** `breakerTap`

1. A bearish breaker requires…
   - ✅ A run above a prior high (buy-side) followed by a break below the swing low
   - Three equal lows
   - A gap up at the open
   - *Why:* It runs a buy-side pool and then reverses below the short-term low. ([Ep 39 · 20:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1200s))

2. A breaker pattern without a clear draw on liquidity is…
   - ✅ A gamble — not a breaker setup
   - Still high probability
   - A buy signal
   - *Why:* If you leave out where the market is reaching for, it's not a breaker, it's a guess. ([Ep 39 · 20:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1200s))


## Topic 06 — Time: when the algorithm moves
*Opening prices, sessions, killzones, news and the weekly rhythm*

### 🕛 The two opening prices  `opening-prices`
Sources: [Ep 10 · 32:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1920s), [Ep 11 · 7:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=420s), [Ep 16 · 5:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=300s), [Ep 19 · 97:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5820s), [Ep 21 · 15:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=900s)

**Goals:** Use midnight and 8:30 opens; Know which one applies

**Midnight NY open**

The open of the **00:00 New York** candle frames the **whole daily candle** (Power of 3) and the **London** session. Bearish day: you want to sell **above** it. Bullish day: buy **below** it.

ICT draws it by hand from the midnight candle — not the exchange's daily open.

**8:30 AM NY open**  _(worked example: `openingPriceMC`)_

The open of the candle that starts at **8:30** frames the **New York session** (8:30–11). It's when the US news embargo lifts. Same logic: on a bullish day, the dip below the 8:30 open is the session's Judas swing.

**Which one?**

Bullish example: if price is already **above** the midnight open by 8:30, midnight isn't a factor — use the 8:30 open. If price is **below both** opens, you're in a deep discount for the day: very attractive for longs. FX nuance (Ep 17): if bearish and the 8:30 open is lower than midnight's, use the **lower** one as the minimum threshold for the Judas rally.

**When price can't get there**

Bearish, and price can't even rally to the midnight open or the 8:30 open? That's an **extremely heavy** market. There'll be no nice Judas to sell; either enter on small FVGs in sync, or miss it.

**Rules:**
- Midnight open → daily candle & London
- 8:30 open → NY session
- Bearish: sell above the open; bullish: buy below it

**Common mistakes:**
- Using the platform's daily open
- Waiting for a Judas rally in a market that's too heavy to give one

**Drills:** `openingPriceMC`

1. Which opening price frames the whole daily candle for Power of 3?
   - ✅ The midnight New York open
   - The 9:30 equities open
   - The previous day's close
   - *Why:* For the entire daily range use the opening price at midnight. ([Ep 11 · 7:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=420s))

2. Which opening price frames the New York session?
   - ✅ The 8:30 AM open
   - The midnight open
   - The 4 PM close
   - *Why:* For the morning session he uses the 8:30 opening price. ([Ep 11 · 7:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=420s))

3. Bullish bias. At 8:30 price is above the midnight open. Which open matters now?
   - ✅ The 8:30 open
   - The midnight open
   - Neither
   - *Why:* If midnight is below where price is trading at 8:30, it's not a factor — use 8:30. ([Ep 19 · 97:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=5820s))

4. Bearish bias, but price never rallies above either opening price. What does that tell you?
   - ✅ The market is extremely heavy — don't wait for a Judas rally
   - Bias is wrong, go long
   - The day will be flat
   - *Why:* Can't rally to a short-term premium above key opens → extremely bearish. ([Ep 21 · 17:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1020s))


### 🗓️ The index futures day  `index-sessions`
Sources: [Ep 3 · 34:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2040s), [Ep 5 · 10:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=600s), [Ep 5 · 12:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=720s), [Ep 6 · 33:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1980s), [Ep 21 · 27:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1620s)

**Goals:** Lay out the trading day; Know what 9:30 does

**Frame the day**  _(worked example: `sessionMC`)_

Draw vertical lines at **8:30**, **12:00** and **13:00** NY.

- **AM session: 8:30–11:00** (positioned before 11 if possible; can extend to noon).
- **NY lunch: 12:00–13:00 — no new trades**, not even demo.
- **PM session: 13:30–16:00** (1:30 is the preferred start).

**8:30 starts the hunt**

At 8:30 economic news is released and the algorithm starts seeking liquidity. Before 8:30, mark the most obvious **15m swing high and swing low** to the left — that's where the stop hunt is framed.

**9:30 equities open**

Stocks open at **9:30**. Expect volatility: often the first move is **opposite** to the real move of the day (a Judas). It can whipsaw both sides, or simply accelerate what's already in motion. Don't chase either side right before it.

**Rules:**
- AM 8:30–11
- Lunch 12–1 no new trades
- PM 1:30–4

**Common mistakes:**
- Entering new trades at lunch
- Chasing the 9:30 spike

**Drills:** `sessionMC`, `sessionClock`

1. Which window is 'no trade' for new positions?
   - ✅ 12:00–13:00 NY (lunch)
   - 8:30–9:30 NY
   - 14:00–15:00 NY
   - *Why:* Noon to one is a no-trade period — don't trade it, not even demo. ([Ep 5 · 10:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=600s))

2. Why is 8:30 AM the crosshair time?
   - ✅ The news embargo lifts and the algorithm starts seeking liquidity
   - It's when London closes
   - It's the futures daily open
   - *Why:* News comes out at 8:30; that starts the hunt. ([Ep 10 · 1:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=60s))

3. The first run at the 9:30 equities open is often…
   - ✅ Opposite to the real move of the day
   - The real move every time
   - Irrelevant
   - *Why:* Usually, not always, the first run at 9:30 is opposite to the real move. ([Ep 6 · 33:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1980s))

4. When does ICT prefer to start looking for afternoon trades?
   - ✅ About 1:30 PM
   - 12:15 PM
   - 3:55 PM
   - *Why:* He prefers 1:30 after lunch — cleaner, and an algorithmic macro runs then. ([Ep 5 · 32:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1920s))


### 💱 Forex killzones  `fx-killzones`
Sources: [Ep 8 · 5:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=300s), [Ep 8 · 10:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=600s), [Ep 17 · 12:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=720s), [Ep 20 · 8:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=480s), [Ep 40 · 17:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1020s)

**Goals:** Know the FX windows in NY time

**The windows**  _(worked example: `killzoneMC`)_

- **London open: 2:00–5:00 AM** NY
- **New York open: 7:00–10:00 AM** NY
- **London close: 10:00–11:00 AM** NY (profit-taking)
- Asia: little movement — mostly for JPY, AUD and NZD pairs.

Index futures use 8:30–11 instead of 7–10.

**Killzones are for placing orders**

The killzone is when you **derive and place** your order. The fill can come later. If you can't derive an order by the end of the window, you have nothing to do. If a limit isn't filled by ~11:30, cancel it rather than leaving it good-till-cancelled.

**London close**

Between **10 and 11 AM** the opposite end of the day's range is often formed. If you're in a directional FX trade, ICT likes about **80% off** by then. Oil-sensitive CAD days can stretch this to noon.

**News extends the window**

A high-impact release at 10:00 AM can extend the NY window to about 11:30. Otherwise ICT generally doesn't open new FX trades after 10.

**Rules:**
- London 2–5, NY 7–10 (FX), London close 10–11
- Place orders in the window; cancel unfilled by ~11:30

**Common mistakes:**
- Leaving stale limit orders overnight

**Drills:** `killzoneMC`

1. The forex New York killzone is…
   - ✅ 7:00–10:00 AM NY
   - 8:30–11:00 AM NY
   - 2:00–5:00 AM NY
   - *Why:* FX NY is 7–10; index futures use 8:30–11. ([Ep 17 · 11:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=660s))

2. What usually happens between 10 and 11 AM NY in FX?
   - ✅ London close profit-taking; the opposite end of the day's range often forms
   - The Asian session opens
   - Nothing
   - *Why:* London close is the profit-taking hour; have ~80% off. ([Ep 40 · 17:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1020s))

3. Your limit order from the killzone hasn't filled by 11:30. What does ICT advise?
   - ✅ Cancel it — don't leave it good-till-cancelled
   - Move it to market
   - Double the size
   - *Why:* Pull it; you want the entry on the day the setup formed. ([Ep 18 · 48:00](https://www.youtube.com/watch?v=eai0nHhAC8w&t=2880s))


### 🥪 Lunch: consolidation vs retracement  `lunch-rules`
Sources: [Ep 30 · 1:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=60s), [Ep 38 · 22:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1320s), [Ep 38 · 23:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1380s), [Ep 39 · 18:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1080s), [Ep 39 · 19:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1140s)

**Goals:** Read what lunch is setting up

**Consolidation into lunch**  _(worked example: `lunchMC`)_

Bullish day, morning rallied, then **consolidation** into lunch: after lunch expect a raid on the **lunch lows** (sell stops), then the afternoon continuation. Bearish mirror: the lunch **highs** get swept first.

**Retracement into lunch**

If price is **retracing** (not consolidating) into lunch, it's a fast market and the algorithm 'works through lunch' — like floor traders who stayed on the floor. The low (or high) can form during lunch.

**Holding through lunch**

You don't open new trades at lunch, but existing positions and resting take-profit limits can fill during it.

**Rules:**
- Consolidating into lunch → lunch extremes get swept after
- Retracing into lunch → fast market, it may turn during lunch

**Common mistakes:**
- Assuming the afternoon simply continues without a raid

**Drills:** `lunchMC`

1. Bullish day, consolidation into lunch. What often happens after lunch?
   - ✅ The lunch lows get swept, then price continues higher
   - A gap down
   - Price stays flat to the close
   - *Why:* Afternoon continuation higher usually sees the lunch lows swept first. ([Ep 30 · 1:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=60s))

2. Price is retracing (not consolidating) into lunch. ICT reads that as…
   - ✅ A fast market that may work through lunch
   - A no-trade signal for the week
   - A reversal of bias
   - *Why:* A retracement going into lunch signals they're going to work through lunch. ([Ep 38 · 22:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1320s))


### 🌇 Afternoon session and the last hour  `pm-session`
Sources: [Ep 5 · 26:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1560s), [Ep 5 · 27:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1620s), [Ep 32 · 11:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=660s), [Ep 39 · 16:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=960s), [Ep 33 · 8:00](https://www.youtube.com/watch?v=8z6My18WZqA&t=480s)

**Goals:** Decide if the afternoon is worth trading; Use the 3–4 PM window

**Ask first**

Before any afternoon trade: is the daily range **expanding** higher or lower, did it **reverse** in the morning (counter-trend afternoon), or is it **consolidating** ahead of big news tomorrow?

**AM/PM profiles**

Common shapes: AM trend + PM continuation (sometimes a **measured move** that repeats the AM range), AM trend + PM reversal, or AM consolidation + PM trend.

**Consolidation days and 3 PM**  _(worked example: `consolidationDayMC`)_

On a **consolidation day** price builds a range and stays in it until **3 PM**. Between **3 and 4 PM** (market-on-close) the algorithm often runs one side (e.g., buy stops above equal highs) and then returns toward the **middle of the day's range**.

**Into the close**

Market-on-close flows often accelerate price around **3:40–3:50 PM**. On trend days the afternoon can 'spool' hard into the close.

**Rules:**
- Define the day type before trading PM
- Consolidation day → watch 3–4 PM for a run then return to mid-range

**Common mistakes:**
- Trading the afternoon just because the morning was quiet

**Drills:** `consolidationDayMC`

1. On a consolidation day, what often happens between 3 and 4 PM?
   - ✅ A run on one side's liquidity, then a move back toward the middle of the range
   - Nothing until next day
   - A guaranteed trend continuation
   - *Why:* In Ep 32 he outlined the 3–4 PM run on buy stops and pullback to the day's midpoint. ([Ep 32 · 17:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=1020s))

2. A 'measured move' afternoon means…
   - ✅ The PM repeats roughly the AM range in the same direction
   - Price measures the moving average
   - The close equals the open
   - *Why:* If the morning moves 200 points, the afternoon can add another 200. ([Ep 5 · 29:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=1740s))


### 📰 The economic calendar  `news`
Sources: [Ep 10 · 1:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=60s), [Ep 10 · 2:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=120s), [Ep 23 · 3:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=180s), [Ep 29 · 3:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=180s), [Ep 40 · 8:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=480s), [Ep 40 · 25:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1500s), [Ep 15 · 6:00](https://www.youtube.com/watch?v=tGxuitjtO88&t=360s), [Ep 29 · 3:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=180s), [Ep 10 · 57:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=3420s)

**Goals:** Use news to choose days; Know how FOMC/NFP behave

**Read it every day**

Use any economic calendar (ICT uses ForexFactory). Red = high impact, orange = medium, yellow = low. The best setups originate around **high or medium impact** events for *your* market, inside the killzone. Low-impact days are for practice or reduced risk.

**Before and after the release**

Price often **builds up into a premium (or drops into a discount) before** the release, then uses the news to make the real move. Conservative entry: wait for the release, then for displacement + MSS + FVG.

**FOMC and NFP**  _(worked example: `newsDayMC`)_

FOMC (2:00 PM) often goes: initial leg, another leg, a fake-out leg, then the real setup (often around 2:30). NFP Friday can be wild or a dud. **As a learner, don't trade them** — study them.

**Intervention**

Rate decisions and similar events can bring 'manual intervention' that removes the day's normal boundaries. That's why event days are high risk.

**The day before a big speaker**

Ep 29: the day **before** the Fed chair speaks tends to be **low volatility**, a small-range day. It can be traded, but it takes experience; as a learner, it's better to sit it out. The event day itself (data at 8:30 plus a 2 PM speech) is the opposite: volatile and unpredictable.

**When margins go up**

Ep 10 tip for your notes: when the exchange **raises margins**, it is tipping its hand that **big moves are coming**. Size down, not up.

**Rules:**
- Trade around high/medium-impact news for your market
- Don't trade FOMC/NFP while learning
- Day before a big speech: expect a small range

**Common mistakes:**
- Ignoring the calendar and getting blindsided
- Trading the pre-news drift as if it were the setup

**Drills:** `newsDayMC`

1. Which calendar events does ICT focus on for setups?
   - ✅ High and medium impact (red/orange)
   - Only low impact (yellow)
   - None — he ignores news
   - *Why:* He's interested in red or medium impact, not yellow. ([Ep 40 · 8:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=480s))

2. Typical FOMC afternoon sequence?
   - ✅ Initial leg, another leg, a fake-out, then the real setup
   - One clean move at 2:00 exactly
   - No movement
   - *Why:* Like NFP: initial leg, another leg, a fake-out leg, then a real setup. ([Ep 23 · 1:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=60s))

3. What did ICT say about the day before a Fed chair speech?
   - ✅ Usually very low volatility, a small range day
   - The most volatile day of the month
   - Always bullish
   - *Why:* Ahead of the Fed chair it's going to be very quiet, a small range day. ([Ep 29 · 3:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=180s))

4. For a learner, FOMC and NFP days are best used for…
   - ✅ Study, not trading
   - Maximum size
   - Overnight holds
   - *Why:* He repeatedly says don't try to trade them while learning. ([Ep 37 · 2:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=120s))


### 📆 The weekly and yearly rhythm  `weekly-rhythm`
Sources: [Ep 36 · 8:00](https://www.youtube.com/watch?v=pWnMpdN_g98&t=480s), [Ep 37 · 5:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=300s), [Ep 37 · 13:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=780s), [Ep 25 · 12:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=720s), [Ep 16 · 31:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1860s), [Ep 34 · 9:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=540s), [Ep 11 · 4:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=240s), [Ep 39 · 32:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1920s)

**Goals:** Plan the week; Know the calendar quirks

**Done by Wednesday**

ICT trains students to **stop trading by Wednesday's NY session**, especially in NFP weeks: if you have something from Sunday's open to Wednesday, you're done; if not, don't force it. Thursday/Friday of NFP weeks tend to lose precision.

**Fridays and holidays**

On **Fridays** after a strong week, expect position squaring and retracement (short covering into a premium). Before a holiday weekend, afternoon volume is thin. Holiday sessions can close early (e.g., 1 PM) and reopen at 6 PM — gaps can follow.

**Seasonal tendencies**

Some months lean one way. From late April into **May**, stock indices have a tendency to weaken. Like snow on July 4th in Maryland being unlikely — it's a tendency, not a law.

**The Sunday opening gap**  _(worked example: `sundayGapMC`)_

Index futures reopen **Sunday 6 PM NY**. Plot the gap between Friday's close and Sunday's open across the whole week. Above it, it tends to act as support; below it, resistance — especially in consolidating weeks.

**Time comes first**

In Ep 39 ICT lists the time factors he says the algorithm leans on: **time of day, day of week, week of month, month of year** and **seasonal** influences.

A price level means little until the time is right, and the time means little unless price is at a key PD array. Check the clock and the calendar before the chart.

**Rules:**
- Target finishing the week by Wednesday's NY session
- Respect seasonals as tendencies
- Plot the Sunday opening gap all week
- Time first: time of day, day of week, week of month, month of year, season

**Common mistakes:**
- Forcing trades Thursday/Friday of NFP week

**Drills:** `sundayGapMC`, `weekPlanMC`

1. By when does ICT train students to stop trading for the week?
   - ✅ Wednesday's New York session
   - Friday's close
   - Monday's open
   - *Why:* If you haven't bagged anything from Sunday's open to Wednesday's NY session, don't trade. ([Ep 37 · 11:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=660s))

2. Index futures reopen for the week at…
   - ✅ Sunday 6 PM New York
   - Monday 9:30 AM New York
   - Sunday midnight London
   - *Why:* He refers to the session starting again around 6 PM and the Sunday gap. ([Ep 34 · 0:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=0s))

3. Above the Sunday opening gap, the gap tends to act as…
   - ✅ Support
   - Resistance
   - Nothing
   - *Why:* If it's above it, look for it to act as support; if below, resistance. ([Ep 34 · 9:00](https://www.youtube.com/watch?v=t8flQP5jy-Q&t=540s))

4. Which month did ICT highlight as seasonally weak for stock indices?
   - ✅ May
   - December
   - January
   - *Why:* Late April into May tends to be weak for the S&P, Nasdaq, Dow and Russell. ([Ep 25 · 12:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=720s))

5. Which of these is NOT one of the time factors ICT lists in Ep 39?
   - ✅ The trading volume of the previous day
   - Day of the week
   - Week of the month
   - *Why:* He lists time of day, day of week, week of month, month of year and seasonal influences. Volume is not on the list. ([Ep 39 · 32:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=1920s))


## Topic 07 — Bias & narrative
*Weekly expansion, daily Power of 3, and when to stand aside*

### 🗺️ Start with the week  `weekly-bias`
Sources: [Ep 2 · 13:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=780s), [Ep 2 · 14:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=840s), [Ep 40 · 22:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1320s), [Ep 40 · 23:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1380s), [Ep 40 · 24:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1440s)

**Goals:** Form a weekly expansion expectation

**Higher or lower — that's all**

Before the week opens, ask: is the next **weekly candle** more likely to **expand higher or lower**? You're not predicting the close or the whole range — just which side the action is on.

**What pulls it**

Look at the weekly and daily charts: is price drawn to an **old high**, an **old low**, an **FVG above**, or an **FVG below**? Context helps: seasonal tendencies, interest-rate expectations, earnings season, the 'tone' of the daily chart. If nothing stands out or the market has no news, it may be a lackluster week.

**One day is enough**

The weekly range might expand in just one or two days. If you catch a setup in that direction, you're done. Don't try to be right every day.

**Rules:**
- Weekly bias = which side expands
- Draws: old high, old low, FVG above, FVG below

**Common mistakes:**
- Trying to predict the weekly close

**Drills:** `weeklyDrawMC`

1. What are you trying to determine with weekly bias?
   - ✅ Whether the weekly candle is likely to expand higher or lower
   - The exact weekly close
   - The weekly high and low to the tick
   - *Why:* You're not predicting the close — just the likely expansion. ([Ep 2 · 13:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=780s))

2. Which factors did ICT list for a bearish week in Ep 2?
   - ✅ Seasonality, expected rate hikes, earnings season, heavy daily tone
   - Moon phases
   - RSI and MACD
   - *Why:* He listed seasonal tendencies, the Fed raising rates, earnings season and the daily chart's tone. ([Ep 2 · 13:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=780s))


### 🔺 Power of 3 on the daily candle  `power-of-3`
Sources: [Ep 9 · 2:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=120s), [Ep 10 · 8:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=480s), [Ep 10 · 14:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=840s), [Ep 10 · 16:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=960s), [Ep 10 · 17:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1020s), [Ep 38 · 42:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2520s)

**Goals:** Read a day as accumulation, manipulation, distribution

**Accumulation, manipulation, distribution**  _(worked example: `amdMC`)_

**Bullish day**: open → a false move **below** the open (the **Judas swing**, collecting sell stops) → rally → close near the high. **Bearish day**: open → false rally **above** the open → sell-off → close near the low.

**The key to bias**

ICT's 'brass tacks' of daily bias: is today's range more likely to **expand higher or lower than the opening price**? You don't need the close. Hunt your entry on the side of the open where the Judas forms.

**Opening range projection**

On a bearish day, measure from the **open to the Judas high** and project that distance **below** the open. That band is where short setups and 'close-proximity entries' tend to form. If price leaves the band, don't chase.

**Distribution late in the day**

On strong trend days the low (bearish) often forms late, around 3:30–3:45 PM. From that low to the close is distribution — not important to predict.

**The classic buy day**

Ep 38's shorthand for a bullish day: **open at midnight → trade down to make the low of the day → rally**. Your long comes from an OTE or a fair value gap after that low, ideally while buying the sell stops under a short-term low (with SMT as a bonus).

**Rules:**
- Bearish: sell at/above the open; bullish: buy at/below it
- Project open→Judas extreme to the other side

**Common mistakes:**
- Trying to predict the close
- Chasing after price leaves the opening-range band

**Drills:** `amdMC`, `openingRangeMC`

1. On a bullish Power-of-3 day, where is the Judas swing?
   - ✅ A false move below the opening price
   - A rally above the open
   - At the close
   - *Why:* Bullish: open near the low, false move lower makes the low, then rally. ([Ep 9 · 3:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=180s))

2. The 'key to bias' according to Ep 10 is knowing…
   - ✅ Whether the day's range is likely to expand higher or lower than the open
   - The exact closing price
   - The day's volume
   - *Why:* You just need to know if the daily range is more likely to expand higher or lower than the opening price. ([Ep 10 · 18:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1080s))

3. Bearish day. Open 100, Judas high 104. The opening-range band for short setups extends down to…
   - ✅ 96
   - 100
   - 108
   - *Why:* Take the open-to-high range (4) and project it below the open: 100 − 4 = 96. ([Ep 10 · 14:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=840s))

4. In ICT's 'classic buy day', what happens after the midnight open?
   - ✅ Price trades down to make the low of the day, then rallies
   - Price rallies straight up from the open
   - Price consolidates until 3 PM
   - *Why:* Ep 38: open at midnight, trade down, create the low of the day, rally; buy the OTE or FVG after the low. ([Ep 38 · 42:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2520s))


### 🧭 Daily bias from the draw  `daily-bias`
Sources: [Ep 7 · 3:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=180s), [Ep 7 · 7:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=420s), [Ep 10 · 18:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1080s), [Ep 10 · 22:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=1320s), [Ep 37 · 1:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=60s)

**Goals:** Hold a bias until the draw is reached

**Where is it drawing next?**

Find the next draw on the daily chart (old high, old low, FVG). Hold that bias **until it's reached**. A daily MSS lower plus a retrace into a daily FVG → expect lower days until the target.

**Few opposite candles**

In a sustained bearish delivery you'll see very few up-close days (and vice versa). Don't let one opposite day throw you out of your bias — though some days will be losses.

**Example sequence**

Daily swing low forms → next day washes below the open and closes high → expect bullish days into the FVG above → after a retrace to below equilibrium, expect 'open near the low' days again → stay bullish until the relative equal highs are taken.

**Counter-bias trades**

You *can* trade against the daily bias intraday, but with reduced size. For learners: don't.

**Rules:**
- Bias holds until the draw is reached
- Counter-bias = smaller size (or not at all while learning)

**Common mistakes:**
- Abandoning bias after one opposite day

**Drills:** `dailyBiasMC`

1. How long do you hold a daily bias?
   - ✅ Until the draw on liquidity is reached (or clearly invalidated)
   - One day only
   - Forever
   - *Why:* Until it gets that high or low, you stay with that bias. ([Ep 7 · 7:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=420s))

2. During a sustained bearish delivery, you see one up-close day. What now?
   - ✅ Expected occasionally — keep the bearish bias until the draw is hit
   - Flip to bullish
   - Stop trading for a month
   - *Why:* Not every candle is a down-close candle; don't make a big deal of one day. ([Ep 10 · 9:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=540s))


### 🇬🇧 London often makes the day's extreme  `london-tendency`
Sources: [Ep 40 · 35:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2100s), [Ep 40 · 36:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2160s), [Ep 21 · 30:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1800s), [Ep 20 · 8:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=480s)

**Goals:** Use London to confirm the daily direction

**70% of the time**

If your directional bias is correct, the **London session** forms the **high or low of the day** most of the time (ICT says about 70%). Bullish: London makes the low; New York then retraces into an OB/FVG to continue higher.

**Use what happened while you slept**

If you wake at 7 AM and London already made a Judas move above the midnight open (bearish) and turned down, your daily bias has an advantage. Look for the next short-term rally above the 8:30 open for the NY setup.

**Rules:**
- London often sets the day's high/low (≈70% with correct bias)

**Common mistakes:**
- Ignoring London's move when planning NY

**Drills:** `londonMC`

1. How often does ICT say London creates the high or low of the day (with correct bias)?
   - ✅ About 70% of the time
   - Never
   - Exactly 100%
   - *Why:* London creates the high or the low most of the time — 70% if your directional bias is correct. ([Ep 40 · 34:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2040s))


### 🧘 When to stand aside  `neutral`
Sources: [Ep 7 · 10:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=600s), [Ep 9 · 11:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=660s), [Ep 12 · 60:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3600s), [Ep 12 · 62:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3720s), [Ep 19 · 60:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=3600s), [Ep 19 · 62:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=3720s), [Ep 32 · 1:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=60s), [Ep 32 · 4:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=240s)

**Goals:** Recognise no-trade conditions

**Hanging around equilibrium**

When the daily chart consolidates around equilibrium, even ICT struggles to read bias. Then you either trade intraday liquidity pools like surgical strikes (small, quick) — or do nothing.

**Target hit → neutral**

After the draw is reached (e.g., an old daily low taken), the daily is neutral until a new structure forms. 'I don't know' is an honest, professional answer.

**Choppy, sloppy markets**

If a market is back-and-forth with nothing clean, close the chart. Treat it like a rattlesnake on the trail: back away. You don't need to trade every day.

**Big overnight move**

If index futures made a huge run overnight (London), **don't chase it** in the NY morning. Expect consolidation; wait for the afternoon and a raid on the morning or lunch extremes.

**The one-sided test**

High probability = you can easily argue the trade in one direction but struggle to argue the opposite. If both sides are equally easy, it's a coin flip — skip it.

**After an outside day**

An **outside day** makes a higher high *and* a lower low than the day before. Ep 32: a big down-close outside day that falls just short of an old low often leads to a **choppy** next day.

When price trades back into the **middle of the range**, the odds move to about **50/50**: it is as likely to go up as down. Trade only what the current dealing range shows, or wait. If you are getting chopped up, wait for 3 PM.

**Rules:**
- No clear draw → no trade
- Big overnight move → avoid the AM, wait for PM
- Only take ideas you can't easily argue the other way
- Middle of the range = 50/50: trade the current dealing range or wait

**Common mistakes:**
- Trading because you have time in front of the charts

**Drills:** `standAsideMC`

1. The daily target was just reached and price is back inside the range. ICT's stance?
   - ✅ Neutral — no trades until structure gives a new idea
   - Immediately reverse
   - Double size
   - *Why:* He said he was neutral and wasn't taking trades after the outlined move delivered. ([Ep 12 · 61:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3660s))

2. Nasdaq rallied hugely overnight before NY. What does the model suggest for the NY morning?
   - ✅ Don't chase; avoid the AM and wait for the afternoon setup
   - Buy at the open
   - Short immediately
   - *Why:* Big overnight run → avoid the New York session, wait until after lunch. ([Ep 9 · 15:00](https://www.youtube.com/watch?v=iZLXnNiZm_s&t=900s))

3. What makes an idea 'high probability' in ICT's one-sided test?
   - ✅ It's easy to frame one way and hard to frame the other
   - Both directions look equally good
   - An indicator agrees
   - *Why:* If you can easily frame bullish but it's a stretch to frame bearish, that's high probability. ([Ep 12 · 61:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=3660s))

4. Price is back in the middle of the range after an outside day. What are the odds of the next move?
   - ✅ About 50/50, up or down
   - Strongly up
   - Strongly down
   - *Why:* Ep 32: in the middle of the range it is a 50/50 probability, so you only trade the current dealing range or stand aside. ([Ep 32 · 4:00](https://www.youtube.com/watch?v=hzoMJQlEv5M&t=240s))


### ⚙️ Changing gears intraday  `change-gears`
Sources: [Ep 38 · 2:00](https://www.youtube.com/watch?v=36184dDAqtM&t=120s), [Ep 38 · 3:00](https://www.youtube.com/watch?v=36184dDAqtM&t=180s), [Ep 38 · 9:00](https://www.youtube.com/watch?v=36184dDAqtM&t=540s), [Ep 38 · 29:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1740s), [Ep 41 · 4:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=240s)

**Goals:** Spot when the narrative has changed

**Signs your intraday bias is wrong**

You expected a run lower; instead multiple lows get taken **with no shorting opportunity**, then the 15m shifts structure higher and a retrace into the new FVG holds. That's the market telling you the narrative is now an afternoon run higher (e.g., to the previous day's high).

**No setup, no loss**

If your expected level isn't reached and no setup formed, you didn't lose anything. Missing a level doesn't make you wrong in the account.

**After a failed expectation on news**

When a high-impact event doesn't deliver what you expected, step away for a while instead of forcing it.

**Rules:**
- Let structure + FVG behaviour change the narrative
- No setup = no loss

**Common mistakes:**
- Clinging to the morning plan after structure flips

**Drills:** `changeGearsMC`

1. Your expected draw lower isn't reached; the 15m shifts higher and a retrace into its FVG holds. The likely new narrative?
   - ✅ An afternoon run higher (e.g., to the previous day's high)
   - The original short is still valid
   - No information
   - *Why:* That's how ICT changed gears in Ep 38, targeting the previous day's high. ([Ep 38 · 28:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1680s))


## Topic 08 — Intermarket & SMT
*Using related markets as the only 'indicators' you need*

### 🚤 Indices move in tandem  `tandem`
Sources: [Ep 7 · 19:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1140s), [Ep 7 · 21:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1260s), [Ep 13 · 10:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=600s), [Ep 14 · 3:00](https://www.youtube.com/watch?v=NUdu1n-ML98&t=180s)

**Goals:** Use ES/NQ/YM together

**All boats rise**

ES, NQ and YM usually move together. If ES shows a clean MSS + FVG and NQ doesn't, ICT may use ES's **timing** to enter NQ. If ES is strong while NQ lags, NQ tends to be pulled along in sympathy.

**Watch, don't clutter**

He watches the other indices on separate screens rather than putting indicators on his chart. Related markets are the 'indicators' that don't hide price.

**Rules:**
- Check the sister index before entering

**Common mistakes:**
- Trading one index in isolation

**Drills:** `tandemMC`

1. ES shows MSS + FVG; NQ shows no FVG but is turning at the same time. What did ICT do?
   - ✅ Used ES's timing to enter NQ
   - Skipped NQ forever
   - Shorted NQ
   - *Why:* He used the S&P setup as his 'indicator' for the Nasdaq long. ([Ep 7 · 21:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1260s))


### 🪞 SMT divergence  `smt`
Sources: [Ep 7 · 23:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1380s), [Ep 7 · 25:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1500s), [Ep 22 · 44:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2640s), [Ep 29 · 4:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=240s), [Ep 35 · 6:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=360s), [Ep 35 · 7:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=420s), [Ep 38 · 43:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2580s)

**Goals:** Read SMT properly; Know when it means nothing

**A crack in correlation**  _(worked example: `smtMC`)_

**Bullish SMT**: at a key low, one index makes a **lower low** but its sister makes a **higher low**. The one that refused to go lower shows real accumulation; the lower low was just a stop run.

**Bearish SMT**: one makes a **higher high**, the other fails — distribution.

**Only with a bias**

SMT **confirms** an idea you already had. By itself it means nothing — ICT blew accounts in the '90s trading divergences alone. Around 8:30, 9:30 and news, divergences appear and disappear; without a bias you'll chase ghosts.

**How to plot it**

TradingView: add the sister contract with the compare (+) tool. Set the price source to **low** when looking for bullish SMT at lows, **high** for bearish SMT at highs.

**Typical timing**

After a strong early run (before or around 7 AM), expect a deep retracement and look for SMT near the **9:30** open to set up the next leg.

**Rules:**
- SMT confirms an existing bias; never trade it alone
- Compare lows for bullish, highs for bearish

**Common mistakes:**
- Trading every divergence
- Comparing closes instead of highs/lows

**Drills:** `smtMC`

1. Bullish SMT looks like…
   - ✅ NQ makes a lower low while ES makes a higher low
   - Both make lower lows
   - Both make higher highs
   - *Why:* One index refuses the lower low — real accumulation. ([Ep 35 · 8:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=480s))

2. Should you trade SMT divergence by itself?
   - ✅ No — it confirms an idea you already had
   - Yes, it's a complete system
   - Only on the 1m
   - *Why:* By itself it doesn't mean anything; he blew accounts trading it alone in the '90s. ([Ep 7 · 26:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1560s))

3. To check bullish SMT on TradingView's compare line, set the source to…
   - ✅ Low
   - Close
   - Volume
   - *Why:* You're comparing lows, so plot on the low. ([Ep 35 · 7:00](https://www.youtube.com/watch?v=MdYrslpUezU&t=420s))


### 💵 The dollar: risk-on, risk-off  `dxy`
Sources: [Ep 20 · 9:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=540s), [Ep 21 · 2:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=120s), [Ep 21 · 5:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=300s), [Ep 40 · 41:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2460s), [Ep 40 · 45:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2700s)

**Goals:** Use the dollar to frame other markets

**Risk-off**

**Dollar up = risk-off**: money flees to safety; foreign currencies and stock indices tend to fall.

**Risk-on**

**Dollar down = risk-on**: stock indices and foreign currencies find it easier to rally.

**Use the market with the news**  _(worked example: `riskOnMC`)_

In Ep 40, USDCAD had the high-impact release. Its drop (dollar weaker) framed a risk-on morning — and the S&P rallied. Use the market that has the news driver to frame the others.

**Inverse pairs**

EURUSD is roughly the inverse of DXY. In Ep 20, EURUSD ran the previous week's high at the exact moment DXY reached the level ICT expected to be bought — a false breakout short in EURUSD.

**Rules:**
- Dollar up = risk-off; dollar down = risk-on

**Common mistakes:**
- Buying indices into a surging dollar without a reason

**Drills:** `riskOnMC`

1. The dollar index is rallying strongly. Typical effect?
   - ✅ Risk-off: indices and foreign currencies tend to fall
   - Risk-on: indices rally
   - No effect
   - *Why:* Dollar up is risk-off; money pours into the dollar and out of risk assets. ([Ep 21 · 2:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=120s))

2. USDCAD drops on a high-impact Canadian release. What does that suggest for ES that morning?
   - ✅ Easier to rally (risk-on)
   - Easier to fall
   - Nothing
   - *Why:* Lower dollar → risk-on → easier for the S&P to go higher. ([Ep 40 · 41:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2460s))


### 🔍 Picking the pair  `fx-pairs`
Sources: [Ep 8 · 12:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=720s), [Ep 17 · 4:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=240s), [Ep 40 · 47:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2820s), [Ep 40 · 48:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2880s)

**Goals:** Choose the stronger/weaker pair; Use institutional price levels

**Break a cross into its parts**

For a cross like EURJPY, check each currency (e.g., 6E euro futures vs the yen). Strong euro + weak yen = EURJPY bias up.

**Relative strength via SMT**

News on EUR, but in a risk-on move GBPUSD refuses to make a lower low while EURUSD does? The one that held is the stronger buy (it'll move in sympathy). Same with AUD vs NZD.

**Institutional price levels**

In FX, big figures (**.00**) and the **20, 50, 80** levels attract liquidity and commerce. They often line up with projections and old lows as targets.

**Rules:**
- Trade the pair that shows relative strength in your direction
- Note 00/20/50/80 levels

**Common mistakes:**
- Picking the pair with the news without checking its correlated pair

**Drills:** `pairPickMC`

1. Risk-on morning: EURUSD makes a lower low, GBPUSD doesn't. Which is the better buy?
   - ✅ GBPUSD — it showed relative strength
   - EURUSD
   - Neither
   - *Why:* The one that fails to make a lower low is the relative strength leader. ([Ep 40 · 45:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=2700s))

2. Which FX price levels does ICT call institutional?
   - ✅ 00, 20, 50 and 80
   - 13, 27, 61
   - Only 00
   - *Why:* He calls the zero, 20, 50 and 80 levels institutional price levels. ([Ep 17 · 4:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=240s))


## Topic 09 — The 2022 model
*Putting it together: from bias to the order ticket*

### 🧩 The model, step by step  `model-steps`
Sources: [Ep 2 · 45:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2700s), [Ep 2 · 48:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2880s), [Ep 6 · 17:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1020s), [Ep 6 · 22:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1320s), [Ep 24 · 33:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1980s), [Ep 24 · 35:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2100s)

**Goals:** Run the full checklist in order

**Before the session**

1. **Bias**: weekly expansion → daily draw on liquidity.
2. **Map**: previous-day/session highs and lows, relative equal highs/lows, FVGs above and below.
3. **Calendar**: is there high/medium-impact news? Which window?

**In the window**  _(worked example: `setupMC`)_

4. **Liquidity run** against your bias (bearish → run on buy stops above a high).
5. Immediately find the **nearest short-term low** — that's the **trigger**.
6. Wait for **displacement** that takes out the trigger and closes beyond it (the MSS).
7. In the displacement leg, find the **FVG** (search 5→1m). It must be in the **premium half** of the leg for a short.

**The order**

8. **Entry**: limit at the FVG's near edge (bearish: just above candle 3's high).
9. **Stop**: above candle 1/2 of the FVG, or above the swing high if you want room (size down).
10. **Target**: nearest opposing liquidity — internal first (FVG/short-term low in discount), external next (sell stops below the lows).

**If any step is missing**

No liquidity run, no displacement, no FVG, or the FVG in the wrong half: **no trade**. The model keeping you out of a bad day is the model working.

**Rules:**
- Liquidity → trigger → displacement → FVG in premium/discount → entry/stop/target
- Missing step = no trade

**Common mistakes:**
- Entering on the liquidity run itself
- Skipping the premium/discount filter

**Drills:** `setupMC`, `checklistOrder`, `modelScene`

1. Bearish setup: price runs above relative equal highs. What do you look for next?
   - ✅ The nearest short-term low — the trigger — to be taken with displacement
   - An immediate short at market
   - A bullish engulfing candle
   - *Why:* As soon as it goes above, pan back and find the nearest short-term low; until it's taken there's no setup. ([Ep 24 · 33:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1980s))

2. Where must the entry FVG be for a short?
   - ✅ Inside the displacement leg and at/above its 50%
   - Anywhere below the high
   - Below the displacement low
   - *Why:* Gap inside the leg, and only sell in premium of that leg. ([Ep 25 · 38:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2280s))

3. The bearish limit entry in the FVG is typically placed at…
   - ✅ Just above candle 3's high (the near edge)
   - Candle 1's high
   - The day's high
   - *Why:* Easiest entry: trading just above candle three's high. ([Ep 6 · 17:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1020s))

4. Which target comes first under the model?
   - ✅ The nearest opposing liquidity — low-hanging fruit
   - The lowest low of the year
   - Wherever you feel like
   - *Why:* Don't get fancy — take the closest target and let the market go further without you. ([Ep 2 · 48:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2880s))


### ✌️ The two ways a setup starts  `two-strategies`
Sources: [Ep 24 · 36:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2160s), [Ep 24 · 37:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2220s), [Ep 24 · 38:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2280s), [Ep 3 · 13:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=780s), [Ep 31 · 3:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=180s)

**Goals:** Use a liquidity run OR an old FVG as the trigger zone

**Strategy 1: a liquidity run**

Price runs relative equal highs (or an old high). Then: nearest short-term low → displacement through it → FVG → short.

**Strategy 2: an old FVG**  _(worked example: `twoStrategiesMC`)_

Price rallies into an **older, higher-timeframe FVG** above (bearish case). It doesn't have to fill it — anywhere inside is enough. Treat the FVG like the liquidity level: then wait for the short-term low to break with displacement and the new FVG to form.

**Mirror for longs**

Run below relative equal lows, or drop into an old bullish FVG below; then a short-term high taken with displacement and a new bullish FVG.

**Rules:**
- Trigger zone = liquidity pool OR old FVG

**Common mistakes:**
- Requiring a full fill of the old FVG

**Drills:** `twoStrategiesMC`

1. What are the two ways ICT says a setup starts in this model?
   - ✅ A run on relative equal highs/lows, or price trading into an old FVG
   - A moving-average cross or RSI 70
   - Gap up or gap down
   - *Why:* 'That's the two entry strategies for this model.' ([Ep 24 · 37:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2220s))

2. Price trades into the lower half of an old bearish FVG above. Must it reach the top before you look for the setup?
   - ✅ No — anywhere inside is fine
   - Yes, full fill required
   - Yes, it must exceed it
   - *Why:* It doesn't have to close it; anywhere in it is good. ([Ep 24 · 36:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=2160s))


### 🎟️ Entry options  `entries`
Sources: [Ep 6 · 36:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2160s), [Ep 16 · 24:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1440s), [Ep 29 · 7:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=420s), [Ep 38 · 44:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2640s), [Ep 38 · 45:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2700s), [Ep 7 · 25:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1500s), [Ep 31 · 5:00](https://www.youtube.com/watch?v=OYNpIeu9czw&t=300s)

**Goals:** Choose an entry technique that fits you

**Low-threshold limit**

Limit at the FVG's near edge (+1 tick/pip). Fills most often, more points of risk, but you control money risk with size. ICT teaches this so you **stop missing trades**.

**Close-proximity entry**

If you missed the exact gap, entering **very close** to it (while price hasn't run away) is acceptable. Once a target low has been taken out, you're chasing — don't.

**Bullish entry menu (Ep 38)**  _(worked example: `entryMenuMC`)_

1. **OTE**: 62–79% of the low→high leg.
2. **Turtle soup**: a low taken by a lower low (stop raid) + OTE.
3. **FVG in discount**: buy at its top edge, stop below the lower low.
4. **Buy stop above the swing high** after the gap is tagged ('buying strength' — not preferred).

**Re-entries**

Missed the first? Each new short-term structure break with a new FVG offers another entry in the same direction — buses on a schedule.

**Rules:**
- Default: limit at the FVG edge
- Close proximity OK; chasing after the target is taken is not

**Common mistakes:**
- Only accepting a perfect fill

**Drills:** `entryMenuMC`

1. What is 'turtle soup' in ICT's terms?
   - ✅ A fake break of an old low (to buy) or old high (to sell)
   - A gap fill
   - A moving-average bounce
   - *Why:* A fake break below an old low and rally, or above an old high and drop. ([Ep 7 · 25:00](https://www.youtube.com/watch?v=G8-z91acgG4&t=1500s))

2. You missed the FVG entry by a little and price hasn't reached the target. A close-proximity entry is…
   - ✅ Acceptable
   - Never allowed
   - Only for FX
   - *Why:* In Ep 29 he shows getting in close to the FVG without it running away is fine. ([Ep 29 · 7:00](https://www.youtube.com/watch?v=QkokVv0owSE&t=420s))

3. Which bullish entry did ICT call 'not preferred'?
   - ✅ A buy stop above the swing high after the FVG tag (buying strength)
   - OTE
   - FVG in discount
   - *Why:* He lists it but says it's not his preferred strategy. ([Ep 38 · 43:00](https://www.youtube.com/watch?v=36184dDAqtM&t=2580s))


### 🛑 Where the stop goes  `initial-stop`
Sources: [Ep 6 · 17:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=1020s), [Ep 22 · 17:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=1020s), [Ep 25 · 43:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2580s), [Ep 25 · 44:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2640s), [Ep 21 · 22:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1320s)

**Goals:** Place an initial stop by the rules

**The rules**  _(worked example: `stopPlaceMC`)_

**Minimum**: 1–2 ticks beyond the candle that creates the FVG (bearish: above candle 1 or 2's high).
**Conservative**: beyond the swing high (the liquidity-run extreme).
If there's a second gap beyond yours, the stop must allow for a stab into it.

**Wide stop? Size down**

Volatile market → wider stop → **smaller size** (micros: MES $5/pt vs ES $50/pt). Shrinking the stop so you can trade bigger is how you get knocked out prematurely.

**Always a hard stop**

'I know where I'll get out' isn't a stop. If you can't define it, you don't have a trade.

**Rules:**
- Stop beyond the FVG-forming candle (min) or swing extreme (conservative)
- Size to the stop, not the other way round

**Common mistakes:**
- A mental stop
- Shrinking the stop to fit a bigger size

**Drills:** `stopPlaceMC`

1. The minimum initial stop for a bearish FVG entry goes…
   - ✅ Just above the candle that creates the FVG
   - Just above the entry price
   - Below the entry
   - *Why:* Use the candle that creates the FVG — one or two ticks above it. ([Ep 25 · 43:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2580s))

2. The market is very volatile and the logical stop is wide. ICT's answer?
   - ✅ Keep the logical stop and trade smaller (e.g., micros)
   - Tighten the stop
   - Skip stops
   - *Why:* Use micros if you need that much stop to sleep at night. ([Ep 25 · 44:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2640s))


### 🚫 When the model doesn't form  `no-setup`
Sources: [Ep 4 · 1:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=60s), [Ep 24 · 17:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1020s), [Ep 24 · 23:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1380s), [Ep 30 · 7:00](https://www.youtube.com/watch?v=CL94EnGqB4Q&t=420s), [Ep 41 · 11:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=660s)

**Goals:** Recognise and respect a no-setup day

**No FVG, no trade**

Break lower with no FVG? Not a trade. Price traded into the zone but never displaced back through the old low? Not a trade. FVG formed without displacement through the short-term low? Not a trade.

**The model protects you**  _(worked example: `validSetupMC`)_

On many days price moves a lot without giving the setup — and then the *real* move comes the other way, which *does* give a setup. The rules filter out exactly the trades that would have hurt.

**No trade = no loss**

A day with no setup is not a losing day. Missing a move is only a loss if you let it eat at you.

**Rules:**
- Any missing element → stand aside

**Common mistakes:**
- Forcing a 'nearly' setup

**Drills:** `validSetupMC`

1. Price ran the highs and broke lower, but no FVG formed. Trade?
   - ✅ No — no FVG, no trade
   - Yes, at market
   - Yes, with double size
   - *Why:* Rules are specific: without the gap it doesn't meet the criteria. ([Ep 4 · 1:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=60s))

2. Price took the sell stops below an old low at 9:30, but never displaced back above it. Long?
   - ✅ No — no displacement, so no FVG to buy
   - Yes, it's a sweep
   - Yes, buy the low
   - *Why:* In Ep 24 he showed exactly this: no energetic move above the low → no trade. ([Ep 24 · 23:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1380s))


### ⏱️ Setups through the day  `sessions-setups`
Sources: [Ep 16 · 19:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1140s), [Ep 16 · 21:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1260s), [Ep 38 · 17:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1020s), [Ep 38 · 19:00](https://www.youtube.com/watch?v=36184dDAqtM&t=1140s), [Ep 39 · 44:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2640s), [Ep 39 · 68:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4080s)

**Goals:** Know the windows and how many trades

**Scalp model vs day trade**

The YouTube model run on 1–5m charts is essentially a **scalping** model. To trade the daily range, use the **15m and 5m** with the same entry criteria and hold toward the daily draw.

**Windows**

Typical windows for index futures: **8:30**, **9:30** and **1:30 PM**, plus a common setup in the **3–4 PM** last hour. The morning often offers 2–3 setups.

**How many**  _(worked example: `sessionPlanMC`)_

ICT's rule of thumb: no more than **four** trades — two AM, two PM. The simplified rule he gave his son: **one live trade in the morning** (8:30 *or* 9:30; if 8:30 loses he may try 9:30). If the morning is profitable, the afternoon is **demo only**. If the morning was missed or lost, he may trade the afternoon.

**Rules:**
- Max ~4 trades/day; learners: one live trade per morning
- Morning win → afternoon on demo

**Common mistakes:**
- Trading every window every day

**Drills:** `sessionPlanMC`

1. Under the rule ICT gave his son, if the morning trade is profitable, the afternoon is…
   - ✅ Demo/paper only
   - Double size
   - Mandatory to trade
   - *Why:* If he makes money in the morning, he paper trades the afternoon — discipline over greed. ([Ep 39 · 67:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4020s))

2. Which time windows did ICT list for his son's model?
   - ✅ 8:30, 9:30 and 1:30 (plus the 3–4 PM hour)
   - Only 4 PM
   - Midnight only
   - *Why:* He takes him to the market at 8:30, 9:30 and the afternoon, and mentions the 3–4 PM macro. ([Ep 39 · 73:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4380s))


### 🌱 A starter model: 5 points  `starter-model`
Sources: [Ep 39 · 48:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2880s), [Ep 39 · 49:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2940s), [Ep 39 · 50:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3000s), [Ep 39 · 53:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3180s), [Ep 39 · 59:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3540s)

**Goals:** Adopt a low-threshold objective while learning

**The recipe**

Bearish day at 8:30: price is **above the midnight open**, runs a short-term high (buy stops), then breaks a short-term low creating an **FVG**. Sell the retrace into it. Aim at the sell-side below — but **take 5 ES points and get out** while learning.

**Why 5**

Five points is about the **minimum** a setup should yield — below that, commissions eat you. It's low-hanging fruit you can find even on choppy days. Later you take a partial at 5 and hold the rest for the liquidity pool.

**The math**  _(worked example: `starterMathMC`)_

1 ES contract × 5 points × $50 = **$250**. Once a day, five days = 25 points ≈ **$1,250/week**. Not guaranteed — but it shows why you don't need big moves.

**Rules:**
- Low threshold first: 5 points (ES)
- One trade, then stop

**Common mistakes:**
- Holding for 30 points before you can reliably take 5

**Drills:** `starterMathMC`

1. Why does ICT pick 5 points as the minimum objective?
   - ✅ Less than that and commissions kill you; it's easy to find
   - It's a Fibonacci number
   - The exchange requires it
   - *Why:* Anything less is ultra short-term scalping and commission costs will kill you. ([Ep 39 · 48:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=2880s))

2. One ES contract, 5 points a day, 5 days. Gross weekly?
   - ✅ $1,250
   - $250
   - $5,000
   - *Why:* $50 × 5 = $250/day × 5 = $1,250. ([Ep 39 · 53:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3180s))


### 🧬 Your unique model  `unique-model`
Sources: [Ep 16 · 47:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2820s), [Ep 16 · 49:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2940s), [Ep 23 · 10:00](https://www.youtube.com/watch?v=TV9TfwHXuqs&t=600s), [Ep 25 · 54:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=3240s)

**Goals:** Pick one setup and specialise

**One setup, many days**

Your unique model is **one setup** that repeats the same general idea on different days and charts. In one FOMC afternoon ICT counted eight possible entries — each could be someone's model.

**Don't be a kid in a candy store**

His private students with too many tools struggled to settle on one. This simplified model exists so you can pick **one pattern, at one time, with one logic** — and submit to it.

**Rules:**
- Specialise in one repeatable setup

**Common mistakes:**
- Hopping between setups after two losses

1. What does ICT mean by your 'unique model'?
   - ✅ One setup you recognise repeatedly across days and markets
   - A secret indicator
   - A model nobody else can use
   - *Why:* A setup so similar every time that it repeats the same general idea on different days. ([Ep 16 · 47:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2820s))


## Topic 10 — Targets & trade management
*Where to get out, how to scale, when to move the stop*

### 🍎 Low-hanging fruit  `targets`
Sources: [Ep 2 · 48:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2880s), [Ep 3 · 19:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1140s), [Ep 3 · 20:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1200s), [Ep 6 · 38:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2280s), [Ep 19 · 83:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=4980s)

**Goals:** Pick realistic first targets

**Nearest opposing liquidity**

For a short, the first objective is the **closest** sensible target: a short-term low (sell stops), an FVG in discount, below 50% of the range. Don't aim for the lowest low of the move — sometimes the market denies it.

**Scaling targets**  _(worked example: `targetLadderMC`)_

Common ladder: **1)** internal FVG/50% → **2)** sell stops below short-term lows → **3)** external draw (relative equal lows, previous day's low, daily FVG). Take partials along the way.

**First objective inside a gap**

When the target is an opposing FVG, the **near edge** of that gap is the first objective; reaching for its far edge is something you grow into.

**Rules:**
- First target = nearest opposing liquidity
- Near edge of an opposing FVG first

**Common mistakes:**
- Holding everything for the furthest target

**Drills:** `targetLadderMC`

1. Your short's first target should be…
   - ✅ The nearest sensible opposing liquidity
   - The year's low
   - Wherever breakeven is
   - *Why:* Low-hanging fruit: get the closest target and let the market go further without you. ([Ep 2 · 48:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2880s))

2. Targeting an opposing FVG while short, which edge is the first objective?
   - ✅ The near edge (its high)
   - The far edge (its low)
   - Its middle only
   - *Why:* The candle low that marks the high end of the gap was the first objective inside it. ([Ep 3 · 19:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=1140s))


### 🪶 Don't demand the exact level  `fluff`
Sources: [Ep 17 · 20:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=1200s), [Ep 17 · 21:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=1260s), [Ep 22 · 36:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2160s), [Ep 37 · 1:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=60s)

**Goals:** Set exits slightly before the level

**Fluff the exit**

If you expect a level, set your exit **slightly before it**. FX: **3–5 pips** (new traders: 10), because brokers can widen spreads. Futures: exit just **above** a downside target (or below an upside one) so shallow runs still fill you.

**Overzealous limits**

ICT admits many great exits escaped him because his limit was 'too perfect'. A slightly worse exit that fills beats a perfect one that doesn't.

**Rules:**
- FX: 3–5 pips early (10 for beginners)
- Futures: a little before the level

**Common mistakes:**
- Placing the take-profit exactly on the level

**Drills:** `fluffMC`

1. You're short EURUSD expecting 1.0900. Where's a sensible take-profit?
   - ✅ Around 1.0905 (a few pips early)
   - Exactly 1.0900
   - 1.0890
   - *Why:* Fluff exits by 3–5 pips (10 if new) to allow for spread. ([Ep 17 · 21:00](https://www.youtube.com/watch?v=5WIqHJDQ_p4&t=1260s))


### 📏 Standard-deviation projections  `projections`
Sources: [Ep 8 · 8:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=480s), [Ep 12 · 33:00](https://www.youtube.com/watch?v=8GkQfdAXZP0&t=1980s), [Ep 16 · 10:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=600s), [Ep 16 · 13:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=780s), [Ep 22 · 51:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=3060s), [Ep 16 · 11:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=660s)

**Goals:** Project targets when there's no obvious liquidity

**When the chart runs out of levels**

In an expansion with no old high/low nearby, project the swing. Anchor on the swing that **started** the move (e.g., the intermediate-term high down to the long-term low, bodies to bodies), then use **−1, −1.5, −2** (and further) standard deviations.

**Precision needs narrative**  _(worked example: `projectionMC`)_

In Ep 16 a body-anchored projection hit the ES daily low to the tick — just below a daily order block and below relative equal lows. Precision only matters when it lines up with liquidity and a PD array.

**First and second projection**

Ep 16: once price breaks the low and expands, the **first** projection level (body-anchored) is the first target; if it keeps going, the **next** standard deviation is the one after. In the example the second level sat just under a daily bullish order block and below relative equal lows, and it marked the low to the tick.

Scale out at the first, hold a runner for the next.

**Rules:**
- Projections are generic targets; confirm with liquidity/arrays

**Common mistakes:**
- Drawing many fibs until one 'hits'

**Drills:** `projectionMC`

1. When are standard-deviation projections most useful?
   - ✅ When price is expanding and there's no obvious old high/low to target
   - Always, instead of liquidity
   - Never
   - *Why:* In Ep 8 he used −1 SD when there was no old high nearby. ([Ep 8 · 8:00](https://www.youtube.com/watch?v=7rbV8aWkcqY&t=480s))

2. What makes a projection level meaningful?
   - ✅ It lines up with liquidity and a PD array in the narrative
   - It's a round number
   - It's the −4 level
   - *Why:* Precision is only beneficial with the other narrative incorporated. ([Ep 16 · 12:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=720s))

3. In Ep 16, why did ICT trust the deeper projection as the target?
   - ✅ It lined up with a daily order block and relative equal lows below
   - It was a round number
   - It was the furthest level he could draw
   - *Why:* Precision only counts with narrative: the level sat just beneath a daily bullish order block and under relative equal lows (liquidity). ([Ep 16 · 11:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=660s))


### 💰 Partials: fund the trade  `partials`
Sources: [Ep 14 · 3:00](https://www.youtube.com/watch?v=NUdu1n-ML98&t=180s), [Ep 16 · 23:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1380s), [Ep 16 · 24:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1440s), [Ep 40 · 14:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=840s), [Ep 39 · 64:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=3840s), [Ep 26 · 6:00](https://www.youtube.com/watch?v=k26euOG6zAk&t=360s)

**Goals:** Use partials to reduce risk and stress

**Pay the trader**

Take part of the position off at the first objective. That **funds** the trade: you can move the stop to around breakeven and let the rest work, even through lunch on a resting limit.

**Why it matters**

If price reverses to your entry after the first target, the partial has already paid you. It also quenches the urge to choke the trade with a tight trailing stop.

**Partial before the stop**  _(worked example: `partialsMC`)_

If the trade starts to fail (e.g., order flow breaks), taking some off before the stop is hit is fine — it's not panic, it's management. The stop is still paid to do its job.

**Rules:**
- Partial at first objective → stop near breakeven

**Common mistakes:**
- All-or-nothing exits

**Drills:** `partialsMC`

1. Why take a partial at the first target?
   - ✅ It funds the position so you can reduce risk on the rest
   - Brokers require it
   - It increases leverage
   - *Why:* Taking one off funds the trade; move the stop to breakeven and see what the range yields. ([Ep 16 · 23:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=1380s))


### 🪜 Moving the stop  `stop-management`
Sources: [Ep 6 · 41:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2460s), [Ep 13 · 24:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1440s), [Ep 13 · 26:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1560s), [Ep 25 · 44:00](https://www.youtube.com/watch?v=CnTXwAuDi9Y&t=2640s), [Ep 41 · 46:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2760s), [Ep 41 · 48:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2880s)

**Goals:** Apply the 50%/75% rule; Avoid strangling the trade

**The 50% / 75% rule**  _(worked example: `stopRuleCalc`)_

Range = entry → target.
- When price has moved **50%** of that range in your favour → **trim the stop by 25%** of its original distance.
- At **75%** of the range → **stop to breakeven**.
No jamming to breakeven early.

**Structure-based trailing**

Don't trail until a **significant** swing (e.g., an intermediate-term low) is taken in your favour. Then trail behind the latest supporting candles/swing — **never inside** the current retracement zone, or you'll be stopped right before the move.

**What to watch instead of P&L**

Is order flow intact (down-close candles supporting a long)? Are short-term lows being run with energy and re-accumulated in FVGs? If yes, you're on side — hold.

**Rules:**
- 50% of range → trim stop 25%
- 75% of range → breakeven
- Trail only after significant structure is taken

**Common mistakes:**
- Breakeven after 5 ticks
- Trailing inside the retracement

**Drills:** `stopRuleCalc`

1. Entry 100, target 120, stop 92 (long). Price reaches 110. Per the rule, the stop moves to…
   - ✅ 94
   - 100
   - 92
   - *Why:* 110 is 50% of the range → trim the 8-point stop distance by 25% (2 points): 92 → 94. ([Ep 41 · 46:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2760s))

2. Same trade: price reaches 115. The stop goes to…
   - ✅ 100 (breakeven)
   - 94
   - 110
   - *Why:* At 75% of the expected range, the stop goes to breakeven. ([Ep 41 · 46:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2760s))

3. When does ICT allow trailing beyond the first stop on a short?
   - ✅ After a significant (intermediate-term) low is taken
   - After 2 ticks of profit
   - Never
   - *Why:* Don't roll the stop until a significant intermediate-term low is taken out. ([Ep 6 · 41:00](https://www.youtube.com/watch?v=Bkt8B3kLATQ&t=2460s))


### 🔺 Pyramiding: biggest first  `pyramiding`
Sources: [Ep 13 · 33:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1980s), [Ep 13 · 34:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=2040s), [Ep 16 · 49:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2940s), [Ep 22 · 36:00](https://www.youtube.com/watch?v=QKc_i90chVg&t=2160s), [Ep 26 · 4:00](https://www.youtube.com/watch?v=k26euOG6zAk&t=240s)

**Goals:** Add to winners safely

**Stable pyramid**

Put on your **largest** size at the first, best entry. Add **smaller** amounts on later valid setups in the same direction (e.g., 3 → 2 → 1). The early equity supports the later adds.

**Inverted pyramid**  _(worked example: `pyramidMC`)_

Adding bigger and bigger (1 → 2 → 4 → 8) balances the whole trade on its newest, worst-priced entries. ICT roasted accounts doing that.

**One trade**

Treat the scaled entries as **one trade** with one plan and one target.

**Rules:**
- Largest first, smaller adds
- Only add on new valid setups

**Common mistakes:**
- Adding larger size as price moves away

**Drills:** `pyramidMC`

1. Which scaling sequence is a stable pyramid?
   - ✅ 3, then 2, then 1
   - 1, then 2, then 3
   - 1, 2, 4, 8
   - *Why:* Biggest position first, then smaller; the reverse is an unstable inverted pyramid. ([Ep 13 · 33:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=1980s))


### ⌛ How long to hold  `holding`
Sources: [Ep 21 · 23:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1380s), [Ep 21 · 24:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1440s), [Ep 40 · 17:00](https://www.youtube.com/watch?v=koN1ge8bewI&t=1020s), [Ep 36 · 8:00](https://www.youtube.com/watch?v=pWnMpdN_g98&t=480s)

**Goals:** Avoid exposure you don't need

**In and out the same session**

In 2022 conditions ICT held index trades about **90 minutes to 2 hours** at most, with no overnight or weekend holds. If you'll be away from the screen, close the position.

**FX: London close**

In directional FX trades, have ~80% off between **10 and 11 AM NY**.

**Week satisfied? Stop**

Once the week's objective is met (often by Wednesday), sit on your hands.

**Rules:**
- Close before you leave the screen
- No overnight/weekend in volatile conditions

**Common mistakes:**
- Leaving a position unattended

1. You must leave the screen mid-trade. ICT's advice?
   - ✅ Close the position completely
   - Widen the stop and hope
   - Remove the stop
   - *Why:* If you're not going to be in front of the charts, simply close the entire position. ([Ep 21 · 22:00](https://www.youtube.com/watch?v=kmVXVJE08eQ&t=1320s))


## Topic 11 — Risk, psychology & practice
*Position sizing, drawdown, discipline and the journal*

### 🧮 Position sizing from the stop  `sizing`
Sources: [Ep 41 · 22:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1320s), [Ep 41 · 23:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1380s), [Ep 41 · 24:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1440s), [Ep 41 · 25:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1500s), [Ep 20 · 15:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=900s)

**Goals:** Size any trade from risk % and stop distance

**The formula**  _(worked example: `sizingCalc`)_

**Risk $ = equity × risk %**. **$ per point you can afford = risk $ ÷ stop (points)**. **Contracts = floor($ per point ÷ contract $ per point).**

Example: $10,000 × 1% = $100. Stop 9 points → $11.1/pt. ES is $50/pt — can't. MES is $5/pt → **2 micros** ($90 risk). Target 25.5 points × $10 = $255.

**Percent, not dollars**

Think in **percentage of equity**. ICT's guidance: **never more than 1%** while learning, preferably **0.5% or 0.25%**. His own 3.5–4.5% 'competition' risk is not for students.

**Commissions**

ICT ignores commissions when sizing and treats them like a tax you can't avoid. If you want to be strict, include them — the tools are free (search 'lot size calculator').

**Rules:**
- Contracts = floor((equity×risk%) ÷ stop ÷ $/pt)
- Learners: 0.25–1%

**Common mistakes:**
- Choosing size first and the stop second
- Trading a mini when only micros fit

**Drills:** `sizingCalc`

1. $10,000 account, 1% risk, 9-point stop on ES. How many contracts?
   - ✅ 2 MES micros (ES minis don't fit)
   - 1 ES mini
   - 5 ES minis
   - *Why:* $100 ÷ 9 = $11.1/pt; ES needs $50/pt; MES $5/pt → 2 micros. ([Ep 41 · 25:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1500s))

2. What risk per trade does ICT recommend while learning?
   - ✅ Under 1% — ideally 0.25–0.5%
   - 3.5%
   - 10%
   - *Why:* 1% max, preferably half or a quarter of one percent. ([Ep 20 · 15:00](https://www.youtube.com/watch?v=Q6GFu8-Z4rY&t=900s))

3. $25,000 account, 0.5% risk, 10-point stop on NQ ($20/pt) or MNQ ($2/pt)?
   - ✅ 6 MNQ micros
   - 1 NQ mini
   - 12 MNQ micros
   - *Why:* $125 ÷ 10 = $12.5/pt → NQ needs $20 (no); MNQ $2 → floor(6.25) = 6. ([Ep 41 · 23:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1380s))


### 📉 The drawdown protocol  `drawdown`
Sources: [Ep 41 · 32:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1920s), [Ep 41 · 33:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1980s), [Ep 41 · 34:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2040s), [Ep 41 · 36:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2160s), [Ep 41 · 43:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2580s)

**Goals:** Cut risk after losses and rebuild correctly

**Halve after a loss**  _(worked example: `drawdownSim`)_

Lose at 1% → next trade risks **0.5%**. Lose again → **0.25%** (the floor). You must recover **half of what you lost** before going back to full risk.

Three straight losses = only **−1.75%**. Compare doubling up: 1% + 2% + 3%… → a 10% hole and a psychological mess.

**Drawdown is a loan**

Professionals treat drawdown like a bank treats a loan: they expect it back with interest over time — they don't demand it back today. Your career isn't your last five trades.

**Losses are a tax on success**

Every trader pays it. You control how much by keeping stops hard and size honest.

**Rules:**
- After a loss: half risk
- Second loss: quarter risk
- Back to full after recovering 50% of the loss

**Common mistakes:**
- Revenge trading with bigger size

**Drills:** `drawdownSim`

1. You lose a trade risked at 1%. Next trade risk per the protocol?
   - ✅ 0.5%
   - 2%
   - 1%
   - *Why:* After a loss, reduce the next trade to half of one percent. ([Ep 41 · 32:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1920s))

2. You lost $100 (1%). When can you go back to full 1% risk?
   - ✅ After recovering $50 (half the loss)
   - Immediately
   - After a full month
   - *Why:* You must make back fifty percent of what you lost before returning to full risk. ([Ep 41 · 32:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1920s))

3. Three consecutive losses under the protocol (1%, 0.5%, 0.25%) total…
   - ✅ −1.75%
   - −3%
   - −6%
   - *Why:* 1 + 0.5 + 0.25 = 1.75%. ([Ep 41 · 34:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2040s))


### 📈 Realistic returns  `returns`
Sources: [Ep 41 · 28:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1680s), [Ep 41 · 29:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1740s), [Ep 41 · 30:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1800s), [Ep 13 · 2:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=120s), [Ep 41 · 35:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2100s)

**Goals:** Set sane expectations

**Compounding**

1% a day for 20 trading days compounds to about **22%** a month. Professional managers call 12–15% a **year** stellar and 20%+ a blockbuster.

**Averages, not daily quotas**

1% every day is unrealistic for a new trader. ICT thinks in averages: one 5% trade in a week is the same as 1% a day. For funded accounts: aim ~10–15% a month, then stop.

**Real goals**

Start with goals like covering a bill — a car note, half the rent. Outpacing inflation is a fine long-term aim.

**Rules:**
- Think in weekly/monthly averages
- Small, concrete goals first

**Common mistakes:**
- Chasing a daily percentage quota

**Drills:** `compoundCalc`

1. 1% per day for 20 trading days compounds to roughly…
   - ✅ 22%
   - 20%
   - 100%
   - *Why:* Compounding turns 20 × 1% into about 22% for the month. ([Ep 41 · 27:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1620s))

2. What annual return do professional fund managers typically call 'stellar'?
   - ✅ About 12–15%
   - 100%
   - 2%
   - *Why:* Many aim for 12–15% a year and call 20%+ a blockbuster. ([Ep 41 · 27:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=1620s))


### 🏁 Discipline after a win  `after-wins`
Sources: [Ep 5 · 45:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=2700s), [Ep 11 · 21:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=1260s), [Ep 11 · 23:00](https://www.youtube.com/watch?v=Sqw2bww93Zo&t=1380s), [Ep 39 · 69:00](https://www.youtube.com/watch?v=yFpHbBnsK_c&t=4140s), [Ep 13 · 7:00](https://www.youtube.com/watch?v=tpPtItWqmlg&t=420s)

**Goals:** Stop giving profits back

**Enough is enough**

After a good win, the urge to jump straight back in for another dopamine hit is strong. Don't. If you win in the morning, the afternoon is for **demo**. 'Pushing your edge' dulls it.

**Contentment is a skill**

Seeing a setup you *could* take and choosing not to — because your plan says you're done — builds confidence that the market will be there tomorrow. That's how you stop fearing missed moves.

**Rules:**
- Win in AM → PM on demo
- Hit the weekly goal → stop

**Common mistakes:**
- Revenge trading
- Overtrading after a big win

**Drills:** `disciplineMC`

1. You hit a strong winner in the morning. ICT's rule for the afternoon?
   - ✅ Paper/demo only — don't give it back
   - Trade bigger while you're hot
   - Trade every window
   - *Why:* If you get one in the morning, don't trade the afternoon live; go to demo. ([Ep 5 · 45:00](https://www.youtube.com/watch?v=N29ZJ-o31xs&t=2700s))


### 📓 Backtesting & the study journal  `journal`
Sources: [Ep 2 · 47:00](https://www.youtube.com/watch?v=tmeCWULSTHc&t=2820s), [Ep 3 · 37:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2220s), [Ep 4 · 4:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=240s), [Ep 16 · 40:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2400s), [Ep 27 · 16:00](https://www.youtube.com/watch?v=gLK4Qm6jte8&t=960s), [Ep 37 · 20:00](https://www.youtube.com/watch?v=HuZurY0ghDI&t=1200s), [Ep 28 · 0:00](https://www.youtube.com/watch?v=j0Z2EbuJXGU&t=0s), [Ep 3 · 38:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2280s)

**Goals:** Log setups the ICT way; Build pseudo-experience

**What to log**

For every example: the bias and draw, the time window, the liquidity run, the MSS, the FVG, entry/stop/target, **time from MSS to retrace**, **time from entry to target**, **max heat (drawdown)** and points offered. Screenshot it and keep it in a journal.

**Write it as if you saw it coming**

Annotate in the first person, positively: *'I expected the run above the equal highs at 8:30, then the displacement and the retrace into the gap…'*. This self-talk builds **pseudo-experience** your subconscious remembers when it happens live. Never write insults to yourself in the journal.

**Review weekly**

On the weekend, review the week: when the weekly high/low formed, which day was the biggest, what the daily did around your setups. Leave empty space on the chart for your own observations.

**How long**

Do this for at least a year alongside everything else. ICT: give it **6 months** and you'll see things you never saw; **a year** and you'll understand them.

**What to write on each chart**

Ep 3 homework: for every setup you study, write down

- **how long** it took from the market structure shift to the gap filling,
- how long from entry to target,
- how far it moved, and
- **how much drawdown** you would have sat through.

Those numbers turn a pretty chart into expectations you can trade with.

**Rules:**
- Log time-to-retrace, time-to-target and heat
- Positive, first-person annotations
- Weekly review

**Common mistakes:**
- Skipping the journal
- Negative self-talk in notes

**Drills:** `journalTemplate`

1. Which of these does ICT want logged for each backtested example?
   - ✅ Time to retrace, time to target and the heat taken
   - Only the P&L
   - Only the date
   - *Why:* In Ep 4 he asks how long it took to reach the FVG and the target, and how much heat you'd weather. ([Ep 4 · 5:00](https://www.youtube.com/watch?v=L-ReMHiavPM&t=300s))

2. How should you phrase backtest annotations?
   - ✅ Positively, as if you saw it coming
   - Critically, listing your mistakes
   - Not at all
   - *Why:* Self-talk builds pseudo-experience; never put negative comments in your annotations. ([Ep 16 · 41:00](https://www.youtube.com/watch?v=EpGQnhjXBq8&t=2460s))

3. Ep 3 asks you to note how much drawdown a setup would have put on your position. Why?
   - ✅ So you know what heat to expect before it reaches target
   - So you can avoid every setup with drawdown
   - Because drawdown decides the bias
   - *Why:* Recording duration, distance and drawdown builds realistic expectations for holding real trades. ([Ep 3 · 38:00](https://www.youtube.com/watch?v=nQfHZ2DEJ8c&t=2280s))


### 🧠 Professional mindset  `mindset`
Sources: [Ep 10 · 65:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=3900s), [Ep 19 · 115:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=6900s), [Ep 24 · 33:00](https://www.youtube.com/watch?v=nv0ey5UyOmY&t=1980s), [Ep 41 · 41:00](https://www.youtube.com/watch?v=2XhDi5GoNUI&t=2460s), [Ep 19 · 122:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=7320s)

**Goals:** Adopt the habits that keep accounts alive

**Traders manage losers**

Every trade starts in the red (commission, spread). A trader is a professional manager of losing trades. Write it down: *'As long as I do this, I'm going to endure losses.'*

**Make it boring**

Treat it like a job. Use **realistic leverage** even on demo — oversized paper trades for 'clout' condition you badly.

**Treat it as a business**

Every session is a learning experience. Have a hobby outside trading. If you're burning out, step away for a week — the lessons will be here.

**Rules:**
- Expect and budget for losses
- Realistic leverage, even on demo

**Common mistakes:**
- Chasing big paper numbers
- Quitting after a short losing streak

1. Why should you use realistic leverage even in a demo account?
   - ✅ Oversized paper trades condition you to ignore real risk
   - Demo accounts require it
   - It makes the account grow faster
   - *Why:* Over-leveraged demo trading for clout builds toxic habits; use the lowest realistic size. ([Ep 19 · 121:00](https://www.youtube.com/watch?v=IEa1N0rTtbc&t=7260s))

2. ICT describes a trader as…
   - ✅ A professional manager of losing trades
   - Someone who never loses
   - A gambler with a system
   - *Why:* Every trade opens as a loser; traders manage losses and turn them into winners where possible. ([Ep 10 · 63:00](https://www.youtube.com/watch?v=S9ORTYmXwdE&t=3780s))
