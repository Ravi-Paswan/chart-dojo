# Chart Dojo Pro — course content (readable export)

Generated from `content/course/*.json` (the main course, one lesson per episode) and `content/units/*.json` (the Topics library) by `scripts/build.py`. Edit the JSON, not this file. Correct answers are listed first; the app shuffles them.

# Part 1 — The course, episode by episode

## Unit 01 — Episodes 1–5: Foundations
*What the model is, the elements of a setup, the shift and displacement*

### 🧭 What the mentorship is (and isn't)  `ep01`
Sources: [Ep 1 · 1:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=60s), [Ep 1 · 3:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=180s), [Ep 1 · 7:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=420s), [Ep 1 · 27:00](https://www.youtube.com/watch?v=kt6V4ai60fI&t=1620s)

**Goals:** Know the scope of the 2022 model; Set a realistic first-year goal

**One stripped-down model**

The 2022 mentorship is deliberately narrow. ICT leaves most of his larger body of concepts (the "candy store") on the shelf and teaches **one** framework you can repeat:

- **Where** price is likely to go: the pools of **liquidity** above old highs and below old lows.
- **When** to look: a few New York time windows, not the whole day.
- **How** to get in: **one** entry pattern, a **fair value gap** that forms after a **market structure shift**.

It's taught on **index futures**: ES (the S&P 500 e-mini) and NQ (the Nasdaq e-mini). Later episodes show the same logic on **forex**. If something on your chart doesn't help answer where, when or how, it's probably noise for now.

**Yearner, learner, earner**

ICT describes three stages:

- The **yearner** wants the results without the work. Wanting isn't a skill.
- The **learner** does the work: studies the episodes, backtests the setup on old charts and keeps a journal of what they see.
- The **earner** trades on their own analysis, without signals or a teacher's calls.

Most of this course lives in the learner stage, and that's where you stay until your journal shows the setup working for you.

Don't become **codependent** on the instructor: the point of the mentorship is that you can read the chart yourself. Take **ownership** of your outcomes. The wins and the losses are both yours.

**One good setup a week**

You don't need a trade every day. ICT's benchmark for a learner is **about one good setup a week**: one clean example of the model, in the right time window, in the direction of your bias.

Why so few?

- Most days don't offer the full pattern: a run on liquidity, then a shift, then a gap. Forcing it means trading the parts you like and skipping the rest.
- **Consistency beats perfection.** A setup you can find again next week is worth more than one spectacular trade you can't repeat.
- Fewer trades leaves more time to study each one properly in your journal.

Find one a week and handle it well, and you're making progress.

**Demo first**

Start on **paper or demo**. Prove the model to yourself before any real money is at risk.

Practical setup from the episode:

- **Charts:** TradingView is enough.
- **Small accounts:** use **micro** contracts, one tenth the size of the e-minis, so a mistake costs little.
- **In the US:** trade futures, not CFDs.
- **Keep the chart clean:** mark where **buy-side liquidity** (above old highs) and **sell-side liquidity** (below old lows) sit, and little else.

Then do the homework the episodes set: backtest the setup on past days, and journal every example you find. That habit matters more than any single trade.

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

**Contract basics**

Numbers you'll hear all through the mentorship:

- A **handle** is one full index point, made of **4 ticks**.
- **ES** (S&P 500 e-mini): **$12.50 a tick**, **$50 a handle** per contract.
- **NQ** (Nasdaq e-mini): **$5 a tick**, **$20 a handle**.
- **YM** is the Dow e-mini.
- **Micro** contracts are **one tenth** the size: the sensible place to start with a small account.

So a 10-handle move on one ES contract is $500; on one micro ES it's $50. Knowing this lets you turn a setup's stop and target into money before you take it, which is the first step of managing risk.

**Start with the week**

Before the new week opens, usually over the weekend, ask one question: is next week's candle more likely to **expand higher or lower**? You're not predicting where it closes, only which side of the range is likely to grow.

What feeds the answer:

- **Seasonal tendencies** for the time of year.
- **Interest rates** and what the Fed is doing.
- **Earnings season**, when quarterly reports move the indices.
- The **price action on the weekly and daily charts**: what is price most likely to draw toward?

That sets your initial bias for the week. You don't need the whole week to cooperate: **one day and one setup** in that direction is enough.

**The daily chart does the heavy lifting**

Most of your analysis belongs on the **daily** chart. With a weekly assumption in hand, the daily answers the next question: **which liquidity pools can price reach** if the week expands the way you expect?

- The **draw on liquidity** is found on the daily chart most of the time.
- Short-term lows on the daily have **sell stops** beneath them; short-term highs have **buy stops** above.
- Every **24 hours** a new daily candle gives you **feedback** on the weekly idea. Is it expanding the way you expected, or fighting you?

Use that feedback to support, or question, your weekly assumption. The intraday charts (anything below the daily) are for timing the entry, not for deciding direction.

**Where the stops sit**  _(worked example: `liqZones`)_

ICT's picture: price is drawn like a **paper clip to a magnet**, and the magnet is one of two things:

1. **Liquidity**: resting stop orders. **Buy stops** sit above old highs; **sell stops** sit below old lows.
2. An **imbalance**: a price range delivered on one side only, which price tends to come back to.

**Relative equal highs** look like resistance to retail traders, a ceiling to sell against. To this model they're a **pool of buy stops**, including the protective stops of everyone short beneath them, and a likely target. **Relative equal lows** are the mirror: "support" with sell stops resting under it.

**Expect the stop hunt**

On the hourly chart, frame the week from **Monday midnight New York**. As price consolidates it leaves short-term highs and lows, each with stops around it.

The rule: **before any significant move lower, anticipate a run on buy stops**, a short-term high taken out first. Before a strong rally, expect a short-term low taken and its **sell stops** run.

In the episode's example, price first dips under a low, tempting traders short (a "sucker play" that engineers liquidity). Then it runs the buy stops above the high. Those buy stops become **market buy orders**: the counterparty smart money needs to **sell short at a high price**.

While you're learning, draw these levels as short line segments so you keep your bearings. With experience you can read a naked chart.

**The imbalance**  _(worked example: `fvgTap`)_

Here's the imbalance up close. One candle moves so fast that, in a rally, the **previous candle's high** and the **next candle's low** don't overlap. Inside that space price was only offered on **one side**, so it was delivered **inefficiently**, and the algorithm tends to come back to it.

ICT calls this a **fair value gap** (he introduced the term in 2016). To mark one:

- In a move **down**: from **candle 1's low** to **candle 3's high**.
- In a move **up**: from **candle 1's high** to **candle 3's low**.

The gap is the space between those two lines, inside candle 2's range. In this model you sell into a gap left by a move down, and buy into one left by a move up.

**Drop to 1, 2 or 3 minutes**

After the run on buy stops, let price form a **short-term low** on the lower timeframe. When that low **breaks**, structure has shifted lower; now look for the gap. The **1, 2 and 3 minute** charts show index imbalances best (ICT notes the fast algorithms work at 3 minutes and below).

Two ways in:

- A **limit order to sell** as price trades back up into the gap.
- A **sell stop** entry, if you'd rather price start moving down before you're filled.

The **stop loss** goes above the high of that candle or above the swing high, depending on how much risk you're taking. Learn to **sell while price is rising** into the gap; don't wait for "confirmation". Once the next low is taken out, you're chasing.

**Premium and discount**  _(worked example: `pdMC`)_

Now **split the range**. Put a fib from the day's low to its high; the **50%** level is equilibrium.

- Above 50% is a **premium**: price is expensive.
- Below 50% is a **discount**: price is cheap.

ICT calls this the dealing range, or "liquidity matrix". When you're short from a premium, think: the algorithm wants to reprice down to a **discount**. A rush of buyers doesn't change that once it's in a sell program; those buyers get crushed and squeezed.

The mirror holds for longs: buy in a discount, expecting a move into a premium. Selling in a discount, or buying in a premium, means taking the worse price.

**Targets: the low-hanging fruit**

Where do you take profit on the short? Below the 50% level, look for:

- **Sell stops** resting under old lows in the discount, and
- a **buy-side imbalance** (BISI): a gap left by a fast rally that price still has to deliver efficiently.

In the episode's example, price trades down into that gap and closes it ("efficiently delivered"), and the exit is at the **top** of the imbalance, the first edge price reaches. Aim for the **closest, easiest** target, not the lowest low of the move.

The best window for all this on index futures is **8:30 to 11:00 AM** New York. The example move offered over 100 handles.

**The whole sequence**

Put together, the setup reads like this (bearish version):

1. Know which way you expect the **weekly** range to expand.
2. Wait for a **run on liquidity** the *other* way: in a bearish week, a run up through an old high.
3. On a lower timeframe a **short-term low breaks**. (A swing low is a candle with higher lows on both sides.)
4. A **fair value gap** forms in that break: that's your trigger.
5. **Split the range** at 50% and sell in the premium as price trades back into the gap.
6. Target the **nearest** old low or imbalance. Take the low-hanging fruit.

For a bullish week, flip every step: a run below an old low, a short-term high breaks, a gap forms, and you buy in a discount.

**Homework**

ICT's homework for this episode:

- Go through **e-mini charts** (ES or NQ) day by day.
- Find **structure breaks that came after a run on liquidity** against the weekly expectation, followed by a **fair value gap**.
- Mark the **50%** of the range, and the **nearest opposing liquidity** as the target.
- **Log** each example with the handles it offered in hindsight.

This is backtesting: training your eye on finished charts before you try it live. Throughout the course, "intraday" means any chart below the daily.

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

Start on the **15-minute** chart. Mark the old lows (sell stops beneath) and the relative equal highs (buy stops above). Those pools are where a shift is most likely to start.

A break of a short-term high only means something if price **first ran liquidity** the other way. Bullish case: price trades down into **sell stops** (below an old low, a double bottom, or anything retail calls support), *then* trades through the **short-term high** that formed just before that low. That's a **market structure shift (MSS)**.

The word matters: a structure **break** carries multi-day context; a **shift** is intraday and tells you there's likely an intraday draw in the new direction. A swing high here is the simple three-candle pattern: a middle candle with lower highs on each side.

**Anticipate it, don't force it**

When price runs relative equal highs, or dives into sell-side liquidity, you **anticipate** a shift. You don't need to know yet whether it's a buy or a sell, and you don't get ahead of it.

What to watch, in order:

1. The **shift candle** trades through the short-term swing. It **doesn't have to close** beyond it.
2. When it closes, watch the **next candle**: does the displacement leave a **fair value gap**? The gap is your earliest entry.
3. Enter when a later candle **dips back into the gap**.
4. Target the **buy stops** above, the old highs price can now be drawn to.

Until step 2 happens you only have a *condition* in the market, not a trade.

**Targets on the short side**

The bearish version is the exact mirror: buy stops above an old high get taken, a **short-term swing low breaks** (a shift lower), and you sell into the gap that forms.

Where to take profit:

- **Sell stops** under the old lows below.
- **Imbalances** price left on the way up.
- The **50%** of the range, the point where price moves from premium into discount.

Take **partials at the lows** as they're reached. The first objective is the low-hanging fruit, often the first gap or low price meets, not the bottom of the chart.

**What happens in the gap**

On the 1-minute chart, here's what's really happening as price trades back into the gap: high-frequency algorithms are hammering orders in, but that **volume isn't what moves price**. The algorithm that **offers** price is what starts to "spool" higher.

So a rally is the algorithm constantly **offering a higher price**, not a crowd of buyers pushing it up. Two practical consequences:

- Your **limit order may not fill** if price only touches your level.
- A **market order gets slippage**, plus or minus.

Plan your entry level with this in mind, and accept that some good setups will leave without you.

**Order block: a change in delivery**  _(worked example: `obTap`)_

ICT's definition: an **order block** is a **change in the state of delivery**.

Bullish example: a **series of consecutive down-close candles** sitting in the sell-stop pool counts as **one** order block. Mark the **opening price** of that series and extend it forward in time. When price trades back above that opening, delivery has flipped from offering sell-side to offering buy-side. The bearish version is the mirror: a series of up-close candles, and price trading below its opening.

Not every down-close candle is an order block. The high-probability ones have:

- **liquidity taken** first,
- a **market structure shift**, and
- a **fair value gap**.

One entry from the episode: a limit order at the order block's opening price inside the gap, allowing for the spread.

**Key times**

Mark these windows in **New York local time**:

- **London**: 2:00 to 5:00 AM.
- **New York**: 7:00 to 10:00 AM.
- **Asia**: 7:00 to 9:00 PM.

Mark the high and low of each session, plus any intraday high or low formed **before the 9:30 equities open**. Those are the stop pools the day will work with.

For trading index futures, the window is **8:30 to 11:00 AM**, stretching to noon at most. Avoid **12:00 to 1:00 PM** (lunch). The afternoon session runs **1:30 to 4:00 PM**, and its setup often comes between **2:00 and 3:00 PM**.

**Internal range liquidity**

**Internal range liquidity** is the liquidity *inside* the price leg you're retracing into: the short-term highs and lows (with their stops) and the imbalances sitting between the leg's start and its end.

These are the pools a retracement runs into, and a run into one of them is what makes the next shift significant.

Two more marks for the same chart:

- **Equilibrium**, the 50% of the leg. You want to sell above it (premium) and buy below it (discount).
- **Relative equal lows** below price. Retail sees "support"; this model sees **engineered sell-side liquidity** waiting to be run.

**Two gaps**  _(worked example: `twoFvgMC`)_

Sometimes the displacement leaves **two** fair value gaps, one above the other. ICT's handling, in a bullish example:

1. Let price trade down into the **lower** gap first, and don't take it there. You're **sacrificing the better entry** on purpose.
2. When price comes back to the **higher** gap, enter there.
3. From then on, don't expect the lower gap to be traded again.

The trade-off is a worse price in return for seeing the lower gap tested first. Expect to see this pattern often once you start looking: a displacement frequently leaves more than one gap.

**Annotate every study chart**

ICT's homework: go through e-mini intraday charts from **8:30 AM to noon**. Find the **stop hunts** that led to a **shift** on the 3, 2 or 1-minute chart, and annotate the 15-minute **buy-side and sell-side** pools they ran.

Then, in the empty space on each chart, write:

- how long from the **shift** to the **gap fill**,
- how long from **entry to target**,
- how much **drawdown** (heat) you'd have taken,
- how many handles it offered.

Keep it all in a **study journal**. That's what backtesting means here: dress the chart, then study it. Those numbers build realistic expectations for your live trades.

**Risk and the heat**

In the live example ICT targets the **low end of the opposing imbalance** (the low-hanging fruit), and the trade makes about $1,190.

He mentions being comfortable risking around **3.5%** per trade, up to **4.5%** when he's "trading competitively". He's clear that this is **not a recommendation**; it's an experienced trader's number. While you're learning, use far smaller risk, or demo.

On psychology: most trades take some **heat** (drawdown) before they work. Study your examples until the expected heat feels normal, and while you're in a trade **watch the chart, not the P&L**.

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

The first example is **ES on Wednesday, 26 January 2022**, on a **2-minute** chart.

1. Put a fib on the range from its low to its high. The **50%** level is **equilibrium**.
2. Price runs the highs, taking buy stops and pushing into a **premium**.
3. The **first** break lower leaves **no fair value gap**. Under the rules that's not a trade, however tempting it looks.
4. A **later** break lower **does** leave a gap. Now there's a setup: short as price trades back into the gap.
5. Target the **old low** or **imbalance** below equilibrium, in the discount.

The lesson is in step 3: the move you skip matters as much as the one you take.

**8:30 starts the hunt**

On index futures the search starts at **8:30 AM** New York. Before that you're preparing, not trading:

- Mark the most obvious highs and lows: the stop pools the morning can run.
- Frame the range with your fib so you know where premium and discount are.
- Note where the nearest gaps sit.

From 8:30, watch for the sequence in order: a run on one of those pools, a shift, a gap. If the morning passes and the sequence never completes, there's no trade that day. That's a normal outcome, not a failure.

**Rules are specific**  _(worked example: `validSetupMC`)_

The second example is **NQ on Thursday, 27 January 2022**. Start on the **5-minute** chart and work down to the lower timeframes.

Price runs **relative equal highs**, taking the buy stops above them, and then breaks lower, but **without a fair value gap**. It looks like the setup. It still **doesn't meet the criteria**, so you wait.

ICT is deliberate about this: the rules are specific so you can't talk yourself into a trade. **No FVG, no trade.** Once you start taking near-misses, you're no longer testing the model; you're testing your hopes.

**Log it**

For every example you study, write down:

- the **entry** and **exit**,
- the **time from the shift to the retrace** into the gap,
- the **time from entry to target**,
- the **heat** (drawdown) the trade took before it worked.

After a few dozen examples you'll know what's normal for this setup: how long you usually wait for the retrace, how far it goes against you, how long it runs. That's what lets you sit through a live trade calmly, and spot when something is unusual.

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

**Contract months**

Index futures expire four times a year. The month codes:

- **H** = March, **M** = June, **U** = September, **Z** = December.

So **ESH2022** is the March 2022 ES contract. Contracts expire on the **third Friday** of their delivery month.

Trade the **front month** (the "nearby" contract) until the market moves on to the next one. **Roll** to the next contract about a **week before expiry**, once its **open interest** is larger than the current month's. ICT checks this on barchart.com.

**Don't trade lunch**

Frame every day in **New York local time**, always. Draw vertical lines at **8:30 AM**, **12:00 noon** and **1:00 PM**:

- **Morning session: 8:30 AM to noon.** Ideally you're positioned before **11:00**.
- **New York lunch: 12:00 to 1:00 PM.** No new trades, **not even on demo**.
- **Afternoon session: 1:00 to 4:00 PM.**

The **15-minute** chart is the "bellwether" for the day: it holds the key highs, lows and gaps. ICT de-emphasises order blocks in this mentorship; the **fair value gap** is the main tool.

**The morning swing**  _(worked example: `threeDrivesTap`)_

Before **8:30 AM**, on the 15-minute chart, find the **most obvious swing high** (buy-side liquidity above it) and **swing low** (sell-side liquidity below it). A swing high is a three-candle pattern: the middle candle's high has lower highs on both sides. **Candle colour doesn't matter.**

Then drop to the **5-minute** chart for the entry. As price approaches the old high, watch for **three drives**: three successively higher swing highs pushing into it (a pattern from Raschke and Connors' *Street Smarts*). The third push **doesn't have to take the old high**: buy stops are being hit in stages, so liquidity is already being taken.

If price rises steadily without those pushes, expect the high itself to be run.

**Displacement**  _(worked example: `dispZones`)_

After the high is taken you need **displacement**. ICT's picture: an **elephant falling into a kiddie pool**. A huge, obvious splash.

What counts:

- A **big, energetic** candle (or a few) moving away from the level, clearly bigger than what came before.
- It usually **leaves a fair value gap** behind it.

What doesn't:

- **Anemic, lethargic** breaks: slow candles overlapping each other.
- A break that leaves no gap.

In the episode, weak breaks are skipped; then a strong smash lower creates a gap, the short is taken on the retrace, and the target is the **sell-side liquidity below the pre-8:30 low**. Patterns still fail sometimes, so there's **always a stop loss** and money management.

**The afternoon: 1:30 PM**

The afternoon runs on the same logic as the morning. At **1:30 PM** (ICT says an algorithm "macro" runs then), mark the **first swing high and low of any importance**, and look for a stop hunt.

Bullish example: price consolidates through lunch. After 1:30 the **swing low gets violated** and its sell stops are taken. That stop hunt is all it takes to start a **buy program**: the algorithm "spools", offering higher and higher prices. **Volume doesn't matter** here.

**Relative equal lows** are retail support, which means sell stops sit under them: you want to be **buying those stops**, not selling with them. Take the long and you can hold it for the close. On the 1-minute chart, the drop into those stops feels like the floor fell out just before the rally.

**No sweep? Look for displacement**

Sometimes the afternoon never trades below the swing low, so there's no stop hunt to buy. Then look for the other pattern: a **sudden displacement higher**, an obvious, energetic move up. Mark the **fair value gap** it leaves and buy if price trades back down into it.

In the NQ example, the 1:30 swing low is swept and a gap sits right where the sweep happened, so both patterns line up.

Expect clean, straight-edged levels to get **disrupted** in the afternoon. That disruption is the stop hunt doing its job, not the level failing.

**The two patterns**

ICT sums up the episode: these are the **only two patterns you need**.

1. **A swing point is violated** (a stop hunt), then price reverses. Buy after the run below an old low, or sell after the run above an old high.
2. **No clean swing to run?** Wait for a **sudden displacement**, then trade the retrace into its **fair value gap**.

Both show up in the morning and in the afternoon, in either direction. Everything else in this lesson (the time windows, the 15-minute levels, the lunch rule) is there to tell you **when** and **where** to look for one of these two.

**Daily bias and the afternoon**

**Daily bias** means expecting the daily candle to **expand higher or lower**, not predicting its close. If you expect expansion higher, look for an afternoon long using the same logic as the morning. On a bullish day the buy-side pools above relative equal highs are the target, and the trend often runs into the close. Watch for **market-on-close** accelerations around **3:40** and **3:50 PM**.

Three day profiles to recognise:

- **Bullish morning, bullish afternoon**: a continuation that can repeat the morning's range (a measured move).
- **Bullish morning, afternoon reversal.**
- **Morning consolidation, afternoon trend.**

Homework: annotate the AM and PM sessions on many days and compare each with its daily chart.

**One real move is enough**

Look for the **real** move in the morning and the **real** move in the afternoon. If you caught the morning one, **don't trade the afternoon live**: practise it on demo instead. Don't give money back.

Conditions to be careful with:

- **Index futures** are cleaner to read than forex for this model.
- Stand aside after **unscheduled news** volatility.
- **July and August** can be hit-or-miss.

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

Forget patterns, indicators and momentum for their own sake. ICT's starting point: **enter longs where retail is selling, and shorts where retail is buying**. Price seeks the opposing liquidity.

Smart money (a small circle) looks at **liquidity** and the **narrative**:

- Is the market bullish or bearish right now?
- Will today's range go higher, and how? Is it likely to go **lower first**, suckering traders short and running sell stops, so longs can be bought before a rally into the afternoon or the close?

That's the **market efficiency paradigm**: smart money uses the large, constantly replenished pool of uninformed speculative money as its counterparty. And **time** of day matters more than any secret indicator; it drives the volatility and the short-term reversals.

**The retail stop problem**

Here's the conundrum retail traders face with stops:

- Put the stop **too shallow** and normal movement hits it.
- Put it **too far** away and price spikes out to it anyway.

Either way, those resting stops are liquidity, and smart money **cannibalises** them. That's why this course keeps asking where the stops are: above the obvious highs, below the obvious lows, over relative equal highs and under relative equal lows.

For your own trades the lesson isn't "don't use stops"; that would be far worse. It's to place the stop where the logic of the setup protects it, beyond the swing that started the move, and to size the position so that distance is affordable.

**Why gaps get revisited**

Inside a gap, price was offered on **one side only**. In a bearish gap only sell-side was delivered; buyers were never offered those prices.

ICT's picture is a **paint roller**: roll fast in one direction and you leave **porous patches** on the wall, so you roll back over them to even out the coat. Price does the same with fast, one-sided candles: it comes back to rebalance them.

When does a bearish gap matter most? **After a run into buy-side liquidity**, above an old high or a double top. Otherwise the candles before it are irrelevant. A gap that forms right after the stops were taken is the market showing its hand.

**The bearish gap, drawn right**  _(worked example: `fvgTap`)_

Three candles make the bearish gap:

1. **Candle 1** sets a low.
2. **Candle 2** trades down, extending well below candle 1's low.
3. **Candle 3** also trades lower, and its **high doesn't reach back up to candle 1's low**.

So the gap's **top is candle 1's low** and its **bottom is candle 3's high**. The easiest entry is a **limit order just above candle 3's high** (ICT uses one tick above). The stop goes above **candle 2's high**, or above **candle 1's high** (the swing high) if you're still learning and want more room.

Bullish is the mirror: after a run below old lows into sell stops, the gap's **bottom is candle 1's high** and its **top is candle 3's low**.

**A real bearish shift**

Price runs above an old high, then **displaces** lower: a quick, energetic move that preferably **closes** below the short-term low. A wick poking through isn't convincing; you want a big, beefy bearish candle closing beneath it. This applies on every timeframe.

Now mark the leg: from the **displacement high** (the high that ran the liquidity) down to the **displacement low**. The entry gap lives **inside that leg**.

- Gap in the leg: you have a setup.
- **No gap in the leg: no trade.** Wait, or check another market.

ICT's point is that this forms somewhere every trading day; you don't need to force one that isn't there.

**At 8:30: mark the level**

At **8:30 AM** draw a vertical line on the **15-minute** chart (the bellwether), look left and mark the **first swing high** you see. That's your buy-side liquidity. It's that simple.

When price trades up into that level, drop down: **15 → 5 → 4 → 3 → 2 → 1 minute**. The same gap tends to show on each, and the **1-minute** gives tighter entries and room for several fills.

Two timing notes:

- The **9:30** equities open often brings a first run **opposite** to the real move, creating lows (and sell stops) that induce longs.
- Practise this with **TradingView's replay**, so you see the bars arrive one at a time.

**A live NQ example**

**NQ, 3 February 2022**, a jobs-report (NFP) day:

1. An initial poke above the high, with **no gap and no swing low taken**: nothing to do.
2. Then a higher high runs the 15-minute level.
3. Price **breaks below the swing low** and leaves a gap.
4. Short with a **limit 1 tick above candle 3's high**; stop above candle 2, or candle 1 (the swing high).

The first target is a gap **below 50%** of the range, in the discount: take a partial there. **Equal lows** below, full of sell stops, are the ideal final target. The move offered about 60 handles in around 11 minutes. ICT's actual short of 2 contracts from 14,792.5 took a partial at 14,675 and the rest at 14,647.

**Partials and the final target**  _(worked example: `irlErlTap`)_

With two contracts: take one off at the **50%** level and hold the other for the **sell-side** target.

Two kinds of target:

- **Internal range liquidity**: a gap or short-term low *inside* the range you're trading. That's where partials go.
- **External range liquidity**: the stops beyond the range, below the lows. That's where you close the trade.

Don't trail the stop straight after the first partial. Wait until a significant **intermediate-term** low is taken out; then you can roll the stop down behind it.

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

Daily NQ: price runs the buy-side above relative equal highs, breaks a swing low and leaves a gap. Then it trades back up into that **daily gap**.

From there, until price reaches the **sell-side liquidity** below, you expect lower prices: **bias bearish**. Not every day will close down, but you hunt intraday price action with that in mind and expect each day to work lower until the draw is reached. In a bearish delivery like this, count the up-close days: there are few of them.

Going long anyway, **counter-trend**? It can be done, but **dial the leverage back**. And accept imperfection: being right about direction isn't the same as being profitable.

**Narrative first**

The quick way to a daily bias: **where is price likely to draw next?** An old high or an old low. Pick it, and **hold that bias until it's reached**.

ICT stresses the **narrative**: *why* should the market do this? Many smart-money learners can name the patterns but can't say why price should go anywhere. Without the why, every gap looks like a trade.

Two more things to accept:

- There's a **gray area**. Some days don't fit cleanly.
- A **small string of losses** doesn't invalidate a sound model. Daily bias won't always work; when it doesn't, adjust intraday.

**Risk while learning**

ICT mentions risking about **3.5%** per trade, **4.5%** at most. That's an experienced trader's number, and he's clear it isn't for students.

While you're learning:

- Risk **under 1%** per trade, more like **0.5% or 0.25%**.
- Or stay on **demo** until the journal says otherwise.
- Aim to be **indifferent to the result** of any single trade.

Small risk is what makes that indifference possible. When one trade can really hurt you, you end up managing your feelings instead of the setup.

**When bias gets hard**  _(worked example: `standAsideMC`)_

Once the sell-side is taken and price starts hanging around **equilibrium**, bias becomes very hard to read. The daily chart has done what it promised, and the next draw isn't obvious yet.

So you change how you trade:

- Rely on the **intraday** charts and simply trade the **liquidity pools**: runs on old highs, runs on old lows.
- Be **nimble**. ICT calls it a "surgical strike": take the handles and leave.
- Take your exits at **precise** spots and **don't overstay your welcome**.

When the daily picture clears up again, go back to trading with the bias.

**Use the sister index**

**ES, NQ and the Dow (YM)** move in **tandem**, so one can time another.

ICT's example: on the **15-minute**, mark the 8:30 crosshair and the **first low to the left** (use the extreme of the wick); relative equal highs above are the target. On the 2-minute, NQ shows **no gap**, so by itself there's nothing to take. But **ES** shows the bullish shift and a gap, so he uses ES's timing (the 10:36 candle) to go long NQ.

The NQ long from 14,505.5, near an order block, exits at 14,622.75: about 117 handles. The first target sat around the midpoint of the range, with an imbalance.

**A crack in correlation**  _(worked example: `smtMC`)_

At an old low, NQ and ES both make **new lows**, but the **Dow refuses** to go lower. That's a **crack in correlation**, which ICT calls SMT divergence: a fingerprint of the algorithm hinting at **accumulation of longs**.

It only matters in context:

- It confirms a long **only if you were already looking to buy**. Narrative first, then the divergence.
- **By itself it means nothing.** ICT says he blew accounts in the 1990s trading divergence alone.

The mirror tips a short: price runs above old highs, NQ and ES make **higher highs**, and the Dow doesn't.

**Turtle soup and macros**

How do you know a break below an old low is fake and price will go higher? Or that a break above an old high will reverse? Not from the break alone: from the **narrative**, plus confirmations like the divergence above.

**Turtle soup** is ICT's name for that fake break: below an old low (to buy) or above an old high (to sell). It's his own usage, not the exact pattern from Raschke and Connors.

A **macro** is something inside the algorithm that **enables or prevents the delivery of price** at a given time. Algorithms run on **time first, then price**. At 8:30, go to the first low to the left.

**Trade for money, not applause**

Part of the episode is about the person, not the chart:

- ICT's account was up about 51% in two weeks trading one contract. That's an experienced trader's result, not a promise.
- **Trade for money, not to impress anyone.** A good first goal is modest and concrete: cover one bill, a car payment or half the rent.
- **Test contracts** ("leaders", an idea from floor traders such as George Angell): when there's no read, put on one contract to get the feel of the market. The cost is the price of the information. It's advanced, and not for beginners.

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

The model isn't only for indices. ICT walks through **EUR/JPY** on the daily chart:

1. **Relative equal lows** get swept: the sell stops under them are taken.
2. Price makes **two structure shifts** to the upside.
3. It retraces into the **fair value gap** left by the move.
4. Then it draws toward the **old high**, the buy-side liquidity.

His saying: it's like **horseshoes**. You aim at the draw on liquidity, but the trade doesn't have to hit it; **enough range from the open** is enough to pay.

**Forex kill zones**  _(worked example: `killzoneMC`)_

For currencies, use two windows in **New York time**:

- **London: 2:00 to 5:00 AM.**
- **New York: 7:00 to 10:00 AM.**

Mark **midnight New York** on the chart too. The Asia session and the London close can work, but these two are preferred.

Work **top-down inside the leg** (from its low to its high): 15 → 5 → 3 → 1 minute. A valid sequence takes a **swing low**, then takes a **swing high**, leaving a gap in the leg. Allow price to stab into a lower gap before it goes.

**How far can it go?**  _(worked example: `projectionMC`)_

In an **expansion** there's no range to trade inside and no old high nearby to aim for. So how far will it run?

Anchor a fib on the **previous swing**: from the low to the high of the move that leaves the consolidation and starts the trend. The target is the **−1 standard deviation** projection. In the episode it's hit to the pip.

ICT refers back to his OTE primer for the fib settings. The point for now: when there's nothing obvious to the left to aim at, a projection from the last swing gives you a target.

**Check the components**

EUR/JPY is a **cross**: the euro against the yen. Before trading it, look at the two currencies separately, for example **euro futures (6E)** against the yen.

- Euro strong, yen weak: a bullish case for EUR/JPY.
- Euro weak, yen strong: a bearish case.

One strong and one weak gives you the bias for the cross, the same way the daily chart gives you the bias for an index. Then the intraday work is the same as ever: the kill zone, a run on liquidity, a shift and a gap.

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

On the daily NQ chart, the sell-side has been taken and price has retraced. Now it trades into a **discount** but **doesn't take the recent swing low**, and Monday's candle closes **indecisive** (a doji). Above sits a daily **fair value gap**.

Put together: even with a low still to target below, the market **may need a retracement** up first, and the daily gap above is the likely draw.

This is how you read the daily before the intraday: where are the open targets, which one is closer, and is the last candle confirming the direction or hesitating?

**Power of 3**  _(worked example: `amdMC`)_

**Accumulation, manipulation, distribution.** On a **bullish** day:

1. The day **opens near its low**.
2. Price **drops** first, the manipulation, making the low of the day. ICT calls this fake move the **Judas swing**.
3. It **rallies**, makes the high, and **closes near the high**.

On a **bearish** day it's the mirror: open near the high, a **fake rally**, the sell-off, a close near the low.

You don't need to predict the close. What you do is **anticipate the fake move**: London and New York both tend to start with a fake run against the day's real direction. That fake run is where your entry is.

**Buy near the open**

Bullish day: after the open, where you expect it to trade higher, it will most likely make a **small move lower** first. That's the move you hunt.

Where to buy, **below the opening price**:

- inside an **imbalance**,
- after a **short-term low** is taken,
- at an **order block**,
- at the **optimal trade entry** (OTE) level.

If you miss the drop, try to get long **as close to the opening price** as you can. For index futures you can use the **8:30 AM** open: mark it with a horizontal line.

**Finding the order block**  _(worked example: `obTap`)_

How to find an order block: the **consecutive down-close candles** right **before a price surge** (displacement) that leaves an **imbalance**.

What makes it high probability is your **narrative**: if your bias is bullish and you see displacement, mark the down-close candles before it and **anticipate a return** to them.

In the 1-minute example, price runs into a higher retracement. You don't yet know whether that high will become the boundary of a daily gap, and you don't need to: it's a likely scenario to go long. The afternoon trade comes at **2:00 PM**, inside an order block and a gap. ICT treats about **4:30 PM** as the end of the index day's range.

**After a big overnight run**  _(worked example: `standAsideMC`)_

If London (**2:00 to 5:00 AM**) already moved a long way, **don't chase** it, and **skip the New York morning**. After a big run, expect consolidation; trading that chop is a blowtorch on your account.

Instead:

- Wait for the **other side of lunch** (after 1:00 PM).
- Expect the **NY lunch lows** or the **morning session lows** to be taken.
- Then look to go long.

Why there? Anyone who bought overnight will have jammed their stop loss **under those lows**. When a low forms and price turns up from it, those stops are the liquidity the market reaches for.

**The afternoon example**

**NQ, 15 February 2022.** The daily had an indecisive close and a gap whose top sat near 14,620, so a move up into that range high was likely.

- After lunch, **relative equal lows** (the trailed stops of the overnight longs) get swept.
- On the 1-minute: a **shift** and a **gap**.
- Long with a limit at **14,528.25**, stop below the short-term low.
- About **$85 at risk** for about **$300** of target: roughly 3.5 to 1.

The trade takes about **9 points of heat** before it works. Even where the sweep itself leaves no gap, the run sets the bias: the overnight stops are gone, and the market has no reason to give those traders an easy way back in.

**Wicks through the gap**

Price can **wick through** the gap while the **bodies respect** it. That doesn't invalidate the gap, especially in volatile conditions.

So when you judge whether a gap held:

- Look at where the candles **closed**, not only at the wicks.
- Allow some **imperfection** when the market is fast.
- Let your **stop** do its job. It's there for the trade that really fails, not to be moved every time a wick pokes through.

A gap is even better when **sell-side liquidity rests below a short-term low** right beside it: a sweep of those stops into the gap strengthens the entry.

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

**Check the calendar**

Every day, check the **economic calendar**. ICT uses ForexFactory: **red** is high impact, **orange** medium, **yellow** low.

**8:30 AM** New York is when the news embargo lifts on the morning reports, so it's the crosshair time on your chart. A common pattern:

- price **builds up**, or drops, **before** the report,
- then makes the **real move after** it.

The news can be a smoke screen or the catalyst. In this model it's the catalyst for the move your bias already points to: the calendar tells you **when** volatility arrives, not **which way**.

**Every rally is a short candidate**

Here's the model on the **daily** chart. The market has been going lower and takes sell stops below an old low. A reasonable retracement follows. Then price declines, comes back up once more and **fails to get above the recent swing high**. It breaks down, leaves an **imbalance**, and takes out the short-term low.

That's a rally, a shift lower and a gap, pointing at the **lowest lows** on the chart. From then on, **any rally or up-close candle** is a potential **short**.

Even with a bearish bias, short-term longs are possible, but they're against the draw. Keep them small and quick; the main idea is selling the rallies.

**Power of 3 on the daily candle**  _(worked example: `amdMC`)_

Power of 3 is the core of daily bias, applied to the **daily candle** itself:

- **Bearish day**: open → rally (the manipulation, a Judas swing) → sell off → close near the low.
- **Bullish day**: open → drop → rally → close near the high.

You don't need to predict the close. The only question is:

**Is today's range more likely to expand higher or lower than the opening price?**

That's the key to bias. Once you've answered it, the opening price is your reference for the day: on a bearish day you want to be selling **above** it, on a bullish day buying **below** it.

**The opening range**  _(worked example: `openingRangeMC`)_

Bearish day: measure from the **open to the high** of the early rally, and project that same distance **below** the open. That band is your **opening range**: where the gaps, stop raids and optimal trade entries form, the **close-proximity entries**. It tells you how much leeway to give price once it drops below the open while you can still get a good short.

- **Accumulation**: shorts placed **at and above** the open.
- **Manipulation**: the initial **sucker rally**, up only to go down hard.
- **Distribution**: from the **low of the day** to the close. Smart money's shorts are what's being distributed.

For the intraday version, use the **midnight New York opening price** as "the open".

**Where setups form**

On a bearish day the shorts form in three places:

1. **Above** the opening price, during the sucker rally.
2. **At or near** the opening price.
3. **Inside the projected range** below the open.

How do you know the low of the day is in? Use **time**. If price has taken a beating all day and it's getting near **3:30 to 3:45 PM**, it's probably close to the low. Not always: sometimes there's a sudden continuation, and it hurts if you aren't expecting it.

**Submit to the daily range** and learn to hold to the close. Why sit out most of the move when you came into the day expecting it?

**Reading the daily bias**

A checklist for the daily chart:

- Which **swing highs and lows** can be taken out next?
- Where are the **fair value gaps**?
- Is price in a **premium or discount** relative to equilibrium?
- Has there been a **Judas swing**?

A worked read from the episode: a swing low forms with a big washout below the open, but the day closes at its high, so next day you expect bullish delivery into the gap above. After a retrace **below equilibrium**, expect days that **open near their low** and expand higher. Hold that bias until the **relative equal highs** above are taken. In sustained moves there are few candles of the opposite colour.

A swing here is **3 candles**, not Bill Williams' 5-candle fractal. And long, drawn-out candles tend to be overlapped later: the paint roller again.

**News at 8:30**  _(worked example: `topDownMC`)_

Back to the bearish day: before the 8:30 release, price was **pumping into a premium**. With a bearish bias, that says they're **pricing in a premium ahead of the news**, having accumulated shorts above the open, and will use the news to **sink it**.

To find the entry, search **top-down from the 5-minute**: 5 → 4 → 3 → 2 → 1. Stop at the **first** timeframe that shows a gap in the displacement leg; that's the one you use. If there's none even on the 1-minute, **no trade**.

If you could keep only one timeframe, ICT says it would be the **15-minute**, the bellwether. To study how price really moves, record your screen during the session and replay it later.

**Breakers and margins**  _(worked example: `breakerTap`)_

On the 4-minute example the candles are beefy, and a **breaker** appears: a **high, a low, then a higher high** (the sweep), then a break lower. The breaker candle is the down-close candle before that last up move. On the way back up, price mostly stays in its **lower half**, so the stop goes **just above the breaker candle**.

The easiest entry: as soon as price trades above a candle's high, up into the gap. The target is the **relative equal lows** at 14,381.

And a warning sign to note: if the exchange **raises margins**, it's tipping its hand that **huge moves are coming**. Size down, not up.

**Leverage will hurt you**

Discount brokers offer huge leverage, and that's dangerous. NQ could move **100 points in a minute** in this period, with real slippage.

ICT's view on account size for **one NQ mini** at that volatility: **$10,000 is the absolute minimum**, and about **$15,000** is fairer.

He shows a $10,000 paper account up **582% in two weeks** using discount-broker margin, and he's explicit that it is **not recommended**: the leverage that produced it can wipe the account just as fast. Use micros, or demo.

**Write your model**

Before trading live, write your model down:

- when you **buy** and when you **sell**,
- where the **stop** goes and when you **move** it,
- how you **size** the position,
- which days are **no-trade** days.

Then each morning write your **intentions**: the bias and the opening range. Take shorts only inside that range; if price leaves the area, **don't chase**.

When backtesting, annotate each chart with "**I was expecting…**". It builds a kind of pseudo-experience, and the weekend review makes it stick. Traders are professional **loss managers**: every trade opens as a loser, after the commission and spread.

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

Everything in this episode builds on one definition. A **swing high** is a candle with a **lower high to its left** and a **lower high to its right**. The one in the middle is your swing high. A **swing low** is the mirror: a candle with a higher low on each side.

- **Colour doesn't matter.** Up-close or down-close, only the highs and lows count.
- It's **three** candles, not five: ICT isn't using the 5-bar fractal some platforms draw.
- Every swing marks a pool of stops: buy stops above a swing high, sell stops below a swing low.

Once you can spot these instantly, you can rank them, which comes next.

**Don't be lulled by the retrace**

On the daily chart, price moved down into a discount, back up into a premium, failed at the high, then broke below 50% and left a gap. Then came about **three days of consolidation**: a slow retracement back up into that gap.

That retracement can **lull traders** into expecting higher prices. With a daily level below as the draw (the sell-side under an old daily low), you're still thinking **lower**. The consolidation is the market rebalancing the gap before the release lower.

Also: not every down-close candle after a run-up is a bullish order block. Context decides, and the context here is the imbalance and the bearish draw.

**Two opening prices**

This model uses two opening references, both in New York time:

- The **midnight** open frames the **whole daily range**: it's the open in the daily Power of 3.
- The **8:30 AM** open frames the **morning session**.

On a bearish day you want to **sell above the open**. In the episode, 8:30 opens and the **Judas swing** rallies: you anticipate weakness and look to short somewhere above that price, with the daily level below as the draw. The imbalance forms, the gap gives the entry, and that's where you short.

Don't wait for a breakout below the low to "confirm" it. The displacement that follows is the confirmation.

**Short, intermediate, long**  _(worked example: `hierarchyTap`)_

Swings come in three ranks (an idea ICT credits to Larry Williams' *How I Made One Million Dollars Last Year Trading Commodities*):

- **Short-term high**: any three-candle swing high.
- **Intermediate-term high**: a short-term high with **lower short-term highs** on both sides.
- **Long-term high**: an intermediate-term high with **lower intermediate-term highs** on both sides.

Lows mirror it. A handy way to mark them: one ring around a short-term high, two around an intermediate-term high, three around a long-term high.

Why it matters: in a bearish context, you want to **sell close to an intermediate-term high**. That's where the swing is most likely to hold.

**The live trade**

The trade itself came around a **holiday**: index futures closed at **1:00 PM** and reopened at **6:00 PM**, and the reopening **gapped lower** toward the sell-side.

- The entry was at the **top of the gap**, near the session high made by the 8:30 run-up, without waiting for a breakout below the low.
- Short from **13,858.25**, covered at **13,612.25**: about **246 handles**.

The draw was the old daily low all along. The work was done before the session: the daily bias, the two opening prices, the swing to sell near. The trade itself was just waiting for the Judas rally and the gap.

**After a big win**

The mental hurdle: after a big winner, the urge is to rush back in the next morning for the same feeling. ICT's advice:

- **Don't trade the next morning session live.** Scratch the itch on **demo**.
- Don't chase the dopamine. The win already happened; the next trade owes you nothing.
- **Pushing your edge dulls it.** Know when enough is enough.

A big win is when traders are most likely to give money back: they feel invincible, size up, and take a setup that's only half there. Treat the day after a big win as a rest day for your live account.

**Trading styles**

ICT lists the styles so you can choose one deliberately:

- **Scalper**: in and out within minutes.
- **Day trader**: everything closed by the end of the day.
- **Intraday swing**: holding through a session for a bigger part of the day's range.
- **Short-term**: holding overnight.
- **Swing**: positions on the daily or 4-hour chart, held a week or more.
- **Position**: longer still.

This mentorship mostly teaches day trading and intraday swings on index futures. Pick one style while you learn, and judge your results by its rules, not by what another style would have made.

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

At the chart, ICT asks only this:

- Is price likely to go **up for buy stops**, or up to **rebalance a gap** above?
- Or **down for sell stops**, or down to **rebalance a gap** below?

Nothing else: no patterns, harmonics or wave counts. And not simply "higher highs and higher lows, so it's an uptrend". Structure matters because it tells you where the stops are and which imbalances are still open.

The **daily** chart carries the bulk of the volume coming into the market, and the lower timeframes are subordinate to it. The premise in this episode: price trades up to the upper level of a daily gap, rebalances it, and later trades lower, below the sell-side.

**Parent and child**

Think of the **daily** as the **parent** and the hourly and lower swings as its **children**. Every minor swing is subordinate to the daily idea.

The high that forms **at the higher-timeframe level**, for example at the top of the daily gap, is the **long-term high**. Long-term highs are framed on higher-timeframe resistance.

- If that long-term high **holds**, the daily idea is intact.
- If it's **broken** to the upside, the daily analysis is wrong. Being stopped out there isn't a disaster, just risk management: step back and demand more information.

One consequence: a retail **bull flag** inside a bearish daily context is something to **fade**, not buy.

**Rebalance = intermediate swing**  _(worked example: `hierarchyMC`)_

The key rule of the episode: **every time price rebalances an old gap, label the swing it makes as intermediate-term**. Rebalancing a down-gap makes an intermediate-term **high**; rebalancing an up-gap makes an intermediate-term **low**.

So an intermediate-term high has two classifications:

1. A short-term high with **lower short-term highs** on both sides (the Larry Williams definition).
2. The high made by trading **up into an imbalance** to rebalance it (the main one here).

If you're bearish, that high should **not be violated**. Then watch how price stays away from it: the next short-term high should be lower.

**Extreme weakness**

If the rebalance high isn't even **higher than the short-term highs** on either side of it (it rebalances, but can't make a proper swing), the market is **very weak**. The algorithm is tipping its hand to anyone reading structure this way. Anticipate **failure**: it's likely to break lower. The mirror holds for lows in a bullish market.

What counts as a meaningful break:

- Breaking a **short-term low** is minor.
- Breaking an **intermediate-term low** is a **significant** break in market structure.

ICT calls this "technical science" rather than technical analysis: classify each swing precisely, then let the classifications tell you what's strong and what's weak.

**The order block, ICT style**  _(worked example: `obTap`)_

ICT's bearish order block is the **consecutive series of up-close candles**, not just "the last up candle before a down move".

Here's how it's used. You're bearish, price rebalances the gap, and you don't expect the intermediate-term high to be taken. So you're **anticipating a failed swing** inside the order block. Every time an up-close hourly candle forms, treat it as a potential bearish order block, and from that candle's low watch the **15-minute** for gaps inside its range. Price doesn't need to trade below the last up-close candle first.

If price trades higher instead, the idea is probably flawed: wait for structure to line up with what you expect. The pattern repeats across timeframes too (a fractal): an imbalance candle inside the order block.

**Frame it, then refine**

Use each timeframe for one job:

- The **daily** gives the logic: up to the imbalance, then lower. It's where institutions work and where bias is set. While learning, forecast no more than about **5 days** ahead.
- The **hourly** frames the trade: it tells you what to hunt for.
- The **15-minute** is the actual get-in and get-out.
- If you don't like the risk on the 15-minute, drop to a **lower** timeframe to refine it.

Once the hourly structure is clear, **don't** go down every lower timeframe marking all the swings. That's overkill. You only need to know what to look for on the timeframe you're trading, and it must link directly to the daily.

**Entries: aggressive and classic**

Two ways into the bearish idea:

- **Aggressive**: inside the hourly bearish order block, a **15-minute gap** forms on the breakdown. You can sell it even **without** a short-term low being broken, because the structure already says extreme weakness.
- **Classic, lower risk**: wait for the break below, the gap, and a return to the order block; the stop goes above the candle high.

On the 4- and 5-minute charts the precision can be striking: a gap's low lining up with a candle's high to the **quarter point**.

The algorithm can't see your stop, but it knows where stops **will** be: around short-term, intermediate-term and long-term highs and lows, and around imbalances.

**Two ways to project targets**  _(worked example: `projectionMC`)_

How far can the decline go? Two methods:

1. When a short-term low **and** an intermediate-term low break (or just an intermediate-term low), go back to the range between the **long-term high and long-term low** and project from it. That gives generic targets.
2. When price breaks **below the long-term low**: anchor a fib from the high where the decline began (here, the intermediate-term high) down to the lowest low, and use the **−1.5** standard deviation. That's how far below the sell-side it may run. −1 and −2 are also used.

Projections are most useful when the narrative already says price is heading for that liquidity. On their own they're just lines.

**Speed bumps**  _(worked example: `orderFlowMC`)_

This is **institutional order flow**. In a bearish swing, the **up-close candles** (bearish order blocks) should keep price **below** them. They're **speed bumps**: price may come back and touch one, but it shouldn't trade above it. While that holds, trust the move and keep holding the trade.

In a bullish swing it's the mirror: **down-close candles** should **support** price. If price trades back down to one, it acts as support. Dipping below is only acceptable when a **short-term low** sits right there: a quick raid on those sell stops, then re-accumulation and higher.

The working rule: label every rebalance as an intermediate-term swing, and watch price stay away from it.

**When to stand aside**

Know when the idea is dead:

- If the rebalance high (in a bearish idea) is **violated**, the idea is wrong. Go to the sidelines; don't force it; wait.
- Don't trade against the daily chart lightly. Swimming upstream like a **salmon** rarely works: lower-timeframe counter-trend pops are mostly traps.
- Once the daily target is hit and price is back above the old low, the market is **neutral**. Don't trade it.

ICT's definition of **high probability**: you can **easily frame the idea in one direction** and **struggle to frame the opposite**. If both sides look equally convincing, there's no trade.

**Two principles**

ICT's summary of this long episode: markets print candles on only **two principles**.

1. **Liquidity**: running old highs and old lows.
2. **Imbalance**: creating gaps, and rebalancing them.

Swing ranks, order blocks, projections, speed bumps: each is a way of measuring those two things precisely. If you're ever lost in a chart, go back to the two questions at the start of this lesson. Where are the stops? Where are the gaps?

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

**Goals, not promises**

ICT starts with **goals**: an objective for the week, the day and the month. His live account aims for around **20% a month**, measured as a percentage and compounded. That's goal-setting, not a promise; everyone has losing stretches. His baseline for anyone is more modest: **outpace inflation**.

Two related rules:

- When you've hit your target, or the world is uncertain (a war, a black-swan event), **don't risk your live gains**. Go to demo.
- Everyone loses. The goal is to stay in the game long enough for the model to work for you.

**Ready means planned**

Before going live you need two things:

1. A **documented trading plan**.
2. Around **six months** of consistency on **demo**.

Never let anyone tell you you're "ready"; your own record tells you. The test is simple: **butterflies in your stomach** mean you aren't ready, or you're risking too much.

You must know, **before** you enter:

- the **entry trigger**,
- where the **stop** goes,
- how much you're **risking**,
- the **target**, and where you take **partials**.

Retail traders work these out after they're already in the trade. That's the difference.

**A high-probability bullish order block**  _(worked example: `obTap`)_

On the hourly, a down-close candle trades down toward a gap while **relative equal highs** above are the draw. The algorithm isn't letting price go lower: it's going after everyone who's been profitable shorting. Price rallies away from that down-close candle. If it trades back down into it, treat it as a **bullish order block**.

What makes it high probability? All it takes:

- the **down-close candle**,
- the **gap** price leaves as it moves away from it, and
- a **narrative** that price is likely to go higher for **buy-side** liquidity.

No engulfing pattern needed. And if ES is strong while NQ is lethargic, NQ is likely to be drawn higher in sympathy: all boats rise.

**The 9:30 trap**

The example trades down into the gap right **after the 9:30 equities open**. That's volatile, and the first move into the open is often the **wrong one**: a Judas swing. So **don't chase higher** right before 9:30.

ICT's checklist before the long:

- Is price in a **discount** (below 50% of the swing high to swing low)?
- Is it **inside the order block**?
- Has the **equities open** happened?
- Are you bullish, and has price **traded lower** into your level?
- Is there a lower-timeframe order block **nested** inside the higher-timeframe one?

Meanwhile the public sees the buy-side level above as resistance, because price just rejected it hard.

**The entry thesis**

On the 5-minute, price hits the hourly and 5-minute order block: that's where you **get long**. The thesis:

- Price fills the **gap**, and there's an **order block on the 5-minute** at the same spot: the entry.
- It lines up with a **higher-timeframe** order block.
- There's a **hierarchy**: the idea is framed from the higher timeframe down, and it says higher, toward the buy-side.
- When price fills the gap, that low **becomes an intermediate-term low**. Once price rallies away, it **shouldn't come back** there.

That last point is your invalidation. While you're long, the rebalanced gap's low should hold.

**Exit into willing buyers**

The ideal exit is the **buy-side liquidity** above: the relative equal highs that retail calls resistance. Traders short beneath them keep **buy stops** there to protect their positions.

When price trades above that level, those buy stops become **market orders to buy**. That floods the market with willing buyers at exactly the moment you want to sell. You bought low, in the discount where they were selling; now you sell to them at a higher price.

That's why the target is the stops, not a round number or a percentage gain: you're exiting into the liquidity the market was drawn to all along.

**Trailing under support**  _(worked example: `orderFlowMC`)_

While you're long, **down-close candles should support price**. In the example, a candle trades above the first down-close candle and a gap forms: expect that candle to hold as support. The dip into it is only there to accumulate more longs, and you can **buy more** there.

How to trail the stop:

- Once price rallies over that first high, your stop **stays under the low** of the candle that started the move.
- When price takes out the next set of down-close candles, raise the stop **under them**. Treat each set as one order block that shouldn't be violated if you're bullish.
- If price breaks below them, you did the right thing by securing the profit.

Near the target, retracements often dip only partly into the gap: buy at that candle's low. Never trail the stop inside the current retracement zone; that's a premature stop-out.

**Pyramid, biggest first**  _(worked example: `pyramidMC`)_

**Pyramiding**: build the **biggest** position first, then add **smaller** pieces on each new buy signal. For example: 3 micros on the first entry, 2 on the second, 1 on the third. That's a **stable** pyramid. The inverted version (1, then 2, then 3) is **unstable**: your largest size goes in at the worst price. Count the whole thing as **one trade**.

In the example, a $10,000 paper account made about **21% on one trade** with 6 micros (roughly $1,200 of margin).

Setups like this form every week, often every day. That **isn't an invitation to trade every day**: one trade like this can be your whole week. Hit the weekly target, then stop. Expect around six months of practice before you can find one a week reliably.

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

A short live execution. After a **bullish market structure shift**, ICT goes long **12 micro NQ** contracts with a **limit order in the fair value gap**.

The context: price is **filling the gap from Friday's close**, so it has a reason to travel. The targets sit above at **14,180**, then **14,220**. Retail traders see **14,160** as resistance, which means buy stops rest above it: buy-side liquidity, and the fuel for the move.

Notice how little is needed: a shift, a gap, a limit order, and a target where the stops are. It's the same model as every other lesson, just done live.

**Fund the position**

At the first target he takes **half** off: 6 of the 12 micros. That **funds** the position:

- Profit is banked on half the size.
- The stop on the rest moves to **breakeven**.
- A limit order stays in place for the **runner** at the second target.

From that moment the trade is essentially risk-free, apart from slippage. That feels very different from holding the full position on the original stop, and it's why taking the first partial at a sensible target matters more than squeezing out the maximum.

**Watch candles, not P&L**

While it plays out, watch the **candles**, not the profit and loss:

- Expect some **consolidation** near the gap. Retail sees a "bull flag"; for you it's price pausing above an area it shouldn't come back through.
- Watch how candles behave **around the gap**: are they respecting it?
- Glance at the **ES micro** moving in **sympathy**. When the sister index agrees, that's confidence.

Staring at the P&L turns every tick into an emotion. The chart tells you whether the idea is still valid; the P&L only tells you how you feel about it.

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

A live trade on an **FOMC day**, with a **bullish daily bias**. The sequence: wait for a **swing high to be broken** (a bullish shift), then a **gap**, then buy the retrace.

Because this is at the **9:30 open**, be cautious: volatility can push price slightly **through the low** and stop you out even when you're right. In the example, sell stops at 13,614 under a short-term low get taken first.

That **doesn't negate the gap**, because you're trading the narrative: people look at that low, decide "it's going up", buy there, and put their stops just under it. Those stops are the liquidity. If price comes back into the gap after the raid, it's **still a buy**.

**Target and heat**

The target is a **gap in a premium** above (around the "860" level), about **50 handles** away. The drawdown on the trade is only about **3 handles**.

Once price is moving, watch it **expand**. There's a small gap in the last three candles up; it doesn't have to fill, but if price does come back it should be **supported** there, not go below the 630 level.

Then manage it the simple way:

- Move the **stop to entry**.
- If it takes you out, you're **sidelined** and done for the day. On an FOMC day there's no second attempt.

**FOMC days**

On **FOMC** days you **can** trade the **morning**, but you have to **be done early**. The afternoon announcement brings volatility you don't need, so check the economic calendar and plan around it.

ICT mentions that his live account aims for about **20% a month**. Having hit the goal with this trade, he's **done for the month**.

That's the discipline: the calendar decides when you stop, and so does your goal. A good morning on an FOMC day is a finished day.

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

On the daily chart, price trades **above relative equal highs** (buy-side taken) and forms a **swing high**. Once that down-close candle above the buy-side closes, you look to go **short the next day**: a bearish **Power of 3**, with a rally at the open, then a fade to close near the low of the day.

Price is in a **premium**, so a retracement toward the daily **bullish order block** (a discount array) below is favourable. Between here and there sit **relative equal lows** with sell stops under them. Liquidity there would be likely on its own; with the order block beneath it, it's **more** likely. Several factors point at that area being probed for its sell stops.

Split the day as usual: **AM 8:30 to noon**, **lunch 12 to 1**, then **PM**. Each session can hold more than one setup.

**Two opening prices**

There are two opening prices to mark:

- **Midnight** New York.
- **8:30 AM** New York (it doesn't matter which timeframe's candle you use).

On a bearish day you ideally want price to **trade above the opening price** first. That's the **manipulation**, the Judas swing. Later in the day you expect it **below the sell-side**. If it accelerates below that, it will most likely run under the **relative equal lows**, and below those sits the daily **bullish order block**.

Many things lining up in one area is what stacks the probabilities: the open, the liquidity, the order block.

**Bodies, not wicks**  _(worked example: `anchorMC`)_

How far below the daily order block can price go? Once the 15-minute displacement breaks the short-term low, you can enter in the gap. If price breaks the key **fulcrum** point (the swing low), take the range from there to the swing high and project it down.

Anchor the fib on **candle bodies**: the highest open or close of the swing high to the lowest open or close of the swing low. Wicks are distractions here. The targets: **−0.5**, then **−1**. In the example, −1 sat just below the daily bullish order block, and price hit the daily low at **4,501.25** to the tick; the order block was at 4,504.

Precision only counts with the **narrative**: relative equal highs run on the daily, a swing high, an aggressive break, a retrace that fills the imbalance, a 15-minute gap, then acceleration lower.

**The checklist**

Before the short, the episode's quick questions:

- Did price **displace** down and **take a swing low**? Yes.
- Did it trade back up into the **imbalance**? Yes.
- Did it trade **above the opening price** first? Yes.

When all three are yes, ICT says the probabilities go "through the roof".

On the **5-minute**, the same move looks quite different: you probably wouldn't see it as a sell, and you'd be waiting for a 5-minute gap to fill. That's the point of the **15-minute**: it provides the **framework**. Price doesn't need a perfect gap on your entry timeframe when the higher one already frames the idea.

**Two to three setups each morning**

The morning usually gives **2 to 3** setups, thanks to the volatility around the **9:30** open. ICT's cap: **no more than four trades a day**, two in the morning and two in the afternoon.

With two contracts:

1. Take **one off at the first target** (a short-term low, or the fulcrum).
2. Move the stop to **breakeven**: the trade is now "funded".
3. Let the **other run** to the higher-timeframe objective. Its limit order can even fill during lunch; you just don't take **new** entries at lunch.

Missed one? Trades are like **buses** on a schedule: another one comes, so there's no reason to be angry. Your number one job is knowing **where price is likely to reach for**; then you know what you're looking for.

**Four opportunities on the 1-minute**

The 1-minute chart of that morning shows one idea giving several entries:

1. A **gap right above a short-term high**: price trades up into it. That's a setup to take.
2. Missed the 15-minute gap fill? Play the **continuation** down. First partial: the sell-side below the fulcrum pivot. Final scale: the daily order block.
3. Another **short-term low broken** by an imbalance candle: enter in its gap.
4. After an aggressive move lower, the **retracement back into the gap**.

Each time a short-term low breaks, the 1-minute leaves a new gap. Even faster charts (30 or 15 seconds) show more still. It's the same idea, fractal.

**Friday short covering**

After that morning, the daily objective (the bullish order block) has been hit, it's **Friday**, and price is in a **discount**. Expect a **retracement back into the weekly range**.

Why? **Short covering**. Who's covering? **Smart money**. If they're covering shorts, they're **no longer bearish**, and if they're buying down there, off an imbalance, they're targeting the **PM session buy-side**: the high of the most energetic part of the morning, where traders holding shorts over the weekend will park their stops.

Draw a fib from that pivot high to the low and find the **50%**: the afternoon move should retrace into a **premium**, above it.

**How the algorithm works**

ICT's oversimplified version of how the market works:

- The algorithm seeks **discount to premium**, then **premium to discount**.
- Within that, it reaches for **liquidity** (buy stops, sell stops) or **imbalances**: creating a gap, or returning to one.
- It does this on the basis of **time, then price**.

So all you look for: **liquidity**, **imbalances**, and the **time of day**. He doesn't use the order book (depth of market), because it can be spoofed.

And "buying pressure" or "selling pressure" is a myth: every candle is made of transactions with a buyer and a seller on each side. What moves price is where the algorithm offers it.

**Old highs as support**  _(worked example: `pdArrayMC`)_

Before the order block, price broke **relative equal lows**. That sells the retail crowd a "support broken" story, so they want to short the retest, which creates more liquidity for buying: buy-side liquidity engineered on the back of sell-side flow.

Next, an **old high that's been broken** can become a **discount array**, acting as support, when the narrative says higher. What makes it real support? In the example, price bounces from the daily order block toward the PM buy-side, comes back down, and touches a level with an **old high to the left** and an **imbalance** at the same spot. Old high plus gap: it holds. (Price also fell into a mitigation block, which is taught later.)

Once part of the buy-side is taken, a shift lower and a gap give a short toward the low near 4,526. Or wait for a **confirmation entry**: a 1-minute shift, then trade its gaps, using the two-gaps rule.

**Your unique model**

**Backtesting** is how you get here. Annotate every chart, over at least **a year** of practice:

- Write your notes **positively**, as if you'd seen it coming. Never leave negative comments on your charts.
- Keep a journal through the **drawdown periods** too, so you can see how you came through them.

Over time one setup will start to repeat for you: the **same general idea across different days and markets**. That's **your unique model**. You don't need ten of them.

Two sizing notes from the episode: pyramid **biggest first** (5, then 3, then 2); the inverted pyramid (1, 2, 4, 8) is reckless. And the full set of premium and discount arrays (gaps, order blocks, old highs and lows, breakers, mitigation blocks) is what ICT calls the **PD array matrix**.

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

The model moves to **EUR/USD**. On the daily chart, the buy-side above **relative equal highs** has been taken, so the picture turns bearish. The most recent down-close candle didn't reach the **sell-side** below (the relative equal lows), nor the level under that.

That's **unfinished business**: the draw hasn't been reached, so you **stay bearish** until it is. Every intraday decision starts from that.

While you're learning, actually draw these levels on the chart: the relative equal highs that were taken, the relative equal lows still waiting. Seeing the unfinished business on the chart keeps you from flipping your bias every time price bounces.

**Institutional levels**

Forex has its own reference levels. The **big figure** (the **00** level, like 1.0900) and the **20, 50 and 80** levels are where a lot of liquidity and business get done.

They matter most when they **line up** with something else. In the example:

- A **body-anchored swing projection** gives levels around 1.0919, 1.0900 and 1.0901.
- The **big figure, 1.09**, is right there.
- The **relative equal lows** (sell-side) sit at the same spot.

Three independent reasons pointing at one area make a strong target. One reason alone is just a line.

**Time plus price**

In forex, the **midnight New York open** is the daily open. On a bearish day you want a rally **above the midnight open** into an imbalance, toward the high of the day: that's the Judas swing, and it's where smart money is accumulating shorts.

But a rally above the opening price **isn't a reason to sell by itself**; price crosses its open all the time. Couple it with the right **time of day** (a kill zone) and the right **price** (an imbalance, an order block, a premium), and it becomes much better.

In the example, price overshoots the imbalance, but what it really wanted was the **last up-close candle**, the bearish order block. You know it's an order block because there's an **imbalance** and a **displacement** down from it.

**Which open?**

For the New York session in forex, use the **8:30 open** as well as midnight. When the two differ:

- **Bearish**: if the 8:30 open is **lower** than the midnight open, use the **lower** one as the minimum level for the Judas rally. Price should at least trade above that before you sell.
- **Bullish**: the mirror. If the 8:30 open is **higher** than midnight, use the higher one as the level price should at least drop below.

The idea is the same as Power of 3 on the daily candle: sell above the open on a bearish day, buy below it on a bullish one. With two opens to choose from, the threshold is the one price has to reach first.

**Finding the bearish order block**  _(worked example: `obTap`)_

How to find it: the **body of the last up-close candle** before the displacement move down. You know it's an order block because it comes with the **imbalance** and the displacement.

Then watch the retrace. In the example, price rallies once more above the midnight open but **doesn't take out the high to its left**. Why not? That high left an **imbalance**, which makes it an **intermediate-term high**: if you're bearish, it shouldn't be taken. Price retraced there just to hit the order block.

The logic of the entry: the buy stops above a high **flood the market with buyers** willing to pay more. Every buyer needs a seller, and smart money selling short takes the other side. Your short is on smart money's side of that trade.

**Kill zones and news**  _(worked example: `killzoneMC`)_

The windows:

- **Forex, New York kill zone: 7:00 to 10:00 AM.** Generally no new trades after 10:00 unless there's a news driver.
- **Index futures: 8:30 to 11:00 AM**, with entries up to about 10:40 or 10:45.

A **high-impact release at 10:00** (like ISM) is a volatility injection. The algorithm uses it to reprice, and the spike runs the stops of trailed shorts above the swing highs. A 10 AM release can stretch the kill zone to about **11:30**.

Know your pair's own news too: for the Canadian dollar, the **crude oil inventories** report around **10:30** matters.

**Add some fluff**  _(worked example: `fluffMC`)_

Don't aim **exactly** at the target level. In forex, close the trade **a few pips early**:

- **3 to 5 pips** short of the level normally.
- About **10 pips** while you're new.

Why: the **spread**. The order that closes a short fills at the ask, which sits above the price on your chart, and brokers widen spreads around volatile moments. A target set exactly on the level can be "hit" on the chart without your order filling.

The same habit works on index futures: exit just before the level, not at it. Demanding the exact tick is how a winning trade turns into a reversal you watch from inside the position.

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

ICT's TradingView layout for this model:

- **Top-left: the daily.** That's where the **bias** comes from.
- **Bottom-left: the hourly.**
- **Right, and biggest: the 15-minute**, the bellwether you'll watch most.

**Link** the charts so a level drawn on one appears on the others, and set them all to **New York time**. With one screen, you can do the same by switching timeframes on a single chart.

Two habits from the episode: don't open new trades from your **phone** (it's fine for managing one), and don't assume every high, low, higher-high pattern is a bearish breaker. Check whether a **gap** is the array that actually matters.

**Commit to one direction**

For learners, ICT is explicit: use **only this model**. Skip the extras from his other material, such as the Central Bank Dealers Range or the Asian range. They're not needed here.

Then **commit to one direction**. Once you have a bias, **filter out the other side** unless it's clearly proven wrong. Bias won't be perfect, and that's fine:

- A **low win rate can still double an account** when the winners are big enough.
- Reward-to-risk isn't the only path either; consistency is.

On funded accounts he's neutral. If he were starting over, he says, he'd use this model.

**The intraday target**  _(worked example: `levelMapTap`)_

The daily example: after **five down days**, a retrace into the daily **gap** (a premium) is expected. Price only has to **trade into** the gap, not fill it.

The intraday target is the **previous day's low**, not the big daily draw. The daily low is the ideal end-point, but it isn't likely to be reached in one day.

- **Mark the last three days' highs and lows.** High-frequency algorithms attack them, there's a lot of liquidity there, and you'll always have a fresh supply of setups.
- The **low of the candle that creates the gap** is often the most probable intraday target.

Once price has come well down from the swing high, you're in a discount. A little bounce up into the gap, then back to the bottom gap, is enough to set the stage for a new round of selling.

**The 15-minute workflow**

The routine, top-down:

1. **Daily**: find the gap price is likely to trade into.
2. **Hourly**: mark the **relative equal highs** near it, the buy-side.
3. **15-minute**: a vertical line at **midnight New York**, and the **midnight opening price** drawn across to **11:00 AM**.

Then wait for the sequence: a rally **above the midnight open** and through the relative equal highs, a **displacement** below a swing low, and a **15-minute gap**. In the example, a limit sell at the gap (plus a pip) fills at 10:00, with the stop above the stretched candle or swing high. The forex New York kill zone is **7:00 to 10:00 AM**.

**Parent and child gaps**  _(worked example: `topDownMC`)_

The **15-minute** gap is the **parent**; the 5-minute gaps inside it are its children, and they refine the entry. Once price runs the highs and displaces lower, it must **at least** get up into the 15-minute gap.

Why prefer one gap over the others? Because it sits inside the parent: the higher-timeframe gap tells you where the retrace is going, and the lower-timeframe gap tells you exactly where to place the order.

A "**low threshold**" entry, on the first touch of the gap, risks more pips but is more likely to fill. Waiting for a deeper level risks fewer pips but may leave you behind.

**Valid order block**  _(worked example: `obValidMC`)_

All the **consecutive up-close candles** together form the bearish order block. In the example three candles make one block, and the low of the first is where it begins. The run above them is the run on the imbalance and on liquidity.

What makes it **valid**? It has to have an **imbalance**. **Without the imbalance there's no order block.**

Two misconceptions to drop:

- It isn't supply and demand: there's no "fresh zone only" rule.
- Price **doesn't have to reach the last up-close candle**. When a higher-timeframe gap caps the move, reaching the lowest candle of the series is enough.

**A change of gears**

An order block is a **change in the state of delivery**. As soon as price trades **below the order block's open**, the algorithm starts **delivering sell-side**, and the swing low breaks. Internally, the market has changed gears.

From then on, **any rally is just setting up another run lower**. A rally high after that, especially one that leaves an imbalance, is suspect: it's an **intermediate-term high**, and that's where your **stop** belongs.

If it gets taken out, the change in delivery you were trading didn't hold. That's the point of the stop: not a random distance, but the level that proves the idea wrong.

**A small gap above yours**  _(worked example: `twoFvgMC`)_

Going short in a gap that has a **smaller gap above it**? Expect price **might trade up there** before it falls. Your risk has to incorporate that: put the stop beyond the upper gap, not between the two.

If that makes the stop too wide for your account, **size down** (micros) or pass on the trade. Both are better than a stop sitting right where price is likely to stab.

**Pip risk isn't money risk**

A wider stop in **pips** doesn't have to mean more **money** at risk. Your **position size** controls the money:

- Decide the money risk first: a fixed percentage of the account.
- Measure the stop in pips (or handles) from the setup's logic.
- Size the position so the two match.

So a "low threshold" entry with a wider stop can carry exactly the same money risk as a tight one; it's just a smaller position. Never shrink a stop to fit a position size. Shrink the position to fit the stop.

**Kill zone = order time**

The **kill zone** is when you **work out and place** your order. The fill can come later.

- If an order hasn't filled by about **11:30**, **cancel** it. Don't leave it good-till-cancelled.
- If you can't derive an order by the end of the kill zone, there's **nothing to do** that day.

Doing the work inside the window, then letting the order sit, keeps you from staring at the screen and inventing trades.

A note on **gold**: it's event-driven and heavily manipulated, so it isn't ideal for a learner's short-term trading.

**The weekly review**

At the weekend, review the **daily and weekly** charts:

- When did the **high and low of the week** form?
- Which was the **biggest day** of the week?
- How did the week's range relate to the bias you started with?

Leave **empty space** on each chart for your own observations. Your **study journal** becomes your own technical analysis book.

ICT's analogy: **bear prints in the snow**. The tracks you study won't be identical next time, only similar. You're learning to recognise the animal, not memorising one set of footprints.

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

The episode opens on the **dollar index** (DXY): the targets are big round levels like **100** and **101**, acting as premium levels. Notice the **bodies** respecting the gap even where wicks overshoot it: that's algorithmic delivery.

On the hourly, the same shift-and-gap pattern repeats (it's fractal), and the retrace runs to about **50% of the parent swing**. The targets are sell-side liquidity grabs and, ultimately, the 50% equilibrium.

The bigger lesson: **institutional order flow is rooted in the higher-timeframe bias**. Don't try to pick tops and bottoms. There's a lot of opportunity **between intermediate-term highs and lows**; you don't need the exact turn for the trade to be worthwhile.

**The order block is a bookmark**

ICT's analogy: the order block is the algorithm's **bookmark**. It's a reference point, the place where the state of delivery changed, and the algorithm **returns to it** the way you open a book at your bookmark.

On the 15-minute example, the bearish order block is marked from the **low and the open of the lowest up-close candle**, extended forward in time. When price came back, it hammered it.

Why is it an order block, when those candles look indecisive? Because they're the **up-close** candles where price was delivered on the upside **right before the displacement** down. Their size and shape don't matter; their position in the sequence does.

**Counter-trend OTE**  _(worked example: `oteTap`)_

The **62% to 79%** retracement zone is what ICT calls **optimal trade entry** (OTE).

In the example, you could buy down in a gap at the daily low reaction and sell back up at the **62% retracement** on the hourly, or just above the candle bodies at the short-term high, for 30 to 40 pips. Even if price doesn't run the high's buy stops, the 62% level is a good enough place to sell.

It's a "bread and butter" trade for some, but it's **contrarian**: it goes **against the higher-timeframe order flow**. ICT doesn't recommend it for beginners. Some experienced contrarian students do it well; new students tend to blow accounts trading against the higher timeframe.

**When there's nothing to trade**

After the objective is hit (here, the euro going below its daily low), price often goes **sideways**: congestion and chop. There's **no bias** in that. Wait for **displacement** to define a new range, then trade the 62–79% premium or discount of that new range.

Some markets are simply **sloppy** (GBP/USD in the example). The answer is to do nothing:

- **Close the charts.** Have a hobby. You don't need to trade every day.
- If you can't outline **where price is going next**, you're gambling.

ICT's **rattlesnake** analogy: when a market is that manipulated, you don't poke it. You back away.

**Money management does the heavy lifting**

ICT's experiment: on demo, flip a coin to pick the direction, risk **0.5%** with a **30-pip stop**, and target **1%**. The point: **money management** does much of the heavy lifting, before analysis even starts.

Then refine the recipe:

- **which days** you trade,
- **which time** of day,
- **which asset** and **which market**,
- **which direction**.

That set of answers is your own "algorithm". Keep it simple: **one contract**, the **lowest leverage**, and a goal of **doubling the account**. One bread-and-butter setup a week, plus consistency and money management. If two weeks pass without a setup, **don't system-hop**. Position trading on the daily or 4-hour is fine if you can't watch intraday.

**Mean threshold**  _(worked example: `meanThresholdTap`)_

First, the **daily dealing range**: from the most recent swing low (three candles) to the high. When price retraces to about **50%** of it, the equilibrium or short-term discount, the bias is likely **bullish** for the next day or two. It's fine if the next day goes nowhere; just go into the following day still expecting higher.

The **mean threshold** is the **halfway point** of an order block candle. In the ES example, the last up-close candle before the downside displacement is a bearish order block above price: a premium array that price will draw up into. Its levels, from easiest to hardest to reach:

1. its **low** (easiest),
2. its **open**,
3. the **mean threshold**,
4. its **high** (least likely).

As a developing student, target the low-hanging fruit: the low.

**Purge and revert**  _(worked example: `purgeRevertMC`)_

On the daily, price **purges** the sell stops below a short-term low (trading down about 50% of its daily range), then **reverts** toward the **high of the last three days**. Why there? Traders who are short and use trailing stops have their **buy stops** above it.

The narrative:

- Smart money **bought** those sell stops, pairing its buy orders with them. Now it's **net long**.
- To get out, it has to **sell to willing buyers** at higher prices.
- Who buys higher? The **buy stops** resting above the **relative equal highs**.

Retail sees those relative equal highs as resistance, and the sideways price beneath them as a "bear flag". For this model it's the opposite: a pool of buyers waiting to be the exit.

**Below both opens**  _(worked example: `openingPriceMC`)_

The daily candle sequence: a **Judas swing**, buy **below the opening price**, **displacement** up, a run into liquidity, then offset the position and go to the sidelines.

Which opening price? Bullish:

- Preferably buy **below the midnight New York open**.
- If price is already **above** midnight by 8:30 (sometimes it goes straight up), midnight isn't a factor: use the **8:30 open**, the last chance for Power of 3.
- If price is **below both** after 8:30, you're in a **deep discount**: really cheap. The 8:30 drop is a micro **Judas swing** for the New York session, inside the midnight Judas for the daily candle.

ICT draws these opens manually at midnight and 8:30 New York, **not** the exchange's daily open.

**The entries**

On the **5-minute**, at the 8:30 drop: a **bullish order block** (two down-close candles) and a **gap**. At 8:30, look left: where are the short-term swing lows? You want those sell stops absorbed, because smart money pairs them with its buys, and you want an imbalance.

On the **1-minute**: price runs above a short-term high, a bullish **shift** and a **gap**, with a **three-candle order block** (consecutive down-close candles) before it. That's the long entry.

A **second entry** comes when price rallies back over the **midnight opening price** with a gap below it. The target is the 15-minute **relative equal highs**. A 9:30 OTE retracement offers another chance.

**Boring like a job**

The last part of the episode is about attitude:

- Treat trading as **boring**, like a job.
- Don't **over-leverage paper accounts** for clout. Showing off huge demo returns builds a toxic conditioning that follows you into live trading.
- Always practise with **realistic leverage**, the same you'd use with real money.
- Keep your **backtest annotations positive**: write what you see and what you'd do, not insults about what you missed.

The aim is a routine you can repeat for years, not a highlight reel.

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

The **dollar index** (DXY) and **EUR/USD** move inversely, like a **teeter-totter**. When the dollar reaches a level where it should be bought, EUR/USD is at a level where it should be sold, and vice versa.

In the example:

- The dollar reaches its projected low: its buying level.
- At the **same moment**, EUR/USD runs **above the previous week's high**, taking buy stops.
- That's a **false breakout**, and a short on EUR/USD.

So before trading a dollar pair, look at the dollar itself. When the two pictures agree as mirror images, your idea has two legs to stand on instead of one.

**Faking the top**

Why was ICT watching for the dollar to drop to about **99.92**? His reasoning, as if he were making the market: dip price **below the 100 big figure**, stop a little short underneath it, then start working it higher. Breaking 100 convinces everyone the dollar has **topped**, and then it rips to new highs.

The projected low came from an extension, eyeballed to end at a candle high. And why expect a rally from there? Because he was **bullish on the dollar** to begin with: the projection told him where, the bias told him which way.

That's a recurring idea: a round number is a magnet for stops and for opinions, and price uses both.

**London kill zone**  _(worked example: `londonMC`)_

The **London open kill zone** runs **2:00 to 5:00 AM New York time**.

On a **bullish** day, the **low** of the day is often made in this window; on a **bearish** day, the **high**. That's Power of 3 at the daily scale: the London session frequently does the manipulation that the rest of the day reverses.

So when you sit down for New York, the first question is: did London already make the day's high or low? If it did, and it fits your bias, the New York session is about joining the move, not hunting for a new reversal.

**Displacement means moving away**

On the 2-minute EUR/USD chart there's a very clean gap after the liquidity sweep, and price breaks a short-term low. But which short-term low counts?

Not the first one. The gap forms when a green 1-minute candle closes, and the very next candle **opens right at the low** and sits there. Price **hasn't moved away**: there's no displacement yet, nothing energetic. A gap only counts once price **moves away** from it.

Then price breaks the **next** short-term low: that's the shift. **Wait** (don't chase) for the retrace into the gap within the kill zone. The entry: a limit at the candle high (1.09244), the stop above the high (1.09365), with about 5 pips of drawdown.

**Risk in percent**  _(worked example: `sizingCalc`)_

Look at how much money is in the account and multiply by **1%**. That's the **maximum** you should risk on a trade. While you're learning, **0.5% or 0.25%** is better.

Think in **percent**, not dollars:

- A fixed percentage shrinks your risk automatically when the account shrinks, and grows it when the account grows.
- Dollar thinking ("I'll risk $200") ignores what the account can absorb.

The stop distance comes from the setup, the risk in percent comes from your rules, and together they decide the position size. The setup never decides how much you risk.

**Targets**

On the 5-minute, the first target is the **equilibrium**: the 50% of the leg from swing low to swing high. For a full day, the **final** target is the **gap** below.

Taking a partial at equilibrium does two jobs: it banks something at a likely turning point, and it lets you hold the rest calmly toward the imbalance. The final target isn't arbitrary either: an unfilled gap is one of the two things price is drawn to.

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

When money pours into the **dollar** (a flight to quality), it tends to come **out of** foreign currencies, stock indices and most other assets. That's **risk-off**: generally every other asset class starts to decline. A falling dollar is the opposite: **risk-on**.

So the dollar and **ES** tend to move **inversely**. In the example, as the dollar went up, ES went down.

Use it as a cross-check. If you're bearish on the indices, a bullish dollar supports you. If the dollar is falling while you're trying to sell ES, one of the two pictures is wrong, and it's worth asking which before you trade.

**Seasonals**

**May** tends to bring a **seasonal decline** in stock indices. So entering May, ICT was looking for signatures that warrant downward pressure, and for price reaching toward the **relative equal lows** on the daily ES chart: the sell-side.

The daily ES picture: price fills a gap, then draws toward the daily sell-side. Above sits a **bearish daily order block**, with its levels: the **low**, the **open**, the **mean threshold** (50%) and the **high** (least likely).

Seasonals are a tendency, not a rule. They tell you which way to lean when the daily chart agrees; they don't override it.

**Which open, which session**

Two opening prices, two jobs:

- **Midnight open**: frames the **daily Power of 3** and the **London session** (2:00 to 5:00 AM). Bearish: look for a rally **above** it in London. Bullish: a decline below it.
- **8:30 open**: frames Power of 3 for the **New York session** (8:30 to 11:00 AM).

When you wake up, look at what happened overnight: did London create the scenario you'd have traded? If you're bearish, it rallied above midnight and then declined, and you're below midnight around 7:00 AM, you have an edge: price is likely to make another little rally, ideally above the 8:30 open, to sell into.

Set TradingView to **New York time**, and daylight-saving changes stop mattering.

**When the Judas never comes**  _(worked example: `openingPriceMC`)_

On this day, ICT wanted a Judas rally of 15 to 20 points above the midnight open. It **didn't come**. He's open about it: his analysis expected something that didn't happen.

Bearish for the day, so:

- Did price rally above the **midnight open**? **No.**
- Did it rally above the **8:30 open**? **No.**

That's **extremely bearish**: price can't even reach a short-term premium above the opening price at the key times. The market is **too heavy** to give you a rally to sell into.

It feels frustrating, as if the market changed the rules. It happens a lot, and it's nothing to worry about. The mirror exists too: a market too bullish to drop below its open.

**London open setup**  _(worked example: `twoFvgMC`)_

The only really sound entry of the day came at the **London open**:

- a **market structure shift** below a short-term low,
- **displacement**,
- a **gap**, and
- a **bearish order block**.

There's also an imbalance **above** the gap that price may spike into. That's fine: your entry is still on the **lower** gap, with a stop that allows the market to trade up into the upper one.

You may not like that much risk, or your account may not allow the trade at all. That's part of the game: some setups are simply too wide for you, and passing on them is correct.

**The 9:30 whipsaw**

The usual model on the **5-minute** after 8:30: look left for a short-term high, rally up to it, run the stops, then break down with displacement, trade back into the imbalance and sell off. On this day that model **doesn't exist** on the 5-minute chart.

Then the **9:30** open brings its initial volatility. It can **whipsaw**, up and down in a small or large range, clearing **both** sides of liquidity. Then the real move for the day unfolds. Wait for it.

Two management habits from the episode: ICT holds trades about **90 minutes to 2 hours** at most, with no overnight or weekend holds, and if you have to **leave the screen**, close the position. Note too that **lunch** (noon) often creates an important high or low.

**Joining a heavy market**

On the 3-minute, a bearish order block gives more insight: it's **too heavy**, not likely to rally, so there's no reason to look long. Start looking for reasons to get **short**, any time there's an imbalance, while price is still above the daily **relative equal lows**. That's the heavy market's objective, and price is gravitating toward it.

In a heavy market, **drop the requirement** for a rally above the open. Use the **small gaps** that form in sync with the move already in motion. It takes some courage. The alternative is to do nothing and simply tape-read.

What not to do: buy because it looks "**oversold**" on an indicator. ICT says he blew accounts doing exactly that.

**Permission to be human**

You **will** miss big moves. Days like this one, when the expected Judas swing never comes, are exactly when it happens. Give yourself **permission to be human**.

Two practical rules:

- **Don't trail your stop just because price moved.** You need **time and price** behind you first: price has to have travelled, and enough time has to have passed for the move to be real.
- Missing a move doesn't mean the model failed. It means the market didn't offer the entry you were waiting for, and you chose not to invent one.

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

**The hard part is the draw**

ICT's point at the start: deciding **which order block or entry** to use is the **easiest** part. The hard part is knowing **where price is drawing to**. That comes from study and tape reading, not from a pattern.

On TradingView he marks the draw with the **magnet/bullseye** icon, so it's always in view.

And on gaps: **wicks beyond** the gap are fine. When the **bodies hold inside** the imbalance, the algorithm is respecting it. A gap that coincides with another imbalance is a stronger combination.

**The model, fractal**

On the **15-minute** at the open, run the checklist:

- Did it **take a high** out? Yes: the short-term high broke at the open.
- Did it **break below a low**? Yes.
- Was there **displacement**? Yes, it was energetic.
- Did it **trade back up into** the gap? Yes.

So you can be a seller and get in sync with the run down to the **relative equal lows**, the daily target.

The same sequence repeats on the **5-minute** and the **1-minute**: a short-term low breaks on displacement, price returns to the gap, you sell. One idea, many timeframes: that's what fractal means here. On NQ it shows in structure too: the highest high is a **long-term high**, the next lower high an **intermediate-term high**, and a short-term high inside that structure is predisposed to **fail**.

**Premium by liquidity**  _(worked example: `pdMC`)_

A simpler way to see premium and discount:

- **Any time price trades above an old high**, it's in a short-term **premium**. Why? Because it's going into liquidity.
- **Any time it trades below an old low**, it's in a **discount**.

In the example, price traded **above the 8:30 open** and **above an old high**: premium on both counts. That's Power of 3 in effect. Smart money sells short into those buy stops and rides the move down, then **offloads the shorts** into the sell stops below the relative equal lows.

But a premium can **stay** a premium, the way an overbought market can stay overbought. The narrative decides whether the premium is a sell.

**Narrative over structure**

Down at the relative equal lows, a lot of retail traders want to **short the break** of the lows. Breakout and trend-following systems flood the market with **sell orders at market**: the perfect counterparty for smart money that's short from above and wants to buy back lower.

**Market structure isn't the answer.** It helps you **frame** the idea, but the idea must be in alignment with the present **narrative**.

Narrative means: **why** should the market go where you think, **on this particular day**? Based on:

- the **climate** (the bigger picture),
- the **economic calendar** events,
- the **volatility** on offer for that session.

**Where the stop goes**

Stop placement for the short:

- **Minimum**: above the candle that **creates the gap** (candle 1 or candle 2's high).
- **Conservative**: above the **swing high**.

In a **volatile** market the stop has to be **wider**, and that means you **size down**, to micros if necessary. Keeping full size with a wider stop, or squeezing a tight stop into a wild market, is gambling.

The stop goes where the idea is wrong; the size is what you adjust to keep the money at risk the same.

**Valid short checklist**

On the **1-minute**:

- Is a **short-term low broken**? Yes.
- Was there **displacement**? Yes.
- Does the market come back **up into the gap**? Yes.
- Is it **above the opening price**? Yes.

**That's enough for a valid short entry.** You don't need more confirmation than this.

Later, after **1:30 PM**, there's usually some kind of **retracement higher** on a bearish day (lower on a bullish day). In the example, price retraces above **relative equal highs** into an imbalance: another chance to go short toward the daily draw.

**Two gaps, one stop**  _(worked example: `twoFvgMC`)_

On the Nasdaq 5-minute: price runs buy stops and breaks a short-term low with strong displacement, leaving **two gaps**. You can enter on the **first** (lower) one, but the **stop** has to allow for a stab up into the **higher** one.

Which gaps count? The ones sitting in a **premium**, above equilibrium and in the **OTE** of the displacement range. That's why a big gap outside that area isn't marked.

Then refine: take the 5-minute **order block** down to the **1-minute** and get in at about its **50%** level. And the model repeats inside it again: a short-term low breaks on displacement, price trades back up into the gap and the bottom of the bearish order block, and you short.

**Executions**

How the NQ trade was actually executed:

- The 5-minute bearish order block was **refined** on the 1-minute, with entries near its **midpoint**, the mean threshold.
- Size was **pyramided 3 → 2 → 1** contracts, **biggest first**.
- The last contract took about **4.5 handles** of heat: trivial.
- The exit went **just above** the target level. Don't demand the exact level; take it slightly early.

ICT calls this a "market maker sell model", a term for long-time students, and notes that **close-proximity entries** like these are what his statements show.

**SMT**  _(worked example: `smtMC`)_

Bearish, expecting lower prices. On the 5-minute, **ES**'s rally after 8:30 makes a **lower** high than its high around 2:30 AM. **NQ**'s rally makes a **higher** high.

That's a willingness to **crack the correlation**. NQ making a new high while ES doesn't says NQ is doing a **stop run**, and ES is showing **real weakness**. It's like an x-ray of real accumulation and distribution: that higher high on NQ is **distribution**.

To see it in TradingView, add a **compare** pane with the other index, and set the price source to **high** when you're looking for bearish SMT.

**Bodies for fibs**

Anchor fibs on the **bodies**: the lowest and highest **open or close** of the swing. Why? The bodies hold the **bulk of the volume**; the wicks are stop runs. You want the heart of the matter.

ICT's fib settings:

- **0**, **0.5** (equilibrium), **0.62**, **0.705**, **0.79** (the OTE zone), **1**.
- Projections: **−0.5, −1, −1.5, −2, −2.5**, out to −4 (standard deviations).

For OTE he anchors on the bodies too. OTE **plus a gap** is what makes an entry optimal. And the **−1** projection is a profit-taking area below the low.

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

The FOMC statement comes out at **2:00 PM** New York. Like the NFP report in the morning, it brings a **knee-jerk** sequence:

1. an **initial leg**,
2. **another leg**,
3. a **fake-out leg**,
4. and only **then** the real setup.

In this live session, those first legs finish around **2:30 PM**. Everything before that is noise to step around, not a setup to trade.

So on FOMC days, either be **done in the morning** (as in Episode 15) or, if you're studying the afternoon, let the sequence play out before you even look for the model.

**Sweep or run**  _(worked example: `sweepOrRun`)_

Two words ICT uses precisely:

- A **sweep**: price trades **just beyond** a high or low, then comes **back** into the range. The stops are taken, but the level holds as a turning point.
- A **run**: price goes **right through** the level and **doesn't look back**. That's expansion, and the level was just fuel.

The difference matters for what you do next. After a sweep, look for the reversal: the shift and the gap back the other way. After a run, the level is behind you, so look for continuation. In the example, the plan is to go short in the gap zone, targeting the recent low and then the "checkered flag" area.

**Wicks on FOMC days**

For the target projection, anchor the fib from the **2:00 PM high** to the **low after 2:30**, and project from there.

Which end of the candles? In normal conditions ICT anchors fibs on the **bodies** (the highest and lowest open or close), because the bodies carry the volume and the wicks are stop runs. On **high-volatility events** like FOMC he uses the **wick extremes** instead: the wicks are part of the move the algorithm is measuring.

(Some study notes say bodies here; in the video he uses the wicks.)

**Eight setups**

The "**checkered flag**" is where the bears' race ends: a **gap below the 50%** of the range, the expected low. From there, price rallies to run **Tuesday's high**. On the way up, the **down-close candles support** the rally: institutional order flow again.

In this one session ICT counts **eight** possible trades. Can you spot them? Each could be **someone's unique model**: different traders specialise in different parts of the same move.

But for a beginner, FOMC and NFP are **extremely risky**. **Study them, don't trade them.** Replay sessions like this one and mark the eight setups yourself; that's the value of the episode.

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

ICT is direct about where you are: the **discovery** stage. That means **backtesting**, not even demo trading yet.

Two things he wants understood:

- When he says "**watch this**" or "study this", it **isn't trade advice**. Every button you push is your own responsibility; take accountability for it.
- Write down a promise: ***I will endure losses.*** Every trade starts as a small loss anyway, after the commission and spread. Losses are part of the job, not a sign that something's broken.

Use this stage to learn the model so well that you can spot it, and spot its absence, on any chart you open.

**When the model does not form**  _(worked example: `validSetupMC`)_

**NQ, the Thursday before NFP.** The NFP Friday can be messy and unpredictable, so the plan was for Thursday: run the **relative equal highs** above, then form the model.

What happened: ahead of 9:30 price dropped, getting traders to think it would go lower. A **gap below** was the point of interest, an area that might give a setup. At 9:30 price dropped into it. The checklist:

- Traded beneath an old low to capture sell stops? **Yes.**
- **Displacement back above** those old lows? **No.**

No displacement, so no gap, so **no trade**. A valid model is as useful for keeping you **out** of bad trades as for getting you in.

**The trigger**  _(worked example: `setupMC`)_

How a setup forms, bearish version:

1. Price **runs through relative equal highs**.
2. Immediately find the **nearest short-term low**. That's the **trigger**.
3. There's **no setup until that low breaks with strong displacement**.
4. That displacement leg is the **foundation**: look for the **gap inside it**.
5. Short when price returns to the gap.

ICT says you should be able to draw this on a **napkin**. If you can't sketch it from memory, keep studying before you trade it. The mirror for longs: a run through relative equal lows, with the nearest short-term high as the trigger.

**Two ways a setup starts**  _(worked example: `twoStrategiesMC`)_

The model has exactly **two entry strategies**:

1. A run through **relative equal highs** (or lows, for a long): the liquidity strategy above.
2. Price trades **up into an old higher-timeframe gap** above (bearish), anywhere inside it. Treat that gap **like the liquidity level**.

Either way, what follows is the same: wait for the **short-term low to be taken with displacement**, find the **gap** in that leg, and short the return to it. Longs are the mirror: a run through relative equal lows, or a drop into an old gap below.

In ICT's words, those are the two entry strategies for this model. Everything else in the mentorship is context for them.

**No setup, no loss**

If there's **no setup**, there's **no losing trade**. That's a result in itself.

Missing a move feels like a loss too, especially when you can see afterwards that you'd have been right. But **don't live in your losses**, real or imagined. Condition yourself to treat "no setup" as a normal, healthy outcome.

The days the model doesn't form are when undisciplined traders do the most damage: they've done the analysis, they want a reward for it, and they take whatever is in front of them. Your reward on those days is the money you still have.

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

The bearish **order block** on the daily: price **shouldn't trade above its high**, the level least likely to be traded through. The targets are the **gaps below** and, finally, the **sell-side**. The model works the same way in forex.

Why so confident about the direction? It's **May**. **Seasonal tendencies** are times of year when certain asset classes usually (not always) swing a particular way. From about the **last week of April into May**, the stock indices (ES, NQ, the Dow and the Russell) tend to be **weak**.

ICT's analogy: snow is unlikely on the Fourth of July in Maryland. Not impossible, just unlikely. A seasonal is a lean, not a guarantee.

**Who needs to buy back?**

What took place at the highs: smart money **sold to the buy stops** above the relative equal highs. Now it's sitting on a **net short** position.

How does it get out? It has to **buy back**. And to be sure of buying from lower-priced sellers, it needs **sell orders** below: the **sell stops** under the relative equal lows, including those of large funds.

So the buy-side run and the sell-side target are two halves of one trade: sell high to the buy stops, buy back low from the sell stops. The liquidity below isn't the target of any retail idea. Nobody expects it to be taken, except smart money.

**Rebalancing yesterday**

Once price takes out old lows like this, what can it do? On the daily there's **no gap** in the prior three days. And **Monday's candle** opened, extended down and **closed near its low** on a large-range day.

What to do with that? **Go back to the previous day's low** (Friday's). If the next day opens up, it's still below the daily relative equal lows and the swing low to the left: a **deep discount**. A rally back to Friday's low **rebalances** Monday's whole range. That's the Judas swing, and then the decline continues.

Retail calls a day like that mixed or indecisive. It isn't: it's a logical move on the daily timeframe. ICT credits the habit of studying the **last three days' opens, highs, lows and closes** to his early teaching on BabyPips around 2010.

**Order of liquidity**  _(worked example: `orderOfLiquidityMC`)_

In a bearish bias, the market goes up into a **premium** for a reason: to **run an old high or highs**, taking the buy-side so smart money can sell to those buy stops, then seek cheaper sell-side liquidity. Premium first, then discount.

So the **order** matters:

- **Bearish**: the **buy-side runs first** (at 9:30 in the example, up into the prior day's low), and only **then** is the sell-side targeted.
- If price had taken the **low first** and **then** run up, that would **not** be bearish.

That one detail, which side gets taken first, is often the difference between a Judas swing to sell and a genuine reversal to stay away from.

**The framework**

The 15-minute plan, with a bearish daily bias:

- Look for **relative equal highs**.
- At **8:30** the news embargo lifts and the algorithm can start **seeking liquidity**: the highs to run. It may wait until **9:30**, as it did here.
- How far can it go? **Friday's low**.
- A Power of 3 **Judas swing** up? Yes.

On a bearish day, the **8:30 to 9:30** hour is when you expect a run higher to set up shorts. The short can form inside that hour, or the hour can provide the leg that later frames the trade. On the 15-minute the move doesn't look like much, but on the daily it rebalances a big down day. And a **doji** daily candle can hide a full Power of 3 inside the day.

**The hard premium rule**  _(worked example: `premiumFilterMC`)_

Take the **displacement leg** on the 5-minute and fib it, **high to low**. Then strip the timeframes down, **5 → 4 → 3 → 2 → 1**, until you find a gap.

In the example:

- **4-minute**: a gap, but it's **in a discount**, below 50% of the leg. **Not valid**: you only short in a premium.
- **3-minute**: no gap.
- **2-minute**: a gap, in the premium. That's the one.

The rule is hard: only **sell in a premium** (at or above the leg's 50%). A gap below equilibrium is **not** a short entry, even if it's the only gap you can find. For longs, the mirror: only **buy in a discount**.

**The stop**  _(worked example: `stopRuleCalc`)_

When you open the trade, the stop goes **1 to 2 ticks above the high of the candle that creates the gap**. The conservative alternative is above the **swing high**; if that's too far for your account, trade **micros** ($5 a point on MES versus $50 on ES) rather than shrinking the stop. Underfunded accounts (a $100 account, say) are set up to fail.

When do you **move** the stop? Not by trailing it tight. Wait for a **larger shift in structure**: when the next short-term low is taken out, move the stop down above the new swing.

Why there? Price has already broken down. If it breaks that low and comes all the way back to your stop, you're probably wrong, or it's going to consolidate in ugly conditions anyway. Either way, being stopped there is acceptable.

**The simplest model**

A few closing points from the episode:

- The **fair value gap** is the focus because it's the easiest thing for a brand-new trader to see. Order blocks are taught in more depth elsewhere.
- This is ICT's **simplest** model, one of twelve. You don't need breakers, mitigation blocks or other arrays to trade it.
- The **Asia session** suits the yen, Australian and New Zealand dollar pairs, which move more then (use 1 to 5-minute charts). The algorithm's day starts at **midnight New York**, not in Wellington.
- A limit order filling during **lunch** is fine; ideally, delivery into the target comes near noon.

His suggested route: **3 months of backtesting**, then **2 to 3 months of forward testing**, about six months in all. The result is your model.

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

A tape-reading exercise: a long **against the daily bias**.

- The **relative equal lows** below get taken: sell-side liquidity.
- Price dips into a **fair value gap**.
- The target is the **intraday buy-side** above, where the **bulk of the position** comes off.
- The best case is the **high of the day**, but the trade doesn't need it.

A counter-bias trade like this aims at a closer target than a trade with the bias. You're not betting the daily trend has changed, only that the intraday sell-side has done its job for now.

**Signs it is a long**

What tips the long, read from the tape:

- Retail sees a "**bear flag**" forming, which makes the stops around it the target.
- Price makes **three drives lower** and takes **yesterday's low**, but there's **no follow-through**. Sell stops were taken and nothing came of it.
- Then a big displacement candle up, which ICT calls a "**caffeine bar**".

Who's on the wrong side? Traders shorting the **rebalanced 8:30 imbalances**: they're the ones targeted as price turns up. Each of these signs alone means little. Together, after the sell-side has gone, they make the case.

**Adding and managing**  _(worked example: `pyramidMC`)_

**Pyramid** on the way up: add on the **bullish order block**, using the **uppermost opening price** of the down-close candles. Price may only touch it with a **wick**, so don't place the add too deep.

Managing the trade:

1. The stop starts **under the low**, inside the **lower end of the gap**.
2. After the expansion, move it to **breakeven**.
3. Take **4 of the 6** contracts off **above the buy-side**.
4. The rest stays on a **trail** and is eventually stopped out.

That's a common shape for these trades: most of the money comes from the planned target, and the runner is a free option on more.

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

On the **NQ daily**, price is drawn toward the **relative equal highs** at 12,553. You look on the lower timeframes for a setup that lets you take part in the expansion up there.

But you **don't need price to get there** to make money. The draw sets the direction; the trade only has to capture part of the journey. A setup that takes you halfway to the target is still a good trade.

That changes how you manage it too: take profits at sensible points on the way (in a premium, at intraday liquidity) instead of holding everything for a level that may not be reached today.

**Manipulation at 9:30**

The day, step by step:

- **15-minute**: at **9:30**, a manipulation move down takes out the **overnight London low**, then price rallies.
- **5-minute**: the New York session makes the **low of the day** (the Judas swing), taking the sell-side under the relative equal lows. Then it rallies to a high around **12:10**; lunch usually creates a retracement or consolidation of some sort.
- Price then **retraces lower**.
- At **1:30** the algorithm starts **seeking liquidity** again.

If the day is going to continue higher, what is it likely to do first? Seek **sell-side in a discount**: below the equilibrium of the morning's low-to-high range.

**Why counter-trend here**

The daily trend has been **down for a long time**. So why look for a long?

- It's **Friday**. Most people will want out of their positions before the weekend, so the algorithm starts **squeezing** them to get positions squared before the close.
- That makes a **retracement** higher likely, counter to the higher timeframe.
- So a displacement up is a **shift in structure** on a day that's likely bullish, even though the bigger trend is down.

A counter-trend idea needs a reason specific to the day. "It's gone down a lot" isn't one; Friday position squaring after a long decline is.

**The 2-minute entry**  _(worked example: `partialsMC`)_

Top-down **4 → 3 → 2 minutes**. On the **2-minute**, around **2:05 to 2:25 PM**:

- The **down-close candles** before the displacement are the **order block**.
- A **shift** in structure creates a **gap**: an imbalance.
- Price retraces down into it, in a **discount**, and you go **long**.

Then the algorithm keeps pricing higher and higher. The buy-side rests above, the day is bullish, and the logic is delivered. Take the **first partial at the halfway point** of the range, because once price is in a **premium** you want to take some profit. Scale the rest out above halfway.

**Highest probability**

Notice that the market created this counter-trend idea using the **same gap principle**. The model doesn't change; only the context does.

Still, if you want the **highest probability**, trade **in sync with the early session move**, using the principles of the 8:30 to 9:30 window. Counter-trend ideas suit **contrarian personalities**. That's allowed, but it's a choice, not the default. And don't place trades from your **phone**.

**Annotate positively**

ICT ends on how you write up your study charts. Use **positive self-talk** in the annotations: write what you saw and how you'd take it, as if you'd seen it coming.

The reason is your **reticular activating system**, the brain's filter for what you notice. His analogy: decide to buy a particular car and suddenly you see it everywhere. Positive, specific annotations train your eye to spot the setup the same way.

Over many charts it builds a kind of **pseudo-experience**: you've "seen" the setup play out dozens of times before you ever risk money on it.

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

Episode 28 is a short, **silent** chart study, about two and a half minutes of **ES and NQ on the 1-minute**. ICT posts it as homework: study it **before** Episode 29, where he reviews it.

What to look for:

- **SMT** between the two indices: ES is the stronger contract here, because it **doesn't make a new low** when NQ does.
- The step-by-step entry on the ES 1-minute: the sell-side grab, the shift, the gap.

Try to mark it yourself first. Then watch the review and compare: did you see the divergence, and would you have waited for the gap?

**A small-range day**

The day is **16 May 2022**, the day **before the Fed chair speaks**. Expect **low volatility** and a **small range**: the market tends to wait for the event.

It can be traded, but it takes more experience; as a learner, it's best to **sit it out**. The event day itself is the opposite: data at 8:30 (retail sales) plus a speech at 2:00 PM makes it **volatile** and unpredictable, and not one for learners either.

The bias is **bullish**, with the draw at the NQ relative equal highs, **12,553.25**. Even on a quiet day, the draw tells you which side you're interested in.

**No pattern, no short**  _(worked example: `premiumFilterMC`)_

Around **9:30**, the market takes out a **short-term high** and declines. Do you short it? **No**: it doesn't give you a pattern.

- There's **no qualifying gap** in the decline.
- A short gap **below the 50%** of the displacement leg wouldn't count anyway: shorts are only taken in a **premium**.
- And you're **bullish**. There was no interest in being short.

The market then forms some **relative equal lows** and starts to rally. That's what you were waiting for: a buying opportunity, built from the sell-side under those lows.

**SMT confirms the long**  _(worked example: `smtMC`)_

Watch ES and NQ on the 1-minute:

- NQ makes a **lower low** while ES makes a **higher low**: ES resists going lower.
- Price retraces higher.
- NQ comes back down and makes **another lower low**, but ES **won't go below its 10 AM low**.

That's a **divergence**, which ICT calls SMT ("smart money technique"). Its importance comes from context: you **already had a bullish bias**, and no short trades lined up with the model today. The divergence confirms the long you were already looking for; on its own it wouldn't be enough.

**Close-proximity entries**

The setup on ES: a **sell-side grab**, a **displacement up**, and a **market structure shift** with a **gap**. Being bullish, you don't expect price to go all the way back down to the sell-side on the left.

Notice how many times the gap **gave you a chance** to go long: around eight candles traded in or near it. If you miss the exact gap by a little and the target hasn't been reached, entering **close to it** is fine. That's a **close-proximity entry**. ICT also added on a **secondary gap** after another shift.

The ES long went in around **3,994.5 to 3,996.25** and exited at **4,022.5**, with under 2 handles of heat.

**Four market conditions**

The study notes add a summary from ICT's core content: price is always in **one of four conditions**.

1. **Consolidation**: the market maker holds price in a tight range while orders build on both sides.
2. **Expansion**: an impulse out of the range, toward whichever side has the most money to absorb.
3. **Retracement**: a pullback after the expansion, which can lead to another expansion.
4. **Reversal**: a turn after an expansion, followed by a retracement and perhaps consolidation again.

Every move starts from consolidation. You don't know which way it will break; you **wait for the expansion** for the clue. All you need to know is where price is now, where it came from, and where it's likely to go. When price moves too fast, it leaves gaps: levels where it wasn't delivered.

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

The **Fed chair** speaks at **2:00 PM**. Ahead of it, on the 1-minute:

1. A **Judas swing** up falls **one tick short** of the morning high (12,535.50).
2. Then price drops **below the relative equal lows**: the **lunch-hour lows**.
3. It falls right into an **imbalance**.

That whole move down is **manipulation** before the true move up. Two groups get taken out:

- **Longs who bought the flag break**: trapped.
- **Morning longs** trailing their stops below the relative equal lows: stopped out.

The market clears both before making the real move. Entries come right in the imbalance, or on the retracement to the order block.

**The rule**

ICT's rule from this episode: **when you expect the afternoon to continue higher, the lunch lows often get swept first**, and then price resumes upward. On a bearish day it's the mirror: the **lunch highs** get run before the move lower continues.

So if you're bullish and price **consolidates through lunch**: find the lunch lows, wait for them to be run out, then look for the long.

On the 5-minute, the relative equal highs above were telling retail "you can trust us, price won't come back up here". They looked too clean, which is exactly why they were the target.

**No model, no trade**  _(worked example: `validSetupMC`)_

Notice that the manipulation move down **had no model** in it: no qualifying gap for a short. So the model kept you out of shorting it.

That's fine. These algorithmic principles aren't likely to appear in moves that aren't going to deliver the way you're taught. The manipulation was never meant to be traded; it was meant to be **waited out**.

Once it was over, the real move up gave proper **longs** off the **order block** and the **gap**. The same rule (no gap, no trade) kept you out of the trap and pointed you at the real trade.

**The 3 PM push**

On the **15-minute**, price fell back into an **OTE** of the 15-minute dealing range, then rallied up to the **buy-side**. Around **3:00 PM** the algorithms **spool** price toward the liquidity above, and the draw at **12,553.25** was hit.

On the daily, the bias was **bullish**, aiming for the relative equal highs. The afternoon simply delivered it.

The sequence to remember for Fed days: a fake move into the event, the lunch lows swept, a real move afterward. As a learner, study it rather than trade it. Once you're experienced, wait for the model after the sweep, not during it.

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

ICT describes the roles: he's the **scout**, pointing at the liquidity. Here that's the **16 May low**. You're the **sniper**: you find the entry. There are no trade calls and no spoon-feeding.

On the daily and hourly, attention should have been on that **16 May low being taken out**. That's the draw, and the whole lesson is about joining the move toward it.

The point of the roles: you'll never have someone else's entry anyway. If you can't find an entry yourself from the draw, the scout's work is no use to you, so practise exactly that step.

**Not only at the open**

You don't have to catch the move **at the open**. You can use a **gap later in the session** to get involved with a move toward the draw.

That matters if you can't be at the screen at 8:30 or 9:30. As long as the draw is still ahead and price offers a gap in the right direction, inside a sensible time window, the trade is still there.

**The entry**  _(worked example: `entryMenuMC`)_

Top-down:

- **15-minute**: the **bearish order block** (the up-close candle before the drop) gets hit. That's the area.
- **5-minute**: a **gap**, which price overshoots a little; that's volatility, and it's allowed. The stop goes above the high.
- **2-minute**: fine-tune. A **three-candle swing high** forms. Once the candle to its right **closes**, get short.

Why trust it? There's been a gap, price went through the gap, there's a **bearish swing high**, and you're looking for a run below the 16 May lows. The stop goes **just above the swing high**: everything about this entry reduces the risk.

**Managing the short**

After the entry, price **breaks aggressively**. In high volatility, ICT **moves the stop** sooner: that's money management, not a change of opinion.

- Take a **partial** at the **first objective**.
- Leave a **limit order** at the **prior low**, the 16 May low, for the rest.
- Expect **lunch consolidation**. If you're still in the trade going into lunch, have your stops in place.

The plan is set before the volatility arrives. During the move you're executing it, not making new decisions.

**Lunch plays**

On a bearish day, the lunch hour can set up its own plays:

1. Look for the **lunch-time high** to be taken out: the buy-side above the consolidation. Price takes it and runs right into a **gap**, a short for the next move down.
2. Shortly after, another one: price **consolidates**, takes out the stops, and runs into a **gap in the OTE**.

This is the lunch-sweep logic of Episode 30, mirrored for a bearish day. Earlier lessons said no new trades from 12:00 to 1:00 while you're learning, so study these first; take them only when the timing fits your own rules.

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

An **outside day** makes a **higher high and a lower low** than the day before: it engulfs the previous day's whole range. In the ES example there was a **down-close outside day** a couple of days earlier, and price then **fell just short of running the old low** below it.

When that happens, the next day **tends to be choppy**. The market didn't reach the obvious liquidity, so there's no clean draw for the next day to deliver toward.

And once price trades back into the **middle of the range**, the odds statistically move to about **50/50**: it's as likely to go up as down. Trade only what the **current dealing range** gives you. This kind of back-and-forth day is an easy one to fall victim to.

**The consolidation day**  _(worked example: `consolidationDayMC`)_

The profile: the market starts trading, creates an **initial range**, and **stays in that range until the afternoon**.

On the 5-minute example, price dips below a short-term low (3,872.25) without taking the lower one (3,855), then rallies toward the **relative equal highs** at 3,933.25. The market is using the run up to take buy stops and to convince people it's going higher, building liquidity below the higher lows.

Then **3:00 to 4:00 PM** sets the tone for **market-on-close** orders. Many times in that hour the algorithm goes **outside the bounds** of the day's range, running one side, then returns toward the **middle of the day's range**. On this day it ranged between the 9:30 open and the high of the day.

**The 3 PM setup**

ICT drew **vertical lines at 3:00 and 4:00 PM** in advance. If you're trading a run above buy-side and a pullback into the range, it has to be specific in **time**: here, that hour.

What happened: price rallied before 3:00, up for the buy-side. Traders saw a **breakout**. Price ran above all the buy stops shorts had placed, and those stops became a rushing wave of **willing buyers at market**. On a consolidation day at 3 PM, that's what smart money sells into.

On the 1-minute:

- A shift, breaking a swing low? **Yes.**
- A **gap**? **Yes.**
- Price trades back into it? **Yes.**

Short, and price works lower, back toward the **middle of the range**.

**Chopped up? Wait**

If you're caught up in a day like this and being **chopped up** without knowing what's happening: **wait until 3:00 PM**.

Why it helps:

- Chop is the market building liquidity on both sides of the range. Trading inside it means paying on both sides.
- The 3 to 4 PM hour often brings the **one clean move** of the day: a run outside the range and back to its middle.
- Waiting turns a frustrating day into one setup with a clear target.

If no setup forms at 3 PM either, the day simply wasn't one for trading. Recognise the consolidation day early, so you stop forcing the morning.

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

On the daily, ES had run below the **12 May low**. On the hourly, price bounced off a gap and made a strong move down, sweeping sell-side.

On the 15-minute, ICT wanted the **3,915** level broken before placing **any** trade. Why? Everything above it was just **consolidation**. He didn't want to catch a break below some minor short-term low and then watch price run over the relative equal highs instead.

The logic: price would reach for the **3,855** level only if it first broke below 3,915 and then left a **gap**. Then you look for the next sell-side level to break, with another gap to get in for the move lower. In volatile markets, avoid ultra-aggressive entries on breaks of minor lows. Wait until you **know** price wants to go down.

**Not support turned resistance**  _(worked example: `fvgFillMC`)_

On the 5-minute, the shorts came from **gaps**:

- a gap that price rallies into a couple of times, then breaks lower;
- another gap that gets traded into, then sells off.

Notice where they form: **at the levels on the chart**, the old lows where sell-side was resting. You're using the gap that forms **after a run below** each low. These showed on the 5-minute; the 15-minute didn't show them.

Think of it as "**support broken, return into the gap**". Don't think "the old low, broken, now acts as resistance": that's not the logic. **If the gap doesn't exist, don't trust the level.** The levels matter because of liquidity and imbalance, not support and resistance.

**When price is in a hurry**  _(worked example: `premiumFilterMC`)_

Usually you measure the **displacement leg** and wait for price to come back into a **premium** before shorting. Here, you don't expect it to reach the 15-minute premium: it's in a **hurry** to get below 3,855 for the week.

So measure the **1-minute** displacement leg instead. There's a gap at its equilibrium to base the entry on, price trades into the premium **of that leg**, and that's where you enter. The premium rule still holds; it's applied to the leg price is actually respecting.

Later, price makes a small drop back into a gap **after 3:00 PM**, and the market sends it into an **algorithmic spool**, running aggressively into the close. Earlier in the afternoon, a 1:30 retrace into a premium imbalance is another chance.

**Then the long**

The short and the long can come from the same plan:

1. **Short** down to the **sell-side** draw (below 3,855).
2. Then go **long** off the **sell-side liquidity sweep**.
3. Target the **gap in the premium** of that range.

That's the model working both ways: once the draw is reached, the liquidity that was the short's target becomes the long's starting point.

ICT also mentions his son's live account rising about 300% in three weeks. He's clear that's atypical and used high leverage; it isn't a promise of what to expect.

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

Index futures **reopen on Sunday at 6:00 PM** New York. The gap between **Friday's close** and **Sunday's open** is the **Sunday opening gap**.

Plot it across the **entire week**. Many times there's a lot of **valuation around that gap**: price keeps coming back to it, and it acts as **dynamic support or resistance**.

- Above the gap, it tends to act as **support**.
- Below it, as **resistance**.

It matters most in weeks that **consolidate**, or **FOMC weeks**, when price spends days going back and forth. And gaps with missing data, like this one, tend to get **filled**: price is drawn into them.

**Delivery around it**

The ES 15-minute: a **morning sell-off fills the Sunday gap** and taps the top of a 15-minute gap, then reverses toward the buy-side target at **3,938.5**, which is also a gap. The 5-minute shows **perfect delivery**: one gap's candle low at 3,926.75 matched a later candle's high exactly.

Then a **typical lunch-hour retracement**, all the way back to the opening range. Price breaks under a short-term low and rebalances **inside the old Sunday gap**, which acts as resistance. It trades down into an order block, **accumulates**, rallies back above the gap, retests it, and rallies again. Finally a 5-minute gap lines up with a 15-minute bullish order block, and price runs to the final target at **3,952.75**.

If price trades down from a swing high **into the Sunday gap**, look for it to run **above that high**. The morning was sloppy; the afternoon was cleaner.

**Measure the right leg**  _(worked example: `rangePickMC`)_

A common fib mistake. On the daily there's a bearish order block, with a high just below it, and you're looking for **longs**. So which leg do you measure?

- **For longs**: measure the **impulse leg up**, low to high, and buy at or below its **50%** (the discount), or in a gap there.
- **For shorts**: measure the leg **down**, high to low, and sell at or above its 50%.

**Don't** draw the fib on the leg down and then look to short its premium when you're looking for longs. Look for **impulsive price swings in the direction you're trying to trade**.

On the 15-minute: if price goes back above the Sunday gap area, it probably means a deeper run on the daily.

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

On the ES daily, the initial draw is an **imbalance** and a bearish daily **order block** above. On an order block, the **sensitive** levels to watch are:

- its **low**,
- its **open**,
- its **mean threshold** (the 50%).

Here the **mean threshold was taken**. When you're bullish, price trading into the mean threshold of an up-close (bearish) order block bodes well for **continuation through it**, toward the short-term high above.

On the 15-minute, the relative equal highs were still untouched, with the low of the daily order block just above them. The draw is clear; now you need an entry.

**Pick the most recent leg**  _(worked example: `rangePickMC`)_

On the 5-minute, notice how the legs were delivered:

- The leg **down** came in **one single pass**.
- The leg **up** that followed came in **two stages**.

Because the move up came in two stages, use the **most recent** stage as your **dealing range**: from the most recent short-term low to the short-term high. Run a fib on it and **wait for price to drop into its discount**.

That's what happened: the market rallies from a gap, drops into a newly formed gap at **8:30**, then drops back in and **explodes up at 9:30**. A small Judas at midnight had already made the low of the day.

**SMT**  _(worked example: `smtMC`)_

An SMT setup at the open. When you're bullish, plot the comparison on the **low** (TradingView compare, price source **low**).

- **NQ** makes a **lower low**.
- **ES** makes a **higher low**.

NQ is **taking liquidity**; ES is **accumulating**. The NQ move is a stop-out, and the ES accumulation of longs is the tell that price is going higher: it's being compressed, getting ready to explode.

The two usually move in tandem, but around **8:30, 9:30** and news they can diverge. **With a bias, that's helpful.** Without one, you'll keep seeing what looks like divergence, only for it to disappear as the two move together again.

**Don't short into support**

On the hourly, the whole move down has been **rebalanced**, so the draw is most likely the hourly buy-side. In the middle of the chart, price forms a low, rallies, comes back into a gap in a **discount**, and rallies again. The same pattern repeats **two more times**.

Why not short and expect price to drop straight through all that? It would be a **high-resistance liquidity run**, unlikely to pan out.

- The **down-close candles** keep supporting price: the underlying order flow is bullish.
- There are **many ranges** to break through, and that takes **intent**, not "selling pressure".
- The intent is to send price **higher** on the daily: it's going up to keep going up, **not up to go down**.

**Framework and bias** are what keep you from shorting here.

**Early run → SMT at 9:30**

Price gave a strong run **before or at about 7:00 AM**. What does that mean for the session?

- Probably a **deep retracement** before the next leg.
- To set up that next leg, the market will likely need a **crack in correlation**: an SMT divergence.
- It usually shows up around **9:30**.

So after an early run, your first thought is: wait for the retracement, and **look for SMT at 9:30**. Don't chase the 7:00 move; let the market retrace and show you the divergence.

**Holiday weekends**

Before a holiday weekend (in the episode, Memorial Day), expect the **Friday afternoon** to be **light volume**, what ICT calls "gambler's volume". Moves in thin conditions are less reliable.

- Don't take setups seriously in that thin Friday afternoon.
- **Don't trade the holiday itself.**

A holiday is a natural time to step away, review the week and rest. The model needs real participation; without it you're trading noise.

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

On the hourly, the market drops into a **discount**: below the **equilibrium** of the hourly dealing range (swing low to swing high), and into a **gap**. That's an **oversold** condition, and you didn't need an indicator to see it.

This is how the model replaces oscillators. Premium and discount are measured on the range price is actually trading, and the gap tells you where price may react. "Oversold" on an indicator says nothing about where the liquidity is; a discount gap in a known range does.

A practical note from the episode: the June contract rolls to September (**U**) around the **second week of June**.

**The 5-minute long**

On the **5-minute**: a **shift** in structure, **displacement**, a **gap**, then price moves down into the gap. The gap sits in a **discount** of the displacement range, so you go long there, aiming for the **high of the day**.

The trade: long at **4,120** with 5 contracts, stop below the swing low. A partial of 3 at **4,139.25**, the final 2 at **4,143.75**. Price ended up trading higher than the target, into a gap in a deep **premium**.

Before that, at **9:30**, price had sunk, taking the **relative equal lows** (sell-side), with no model short on the drop. That rush to clear the sell-side set up the long.

**Clearing the board**  _(worked example: `pdMC`)_

On the 1-minute: price consolidates in a premium, then **drops to take the sell-side**. Anyone lucky enough to buy the bottom and ride it to the top of the range gets stopped out. The algorithm **clears the board**, taking the sell stops below so it can go higher. You're **buying those sell stops**.

Notice there's **no model entry** on the big move down: the market is tipping its hand. It isn't a real setup; it's a rush to clear sell-side. It rallies a little, suckering in bottom-picking longs, and knocks them out. Retail usually won't re-enter after a loss like that.

There's a counter-trend play too: a shift and a drop back into a gap, expecting price to move into a premium first. If the **8:30 news didn't take the lows**, a **deep retracement** is likely: here it rallied into a premium right before 9:30.

**Done by Wednesday**

The **first week of the month** is an **NFP week**, and ICT likes his trading **done by Wednesday**. Once you're satisfied for the week, **stop**.

And if there's **no clear objective**? **Sit on your hands.** No draw means no trade, however active the market looks.

This becomes a weekly rule in the next episode. Thursday and Friday of NFP weeks lose precision, and a good week can only be made worse by trading into them.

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

On the ES daily, price comes down and **fills the daily gap**, which also lines up with a **bullish breaker**.

A bullish **breaker**: a **low**, a **high**, a **lower low** (the sweep), then a break **above** the high in between. That area, extended forward in time, is where price tends to return. When a daily gap and a breaker **overlap**, the rally from there has two reasons behind it.

What to expect next: if price **doesn't take the buy-side overnight**, and at **8:30** it's **above the gap's high**, expect an **attempt at the high**. It doesn't have to get through it, but the bias is that it tries.

**NFP rules**  _(worked example: `weekPlanMC`)_

The day in the example **is NFP**. So:

- **Don't trade it** as a learner. Speculating on the report isn't the model.
- **Study it**: which liquidity was reached **before 8:30**, and what happened **after** it, on the 1 and 5-minute charts.

And the weekly rule: in **NFP weeks**, **stop trading by Wednesday's New York session**. If nothing came from the Sunday open to Wednesday's New York session, **don't force it**. Thursday and Friday of NFP weeks lose precision.

That's a rule about the calendar, not the chart: some days aren't worth the risk, however clean they look.

**Daily bias tip**  _(worked example: `dailyBiasMC`)_

Once the market moves up from a low, trades higher and makes a **swing low**, it's easy to assume it wants to return to the **most recent swing high**.

Notice how **each day up to it was bullish**. So: stay **bullish until that high is taken**. Then expect **a day or two of retracement**, which is logical because the run leaves a **gap** to rebalance, and then continuation.

That's a simple daily rhythm to hold on to: the draw, bullish days into it, a retrace into the gap, the next draw. It saves you from flipping your bias on every red candle in between.

**The day is Power of 3**

On the 15-minute, Power of 3 is in effect: **accumulation** around the **midnight open**, **manipulation** down in the morning session making the low of the day, then the **rally**. What looks like noise is just the daily logic playing out on a small interval.

The 5-minute shows a gap above: the expectation was to draw up into it in the **afternoon**, into or after lunch.

The **2-minute** gave the **only entry** to play the move up, a continuation trade (there was no model on the drop when the 15-minute sell-side was taken). There's a 2-minute bullish order block and a gap on the displacement up. Fib that leg from the order block: price falls into a **discount + gap + order block**, which triggers the long. Sell at the 5-minute gap above. By then the low of the day was in and price was above the midnight open.

**Write the journal entry**

ICT shows how to journal a trade like this:

- Mark the **order block** and the **gap** on the chart.
- Note the **time** from the level being hit to delivery (in the example, about 6 minutes to start moving and about 20 minutes to target).
- Note where price was relative to the **midnight open**, and the session and lunch timing.
- Write it **positively**, in the "I saw it coming" voice.

Then review your entries at the weekend. One more pattern from this day: a **New York lunch short-term low** got swept, then price drifted up to take an old high, a stop run. Note those too.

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

Going into the day, the draw was the **4,070** sell-side. Instead, price **bounced away from the daily gap** and started drawing toward the **previous day's high**.

On the hourly, what you'd have seen: **multiple lows taken** as price inched toward 4,070, then the market **reversed**, all without ever offering a high-probability **short**. 4,070 never got tagged.

That's the first lesson of the episode: the initial draw wasn't reached and **no setup** formed, so there was **no loss**. Then the question changes to what price is drawing to now. The previous day's high (**4,168.25**) hadn't been traded to, and there's a **bearish gap** to its left: two premium arrays that may now be the draw.

**The new narrative**  _(worked example: `changeGearsMC`)_

On the 15-minute: **displacement** and a short-term **shift** in structure. That's the area to watch, to see whether price supports a run.

If price digs into that gap, **repels higher**, and takes out the **short-term high** to the left, that's enough to set the stage for an **afternoon** move toward the previous day's high. Why?

- The market **failed** to reach the objective you expected.
- It **respected** the daily gap and rallied.
- It **displaced up** and took the short-term high: a clear bullish **market structure shift**.

Now look for the entry in the **gap the shift created**. Narrative means: what price should do, **why**, and what it will meet along the way that proves it.

**Partials before the obvious high**

On the 5-minute there's an **imbalance** just under **relative equal highs** (buy-side). So take **partials before** price breaks that buy-side: it could easily be a **stop run**, with price making a lower high after your entry. Partials protect you if that unfolds.

When structure and order flow are bullish on every timeframe, trading is easy. Here, though, price is **inside a range on the daily** chart, which makes it harder to read:

- You wanted 4,070, and price never left the daily gap area.
- If you're bullish, you want to buy **at or close to the opening price**.

If you know the market is likely to go **down to go up**, you can wait for: price down, a **shift**, a return into a **15-minute gap**. That's a **day trade** setup, not a scalp. An ES/NQ SMT divergence added to it.

**Scalp or day trade**

ICT clarifies something important: the model shown on YouTube is a **scalping model**, worked on the **1 to 5-minute** charts.

To **day trade the daily range**, use the **15-minute and 5-minute** with the **same entry criteria**:

- On the 15-minute, **shade the displacement leg** and its **gap**.
- Then drop to the 5-minute, carrying that higher-timeframe context with you.

Once price is above the midnight open on a bullish day, use the **most recent swing low to swing high** as the dealing range; don't refer back to the range below the midnight open. And a gap **doesn't need to fully rebalance**: the key is where price is drawing.

**Lunch: consolidation vs retracement**  _(worked example: `lunchMC`)_

The afternoon rule, bullish: the market ran higher in the morning, then **consolidates into lunch**. After lunch it drops and **sweeps the sell stops** under a short-term low made during lunch, then rallies.

What happened here was different. Price made a low ahead of lunch, at noon, then dropped into the gap. It **wasn't consolidating; it was retracing**. A retracement **going into** lunch signals that the algorithm will **work through lunch** (on fast days in the floor-trading era, traders stayed at their posts).

So the algorithm drops into a **discount**, makes a short-term low, rallies a little and leaves smooth highs that retail sees as resistance, then drops once more **below that short-term low**, triggering the sell stops. That's the buy.

**Know before you enter**

Once price crosses back over the gap area, you might think it's running for the previous day's high. But **you don't know yet**, so you **don't enter**. You don't want to be premature and get stopped out.

When price **drops into the gap and rallies** from it, **now** you know: the narrative makes sense logically. Then check:

- Is there **displacement**? Clearly.
- Is it an **energetic** price run? Clearly.

Measure that leg, low to high, find premium and discount, and **enter in the discount**. If price had just rallied without giving you that, you'd have missed the move, and that's fine. You want the **stop run** below first: if this swing is setting up an afternoon run to the previous day's high, you want to be like smart money and **buy the sell stops**. Patience applies **before and during** the trade.

**Managing ten contracts**

ICT's management of the long, with **10 contracts**:

- **Half off** at the prior imbalance and buy-side zone, because it could fail there as a stop run.
- **3 more** off later, then the **last one**.
- Raise the stop **under the gap**. If price **re-violates the gap**, kill the trade.

The aim is to take the **lion's portion** of the **middle of the move**, not the exact bottom or top. Giving up the whole morning session to get this one is fine.

Also: switch to the next contract when its **open interest** is larger than the current one's (barchart.com shows it).

**The classic buy day**  _(worked example: `amdMC`)_

The **classic buy day**:

1. **Open at midnight**.
2. **Trade down**, creating the **low of the day** (here around 9:10).
3. **Rally**: buy the **OTE** or the **gap** after the low, or buy the **sell stops under a short-term low** during an SMT divergence.

For longs, compare the **lows** of ES and NQ. When they diverge, the index that refuses to go lower is **under accumulation**, and the other's lower low is just a **stop hunt** below a short-term low. ICT brings the comparison out only when price is already in a **discount**, in a **gap**, in **OTE**, and breaking a short-term low. That's real accumulation.

**The entry menu**

ICT lists the bullish entry patterns this model allows:

1. **OTE**: buy the **62–79%** retracement of the leg from low to high.
2. **Turtle soup**: a low gets taken by a **lower low**, combined with OTE.
3. **Gap below 50%**: buy at the **top edge** of a gap in the discount, stop below the lower low.
4. A **buy stop above a swing high** before price tags the gap: "buying strength". It works, but it isn't preferred.

Bearish entries are the mirror. You don't need all four: pick one or two that suit you and learn them well. The first three all buy in a **discount**; the fourth pays up for confirmation, which is why it comes last.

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

Before the session: bias **bearish**, draw clear. The target is **4,070** (relative equal lows) and, beyond it, a **daily gap**. Transpose the daily levels onto the hourly and keep the annotations simple.

Don't assume every sweep of relative equal lows means price **hits and reverses**. Here the narrative said price would **run through and continue** into the daily gap: a **large range day**. Narrative is learned through **experience**.

On the hourly: a swing low traded through with **displacement** and a **gap**; price rallied into that gap and a bearish order block (bodies held between the levels; wicks are fine). Then Power of 3: a Judas rally **above the midnight open** into a premium, a break, and an attack on the sell-side. If you're short, **take partials at 4,070**, leave runners and **submit to the daily range**: the delivery into the daily gap came **between 3:00 and 4:00 PM**.

**Afternoon rules**  _(worked example: `lunchMC`)_

Before you even consider an afternoon trade, ask what the **daily range** is trying to do:

- Is it trying to **expand higher or lower**?
- Did it **reverse** in the morning, so a counter-trend afternoon is likely?
- Is it **consolidating** because there's big news **tomorrow**?

This day had employment data due, the market consolidated, and the bias was bearish: break 4,070, then into the daily gap. The framework was one-sided, not ambiguous.

When bearish, the market **clears stops during lunch**: it doesn't want morning shorts to stay profitable. At or after **1:00 PM** the algorithm reprices and runs the stops above the lunch highs, then sells. If you're aggressive you can trade that raid. **Large range days can form with a busy lunch**: in a fast market, lunch can make a significant high or low.

**The breaker**  _(worked example: `breakerTap`)_

What's a **breaker**? Price runs out a **pool of liquidity** (a higher high, taking buy stops), then reverses and trades back **below the short-term low**. If price then trades back **up into that area** (the down-close candle before the run) and the narrative is **bearish**, it's **valid**.

The condition matters: **you must know what the market is likely reaching for**. Leave that out and a breaker is a gamble.

Here, you expect price to reject off the breaker and go lower, and **not** to reverse when the next sell-side is taken, but to go through it and **accelerate** toward 4,070, the larger pool, then into the daily gap. Notice how fast it falls past 4,070, with no retracement to the old lows. That's an **algorithmic sell day**: no "broken support becomes resistance" retest. You're either on board, or you watch it go.

**Time first**

What's the first element of algorithmic theory? **Time.** Several factors are encoded in the algorithm:

- **time of day**,
- **day of week**,
- **week of month**,
- **month of year**,
- **seasonal** influences.

Price levels mean little until the time is considered, and time means little unless price is at a key level. "Macros" are short instructions: seek a level, move to a premium or discount, consolidate. Manual intervention (FOMC, rate decisions) can remove the normal boundaries of the daily range.

So engage on days with **medium or high impact** news. No such event? You can **practise**, but not at your normal risk percentage.

**The starter model**  _(worked example: `starterMathMC`)_

ICT's model for his son Caleb, a "one-trick pony". Three windows: **8:30**, **9:30** and the **afternoon** (1:30, plus the 3–4 PM close).

At **8:30** on a bearish day:

1. The news embargo lifts. Price is **above the midnight open** and takes out a **short-term high**: buy-side. The algorithm doesn't care how many orders sit there; it just has to take the high.
2. Now price is in a **premium**, on a bearish day, above the open, at 8:30, so it reprices for the sell-side.
3. A **short-term low breaks** with a **gap**. Short the retrace, aiming at the sell-side.
4. **Take 5 points** (ES) and get out. Then just watch price deliver.

5 points is the minimum worth taking; less and commissions eat it. One ES contract × 5 points = $250; five days = **$1,250** a week.

**The 9:30 and 1:30 setups**

The other two windows on the same day:

- **9:30**: an opening drop, then a rally into a gap that **clears the buy-side at 4,105**: the start of the real move. Short there, and cover at the sell-side (the low of the day).
- **1:30**: price leaves an area of buy stops that were taken, breaks down, then returns to a **bearish breaker**. Displacement off it leaves a gap: an entry. Price then trades below the **relative equal lows**, sell-side on a bearish day. Does it drive into them? It does. Does it leave an imbalance and trade back into it? It does: short, and take **5 points**.

Then watch whether it reaches 4,070 or the daily gap. Go and count how many 5-point moves you can find at these specific times. It deposits a pseudo-experience that evolves into real experience.

**Managing the trade**

How the trade was managed:

- Take a **partial**, then move the stop to **just better than breakeven**.
- Watch the order flow. In the example, price traded **above a bearish order block** (an up-close candle) after several sell-side levels had been taken with little movement. That says **institutional order flow is broken**: take 3 contracts off.
- The rest was stopped out above breakeven.

"The stop loss is paid to do its job." Let it.

On results: Caleb's live account went from about $2,810 to about $18,300 in around four weeks. ICT is clear that's **atypical**, with full-time coaching behind it. The point is the simplicity: index futures, one setup, small targets.

**The session rules**  _(worked example: `sessionPlanMC`)_

Caleb's rules for the day:

- **One live trade in the morning**, at 8:30 **or** 9:30.
- **Lost at 8:30?** He may try 9:30.
- **Won in the morning?** The afternoon is **paper only**.
- **Missed or lost the morning?** He may trade the **1:30** session.

The aim is **discipline over greed**, and contentment with a small, repeatable win. Banking those first 5 points live teaches you the system can make money; once you believe that, you stop needing to prove it with every trade. ICT compares it to aiming for 25 pips a week on BabyPips: reach the target, and stop.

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

The example is **USD/CAD**. On the daily and hourly, price trades above the buy-side and forms a **swing high** (three candles, not the 5-bar fractal). The day after that third candle, you expect the market to trade **lower**. A daily bullish order block below (the open of its down-close candle, and its mean threshold) may slow the decline.

The tell is the rally **before 8:30**, which runs a short-term high (buy-side) up into a **gap**. That's **manipulation**.

On the 15 and 5-minute: take the first partial at the **gap** below (a discount array); the final target is the **sell-side**. On the 4-minute: you need price **above equilibrium** before you short, with the stop at the top of the move. The entry range was about 1.2944 to 1.2947.

**News-driven forex**

In forex, trade only around **high (red)** or **medium (orange)** impact news, not yellow. The New York kill zone is **7:00 to 10:00 AM**.

The pre-news run is the **manipulation**: it builds a premium and takes the buy-side. Two ways to handle the release:

- **Conservative**: wait for the release, then **displacement**, a **shift** and a **gap**.
- **Aggressive**: enter a gap **before** the news. It's riskier.

An elongated, one-sided imbalance is likely to be **rebalanced**, so put the stop above the **upper** gap; in forex the pip risk scales through position size. Then the **London close** (**10:00 to 11:00 AM** New York) is a profit-taking hour: have about **80%** of the position off. The opposite end of the daily range often forms then (for CAD on crude oil inventory days, 10:00 to noon).

**You don't need a daily bias**  _(worked example: `weeklyDrawMC`)_

ICT's simplification of daily bias:

1. Trying to have a bias **every day** is **unrealistic**. You don't need one daily.
2. Work out the direction of the **weekly expansion** instead. On the weekly chart: is price drawn to an **old low**, an **old high**, a **gap above** or a **gap below**? Or is there **no data** that week, so it's likely to be lacklustre?

You're not predicting the weekly close or range, just where the action is going.

Then ask **who's in the crosshairs**. Have people been making money going long? Is there a low the market can run to stop them out? That alone can be enough to frame an expansion lower.

**Then find the news**  _(worked example: `newsDayMC`)_

Once you have the weekly direction, go to the **economic calendar**:

- Where are the **high and medium impact** events for **your** market?
- On what **day**, and at what **time**?

Say you expect the week to expand **lower**. On the news, you hope to see price run **higher** into a gap, or above stops, then **break down** with displacement and leave a gap to **short**, inside your kill zone, at the time the calendar says the news drops.

Focus **only** on those days. Traders who trade every day take more losses; the best setups occur when calendar events are in play, and your journal will prove it. **Plan your trade, trade your plan.**

**The top-down chain**

To sum it up simply:

1. The **weekly** chart: which way is it likely to expand? That starts your bias.
2. The **economic calendar**: when might that expansion happen?
3. Top-down: **weekly → daily → 4-hour → hourly → 15-minute → 5-minute**.
4. Then strip down **5 → 4 → 3 → 2 → 1 minute** to find the gap.

Every step narrows the question. The weekly says which way; the calendar says when; the daily and hourly say where; the lower timeframes say exactly where to place the order. Skip a step and the entry has nothing to stand on.

**Ignore the whipsaw**  _(worked example: `rangePickMC`)_

On the hourly, a move **whipsaws both sides** of the market, taking sell-side **and** buy-side (FOMC-style). Whenever you see that, **ignore both big wicks**: it's manipulation. **The real range is the swing that follows.**

With that swing as your range, if price is going higher it will want to go into a **premium**. A gap that **overlaps equilibrium** isn't a premium gap: you want price to **dig into** the premium. So the gap above equilibrium is the expected spot, the low-hanging fruit.

On the 15-minute: **London** creates the high or low of the day around **70%** of the time, if your directional bias is right. Here London made the higher low, then a short-term bullish shift followed. Buying **before 9:30** is fine if the setup is there.

**Nested discounts**

The long, from the hourly down:

- Price trades into an **hourly discount** and hits an **order block**.
- It forms a short-term discount relative to the new swing.
- It rallies, then returns to an **order block + gap** entry **in that discount**, and rallies again. At 9:30 it consolidates, then runs.

On the 3-minute, you can buy the gap and trust that the earlier low **won't be taken**. Why? There was already a **stop-run** event, so the manipulation is done. Price retraced into a discount and rebalanced the **only** gap there; it has no reason to go back down.

Three targets for a nested setup like this: the **buy-side**, the **low** of the hourly gap above, and its **high**.

**Risk-on, risk-off**  _(worked example: `riskOnMC`)_

The intermarket link:

- **Risk-on**: foreign currencies, index futures and stocks go **up**; the dollar goes **down**.
- **Risk-off**: the dollar goes **up**; almost everything else goes **down**.

In the example, a Canadian release sent **USD/CAD lower**: a weak dollar, risk-on. When the dollar goes down, it's easy for **ES to go higher**, and it did that morning.

So use the market with the **news driver** to frame the bias for the others. Go into the day with a risk-on or risk-off idea, and look for intermarket evidence that supports it.

**Pick the stronger pair**

SMT also helps you choose **which** pair to trade. Say the news is on the euro and the day is **risk-on**:

- **EUR/USD** makes a **lower low**.
- **GBP/USD** **fails** to make a lower low.

GBP/USD is the **stronger** of the two, so it's the one to **buy**. The same works for **AUD** against **NZD**.

That's relative strength without an indicator: correlated pairs should move together, and the one that refuses to follow the weaker one lower is showing you where the accumulation is. The final episode is the money-management lesson.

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

The **Fed chair** spoke at **10:00 AM**. The market ran up and took the **intraday** buy-side, but ICT was looking for the buy-side on the **hourly** chart above, and it didn't get there.

So the morning expectation (above the hourly buy-side, then down into the discount gap and beyond 3,805) **failed**. He took a small scratch (+2) and **stepped away**. After a failed expectation on a high-impact event, don't keep pushing, and don't hold new positions into lunch.

On the 15-minute, price drew back down and filled a gap. Note the **smaller gap sitting right on top of it**: because the bottom of the small one is the top of the bigger one, price will likely run through it and **stab into the bigger one**. It made the low of the session around 1:00, after closing that gap. Then, from 1:30, it drew all the way up to the **hourly target** from the morning.

**Wait for 1:30**

ICT recommends waiting until **1:30** to start afternoon trading: the price action is cleaner. You'd prefer to see some kind of **stop run during lunch**, and that's what happened: price ran into a gap in a **deep discount** between the swing low and high.

In the morning session, on the 2-minute: there was **no strong displacement** beneath the key pivot, so the 2-minute gap there **couldn't be shorted**. A gap formed **without displacement** below the short-term low isn't tradable. (Had it displaced, you'd short it and ride it to the low-of-day pivot, closing by noon if it hadn't got there.)

On the 5-minute in the afternoon, the market rallies away, draws back into a bullish **order block and gap**, makes a 5-minute **shift**, and returns briefly to the new gap.

**The gold standard**  _(worked example: `oteTap`)_

On the 2-minute afternoon chart: a short-term **shift** at a **key time** (1:30), then price trades back down into an **order block with a gap, in OTE**. ICT calls this the **gold standard** of patterns: his flagship.

The checklist, all inside the 15-minute gap:

- Does price show willingness to go higher? **Yes.**
- A short-term shift? **Yes.**
- A gap? **Yes.**
- A down-close candle to its left? **Yes.**

The worked example: a **limit buy at 3,754.75**, a tick under the gap, as price drops into the bullish order block in OTE. The **stop** is about **9 points** away, at the low. The target is above the pivot, in the premium of the swing down, about **25.5 points** away: roughly **2.5R** or better.

**Size from the stop**  _(worked example: `sizingCalc`)_

Now size it. Start from the account, not the chart:

1. **$10,000 × 1% = $100** you can lose.
2. **$100 ÷ 9 points = about $11 per point** you can afford.
3. An **ES mini** is **$50 a point**: far too big.
4. A **micro (MES)** is **$5 a point**: $11 ÷ $5 → **2 micros** (round down).

So the real risk is 2 × $5 × 9 = **$90**, and the reward is 2 × $5 × 25.5 = **$255**, about 2.5% of the account. Ignore commissions when sizing; treat them as a tax. Free lot-size calculators online do this for you.

The same logic works for any account: the stop decides the points, your percentage decides the dollars, and the contract decides the size.

**What's realistic**

**1% a day**, compounded over about 20 trading days, is roughly **22% a month**. That sounds modest, but professionals consider **12–15% a year** stellar and **20%+** a blockbuster year.

So 1% a day is **unrealistic for new students**. Think in averages instead: one good 5% trade a week, say.

With two orders, the worked example could have gone further: the first exits at the first target, the second at the bigger target (3,805.5), for a hypothetical day of about 6.75%. Days like that are exactly why you need rules for the bad ones.

For **funded accounts**: learn the skill set, aim for **10–15% a month**, then stop. Don't push it.

**The drawdown protocol**  _(worked example: `drawdownSim`)_

What happens when you lose?

- Lose a trade at **1%**? Your next trade risks **0.5%**.
- Stay at 0.5% until you've **made back half** of what you lost. Lost $100? Make $50 back at 0.5% before returning to 1%.
- Lose the 0.5% trade too? The next trade risks **0.25%**, the lowest level.

Three straight losses then cost only **1% + 0.5% + 0.25% = 1.75%**. And if you'd lost 2%, the next trade is 1%.

**Never double up** to win it back. Revenge sizing is how a small drawdown spirals toward 10%. ICT's framing: a drawdown is a **loan** you'll collect interest on later, and losses are a **tax on success**. Take the long view.

**Always a hard stop**

Three rules ICT is blunt about:

- **Always** have a **hard stop** in the market. "I know when I'll get out" means you don't have it together.
- **Don't escalate risk to chase R-multiples.** The fantasy of risking 3% on a 5R trade is how accounts die.
- "Competition-level" leverage, **3 to 4.5%**, is ICT's own, not for students. Even at that level he takes a partial at a static number (15 to 20 points).

A hard stop isn't a sign you expect to lose. It's what lets you take the next trade if you do.

**The stop rule**  _(worked example: `stopRuleCalc`)_

How to manage the stop once you're in:

1. Measure the range from **entry to target**.
2. When price has moved **50%** of that range in your favour, **trim the stop by 25%**: cut the original stop distance by a quarter.
3. When price reaches **75%** of the range, move the stop to **breakeven**.

Meanwhile, watch the delivery:

- Do **down-close candles** keep supporting price?
- Does it run below a short-term low and then rally with **energy**?
- Does it drop into a **gap**, re-accumulate and send another leg higher?

As long as price is doing those things, together or individually, you're on the right side of the market: **hold** for the target.

**Six months, one year**

ICT's closing words for the mentorship: after **six months** of study you'll start to **see** things. After **a year** you'll **understand** them.

Keep this in mind through the losing stretches: the **model repeats more than it fails**. Losses are part of it; your rules (the time windows, the premium and discount filter, the drawdown protocol, the stop rule) keep them small enough for the repeats to pay.

Then go back through the course from Episode 1 with your journal open. You'll read it differently now.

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
