// Chart Dojo — the course. Units → lessons. A lesson = explanation cards (optionally with a worked chart
// example drawn by a drill generator) + a practice set mixing generated chart drills and fixed questions.

export const CONCEPTS = {
  candles: { name: 'Candles', short: 'Open, high, low, close: who won the period.' },
  swings: { name: 'Swing points', short: 'A high/low beyond the 2 candles on each side. Stops rest beyond them.' },
  structure: { name: 'Market structure', short: 'HH + HL = bullish, LH + LL = bearish, otherwise a range.' },
  bos: { name: 'Break of structure', short: 'A candle closes beyond the last swing in the trend direction: continuation.' },
  choch: { name: 'CHoCH / MSS', short: 'The first close through the last HL (uptrend) or LH (downtrend): a possible reversal.' },
  displacement: { name: 'Displacement', short: 'Fast, big-bodied, one-sided candles that leave gaps: institutional intent.' },
  liquidity: { name: 'Liquidity', short: 'Buy stops above highs (BSL), sell stops below lows (SSL). Price is drawn to them.' },
  eq: { name: 'Equal highs / lows', short: 'Double tops and bottoms: obvious stop clusters that tend to get run.' },
  sweep: { name: 'Liquidity sweep', short: 'A wick beyond a level that closes back inside: stops taken, then reversal.' },
  irl: { name: 'Internal / external liquidity', short: 'Price moves between gaps (internal) and swing highs/lows (external).' },
  fvg: { name: 'Fair value gap', short: 'A 3-candle gap: candle 1 and candle 3 wicks do not overlap.' },
  ce: { name: 'CE & inversion FVG', short: 'CE is the 50% of a gap. A gap closed through flips role (IFVG).' },
  ob: { name: 'Order block', short: 'The last opposite candle before a displacement that breaks structure.' },
  breaker: { name: 'Breaker block', short: 'A failed order block, after a sweep, that flips into support/resistance.' },
  pd: { name: 'Premium & discount', short: 'Above 50% of the range = premium (sell), below = discount (buy).' },
  ote: { name: 'Optimal trade entry', short: 'The 62–79% retracement of a leg; 70.5% is the sweet spot.' },
  killzones: { name: 'Killzones', short: 'London 02–05, NY AM 07–10, London close 10–12 (New York time).' },
  po3: { name: 'Power of 3 (AMD)', short: 'Accumulate → manipulate (Judas swing) → distribute.' },
  silverbullet: { name: 'Silver Bullet', short: 'An FVG entry in a one-hour window (10–11 AM New York is the best known).' },
  model: { name: 'The trade model', short: 'Bias → liquidity sweep → MSS with displacement → enter the FVG → target liquidity.' },
  risk: { name: 'Risk & R', short: 'Risk a fixed % per trade, size from the stop, measure results in R.' },
};

const D = (drill, args = {}, w = 1) => ({ drill, args, w });

export const UNITS = [
  {
    id: 'u1',
    title: 'Reading the chart',
    sub: 'Candles, swings and structure',
    color: '#0ea5e9',
    lessons: [
      {
        id: 'candles',
        title: 'Candle anatomy',
        icon: '🕯️',
        concept: 'candles',
        cards: [
          { h: 'Every candle is a battle', html: 'A candle shows four prices for one period: <b>open, high, low, close</b>.<br><br><span class="t-bull">Green / bullish</span>: closed <b>above</b> its open; buyers won.<br><span class="t-bear">Red / bearish</span>: closed <b>below</b> its open; sellers won.', ex: D('candleAnatomy') },
          { h: 'Bodies and wicks', html: 'The <b>body</b> runs from open to close: where price was <i>accepted</i>.<br><br>The <b>wicks</b> reach the high and low: prices that traded but got <i>rejected</i>. Long wicks will matter a lot when we study <b>liquidity sweeps</b>.' },
          { h: 'Timeframes', html: 'The same market can be zoomed out (daily, 4H) or in (15m, 5m, 1m).<br><br>Smart-money traders use the <b>higher timeframe for direction</b> (bias) and the <b>lower timeframe for the entry</b>.' },
        ],
        drills: [D('candleAnatomy', {}, 3)],
        mc: [
          { q: 'A candle opens at 100 and closes at 104. What kind of candle is it?', options: ['Bullish', 'Bearish', 'Doji (no direction)'], a: 0, why: 'It closed <b>above</b> its open, so it is bullish.' },
          { q: 'A long <b>upper wick</b> tells you…', options: ['Price traded higher but was pushed back down', 'Buyers closed at the high', 'Volume was low'], a: 0, why: 'A wick is price that was visited and <b>rejected</b>. A long upper wick means sellers pushed price back down before the close.' },
          { q: 'Which timeframe should usually set your <b>bias</b>?', options: ['The higher timeframe (e.g. daily / 4H)', 'The 1-minute chart', 'Whichever looks best today'], a: 0, why: 'Take the <b>direction</b> from the higher timeframe and refine the <b>entry</b> on a lower one.' },
        ],
      },
      {
        id: 'swings',
        title: 'Swing highs & lows',
        icon: '〰️',
        concept: 'swings',
        cards: [
          { h: 'Where price turned', html: 'A <b>swing high</b> is a candle whose high is higher than the candles on both sides (we use 2 on each side). A <b>swing low</b> is the mirror image.<br><br>Swings are the skeleton of every chart.', ex: D('swingTap', { type: 'H' }) },
          { h: 'Why they matter', html: 'Traders hide their <b>stop-losses just beyond swing points</b>. Every swing high has buy stops above it and every swing low has sell stops below it.<br><br>Those resting orders are <b>liquidity</b>, the fuel big players need.' },
        ],
        drills: [D('swingTap', { type: 'H' }, 2), D('swingTap', { type: 'L' }, 2)],
        mc: [
          { q: 'A swing high needs…', options: ['A high above the candles on both sides', 'A big green candle', 'A close at the high'], a: 0, why: 'It is purely about the <b>high compared with its neighbours</b>.' },
          { q: 'What usually rests just <b>below a swing low</b>?', options: ['Sell stop orders (longs’ stop-losses)', 'Buy limit orders only', 'Nothing'], a: 0, why: 'Long traders protect their positions with stops below the low. Those are <b>sell</b> orders waiting to trigger.' },
        ],
      },
      {
        id: 'structure',
        title: 'Market structure',
        icon: '📈',
        concept: 'structure',
        cards: [
          { h: 'The trend in two words', html: '<b>Bullish</b> = higher highs (HH) and higher lows (HL).<br><b>Bearish</b> = lower highs (LH) and lower lows (LL).<br>Neither = <b>range</b>.', ex: D('trendMC') },
          { h: 'Trade with it', html: 'In bullish structure you look for <b>longs at higher lows</b>; in bearish structure, <b>shorts at lower highs</b>.<br><br>The swing that "protects" the trend (the last HL in an uptrend) is the line in the sand. We will watch it closely next unit.' },
        ],
        drills: [D('trendMC', {}, 4)],
        mc: [
          { q: 'Highs: 100 → 104 → 108. Lows: 96 → 99 → 103. The structure is…', options: ['Bullish', 'Bearish', 'Ranging'], a: 0, why: 'Highs and lows are both rising: HH + HL = <b>bullish</b>.' },
          { q: 'In an uptrend, which swing "protects" the trend?', options: ['The most recent higher low', 'The all-time high', 'The first candle of the day'], a: 0, why: 'As long as the last <b>higher low</b> holds, the uptrend is intact.' },
        ],
      },
    ],
  },
  {
    id: 'u2',
    title: 'Structure shifts',
    sub: 'BOS, CHoCH / MSS, displacement',
    color: '#8b5cf6',
    lessons: [
      {
        id: 'bos',
        title: 'Break of structure',
        icon: '🧱',
        concept: 'bos',
        cards: [
          { h: 'Continuation', html: 'A <b>break of structure (BOS)</b> happens when price <b>closes beyond the last swing</b> in the direction of the trend: above the last high in an uptrend, below the last low in a downtrend.<br><br>It confirms the trend is still alive.', ex: D('bosTap') },
          { h: 'Bodies, not wicks', html: 'A wick through the level is <b>not</b> a break. It might be a liquidity grab. Wait for a candle body to <b>close</b> beyond it.' },
        ],
        drills: [D('bosTap', {}, 3), D('structMC', { variants: ['bos', 'sweepHigh'] }, 1)],
        mc: [
          { q: 'Uptrend, last high at 250. A candle wicks to 252 but closes at 248. Is that a BOS?', options: ['No: it never closed above 250', 'Yes: price went above 250', 'Only on Mondays'], a: 0, why: 'No body closed above 250. That could even be a <b>sweep</b> of the highs.' },
        ],
      },
      {
        id: 'choch',
        title: 'CHoCH & MSS',
        icon: '🔀',
        concept: 'choch',
        cards: [
          { h: 'The first crack', html: 'A <b>change of character (CHoCH)</b> is the <b>first</b> break <i>against</i> the trend. In an uptrend: a close <b>below the last higher low</b>.<br><br>ICT calls this a <b>market structure shift (MSS)</b>. It is strongest when it comes <b>right after a liquidity sweep</b> and with displacement.', ex: D('chochTap') },
          { h: 'BOS vs CHoCH vs sweep', html: '<b>BOS</b>: close beyond a swing, <i>with</i> the trend.<br><b>CHoCH</b>: close beyond the protective swing, <i>against</i> the trend.<br><b>Sweep</b>: only a <i>wick</i> goes beyond, then price closes back inside.' },
        ],
        drills: [D('chochTap', {}, 2), D('structMC', {}, 3)],
        mc: [
          { q: 'Downtrend. Price closes above the last <b>lower high</b>. This is…', options: ['A bullish CHoCH / MSS', 'A bearish BOS', 'A liquidity sweep'], a: 0, why: 'Breaking the swing that protected the downtrend, <i>against</i> the trend, is a <b>change of character</b>.' },
        ],
      },
      {
        id: 'displacement',
        title: 'Displacement',
        icon: '🚀',
        concept: 'displacement',
        cards: [
          { h: 'Footprints of size', html: '<b>Displacement</b> is an aggressive move: several <b>large-bodied candles in one direction with small wicks</b>. Retail traders can’t move price like this; it shows big orders.', ex: D('dispZones') },
          { h: 'It leaves gaps', html: 'Displacement usually leaves <b>fair value gaps</b> behind. A structure shift <b>with</b> displacement is far more meaningful than a lazy drift through a level.' },
        ],
        drills: [D('dispZones', {}, 4)],
        mc: [
          { q: 'Which move is most likely <b>displacement</b>?', options: ['3 big green candles, tiny wicks, leaving a gap', '10 small overlapping candles drifting up', 'One doji'], a: 0, why: 'Speed + big bodies + small wicks + a gap left behind = <b>displacement</b>.' },
        ],
      },
    ],
  },
  {
    id: 'u3',
    title: 'Liquidity',
    sub: 'BSL, SSL, equal highs, sweeps',
    color: '#ec4899',
    lessons: [
      {
        id: 'liquidity',
        title: 'Buy-side & sell-side',
        icon: '💧',
        concept: 'liquidity',
        cards: [
          { h: 'Where the orders sit', html: '<b>Buy-side liquidity (BSL)</b>: above highs. Shorts’ stop-losses (buy orders) and breakout buyers.<br><b>Sell-side liquidity (SSL)</b>: below lows. Longs’ stop-losses (sell orders) and breakdown sellers.', ex: D('liqZones') },
          { h: 'Price seeks liquidity', html: 'Big players need lots of orders to fill size. To <b>buy</b> a lot they need sellers, so price often dips <b>into sell-side liquidity first</b>. Think of highs and lows as <b>targets</b>, not walls.' },
        ],
        drills: [D('liqZones', {}, 4)],
        mc: [
          { q: 'A short seller’s stop-loss above a high is what kind of order?', options: ['A buy order', 'A sell order', 'A limit sell'], a: 0, why: 'Closing a short means <b>buying</b>. That is why the area above highs is <b>buy-side</b> liquidity.' },
          { q: 'An institution wants to buy a big position. Where does it find enough sellers?', options: ['Below lows, where sell stops trigger', 'Above highs', 'At random'], a: 0, why: 'Sell stops below lows supply the <b>selling</b> a big buyer needs.' },
        ],
      },
      {
        id: 'eq',
        title: 'Equal highs & lows',
        icon: '🎯',
        concept: 'eq',
        cards: [
          { h: 'Obvious = targeted', html: 'Two highs (or lows) at almost the same price look like rock-solid resistance (or support). Everyone places stops just beyond them, so they become <b>dense liquidity pools</b>.', ex: D('eqTap') },
          { h: '“Relative” equal', html: 'They don’t need to match to the tick. <b>Relatively equal</b> highs or lows are a classic draw on liquidity: expect price to run them before the real move.' },
        ],
        drills: [D('eqTap', {}, 3), D('liqZones', {}, 1)],
        mc: [
          { q: 'Price makes a clean double bottom. A smart-money trader expects…', options: ['A possible run below it to take the stops', 'It can never break', 'Volume to vanish'], a: 0, why: 'Equal lows = obvious <b>sell-side liquidity</b>. A sweep below them is common.' },
        ],
      },
      {
        id: 'sweep',
        title: 'Liquidity sweeps',
        icon: '🧹',
        concept: 'sweep',
        cards: [
          { h: 'The stop hunt', html: 'A <b>sweep</b> (or "raid") is when price trades <b>just beyond a high/low</b>, triggers the stops, then <b>closes back inside</b>. The wick does the damage, the close tells the truth.', ex: D('sweepTap') },
          { h: 'Sweep vs breakout', html: '<b>Breakout</b>: closes beyond and keeps going.<br><b>Sweep</b>: closes back inside, often followed by a sharp move the other way. A sweep of SSL followed by an MSS up is the heart of the bullish model.' },
        ],
        drills: [D('sweepTap', {}, 3), D('structMC', { variants: ['sweepLow', 'sweepHigh', 'choch'] }, 2)],
        mc: [
          { q: 'Price wicks below an old low, then the candle closes back above it. This is…', options: ['A sell-side liquidity sweep', 'A bearish BOS', 'A bullish order block'], a: 0, why: 'Wick beyond + close back inside = <b>sweep</b>.' },
        ],
      },
      {
        id: 'irl',
        title: 'Internal vs external',
        icon: '🔁',
        concept: 'irl',
        cards: [
          { h: 'Two kinds of liquidity', html: '<b>External range liquidity (ERL)</b>: the swing highs and lows that frame a range.<br><b>Internal range liquidity (IRL)</b>: gaps (FVGs) <i>inside</i> the range.' },
          { h: 'The rhythm', html: 'Price tends to travel <b>from one to the other</b>: after taking external liquidity (a sweep of a high/low) it often retraces into an internal gap, and from an internal gap it reaches for the next external high/low.' },
        ],
        drills: [D('liqZones', {}, 1), D('fvgTap', {}, 1)],
        mc: [
          { q: 'Which of these is <b>external</b> range liquidity?', options: ['The swing high at the top of the range', 'An FVG in the middle of the range', 'The 50% level'], a: 0, why: 'External = the range’s <b>highs and lows</b>.' },
          { q: 'Price just swept the range high (external). What is a common next draw?', options: ['An internal FVG below', 'Another high immediately, always', 'Nothing'], a: 0, why: 'After taking external liquidity, price often rebalances into an <b>internal</b> gap.' },
          { q: 'Price is bouncing from a bullish FVG inside the range. What is the likely target?', options: ['External buy-side liquidity (the range high)', 'The FVG again', 'The range low'], a: 0, why: 'From internal liquidity, price reaches for <b>external</b> liquidity.' },
        ],
      },
    ],
  },
  {
    id: 'u4',
    title: 'Gaps & blocks',
    sub: 'FVG, CE, order blocks, breakers',
    color: '#10b981',
    lessons: [
      {
        id: 'fvg',
        title: 'Fair value gaps',
        icon: '🕳️',
        concept: 'fvg',
        cards: [
          { h: 'The 3-candle gap', html: 'Look at three candles. In a <b>bullish FVG</b>, the <b>low of candle 3 is above the high of candle 1</b>; the middle candle moved so fast there was no overlap. A <b>bearish FVG</b> is the mirror image.', ex: D('fvgTap', { dir: 'bull' }) },
          { h: 'Why price returns', html: 'Only one side traded in that gap, so it is "inefficient". Price often <b>comes back to rebalance it</b>, and a bullish FVG can then act as support where traders look to buy.' },
        ],
        drills: [D('fvgTap', { dir: 'bull' }, 2), D('fvgTap', { dir: 'bear' }, 2)],
        mc: [
          { q: 'Candle 1 high = 100, candle 3 low = 103 (rally). The bullish FVG spans…', options: ['100 to 103', '97 to 100', 'There is no gap'], a: 0, why: 'From candle 1’s <b>high</b> (100) to candle 3’s <b>low</b> (103).' },
        ],
      },
      {
        id: 'ce',
        title: 'CE & inversion FVG',
        icon: '⚖️',
        concept: 'ce',
        cards: [
          { h: 'Consequent encroachment', html: 'The <b>CE</b> is the <b>50% level of a fair value gap</b>. Strong gaps often hold at, or before, their CE. A body closing through the CE is a warning.', ex: D('ceTap') },
          { h: 'Inversion FVG (IFVG)', html: 'When price <b>closes straight through</b> a gap, it has failed. That gap can <b>flip roles</b>: a failed bullish FVG becomes resistance, a failed bearish FVG becomes support. That is an <b>inversion FVG</b>.' },
        ],
        drills: [D('ceTap', {}, 3), D('fvgTap', {}, 1)],
        mc: [
          { q: 'A bullish FVG spans 200–210. Its CE is…', options: ['205', '200', '210'], a: 0, why: 'CE = the midpoint: (200 + 210) ÷ 2 = <b>205</b>.' },
          { q: 'Price closes firmly below a bullish FVG, then rallies back into it. The gap may now act as…', options: ['Resistance (inversion FVG)', 'Support, as before', 'Nothing'], a: 0, why: 'A gap that is closed through <b>inverts</b>: old support becomes resistance.' },
        ],
      },
      {
        id: 'ob',
        title: 'Order blocks',
        icon: '🧊',
        concept: 'ob',
        cards: [
          { h: 'Where the orders were', html: 'A <b>bullish order block</b> is the <b>last down-close candle before a displacement up that breaks structure</b>. A <b>bearish OB</b> is the last up-close candle before a displacement down.', ex: D('obTap') },
          { h: 'Using it', html: 'When price comes back to the OB, traders look for a reaction in the direction of the displacement. The OB’s 50% level (the "mean threshold") is often used to refine the entry. The structure break is what makes an OB valid. Without it, it’s just a candle.' },
        ],
        drills: [D('obTap', {}, 4)],
        mc: [
          { q: 'What makes a down candle a valid <b>bullish order block</b>?', options: ['It’s followed by displacement that breaks structure', 'It’s the biggest red candle on the chart', 'It closed at its low'], a: 0, why: 'The OB is defined by what comes <b>after</b> it: displacement + a break of structure.' },
        ],
      },
      {
        id: 'breaker',
        title: 'Breakers & mitigation',
        icon: '💥',
        concept: 'breaker',
        cards: [
          { h: 'A failed order block', html: 'Price sweeps a high, then drops hard and <b>closes through the bullish OB</b> that created that high. That failed OB becomes a <b>bearish breaker block</b>: when price returns to it, it often acts as <b>resistance</b>. Mirror it for a bullish breaker.' },
          { h: 'Breaker vs mitigation block', html: 'Both are failed blocks that flip. The difference: a <b>breaker</b> forms <b>after a liquidity sweep</b> (a new high/low was made first). A <b>mitigation block</b> forms <b>without</b> taking that liquidity (a failure swing).' },
        ],
        drills: [D('structMC', { variants: ['choch', 'sweepHigh'] }, 1), D('obTap', {}, 1)],
        mc: [
          { q: 'A bullish OB is broken after price swept the high above it. The OB is now a…', options: ['Bearish breaker (resistance)', 'Stronger bullish OB', 'Fair value gap'], a: 0, why: 'Sweep of the high + close through the bullish OB = <b>bearish breaker</b>.' },
          { q: 'What separates a breaker from a mitigation block?', options: ['A breaker forms after a liquidity sweep', 'Mitigation blocks are always bigger', 'There is no difference'], a: 0, why: 'Breaker = failed block <b>after a sweep</b>. Mitigation = failed block <b>without</b> one.' },
          { q: 'Price returns up into a bearish breaker. A bearish trader looks to…', options: ['Sell, with a stop above the breaker', 'Buy the breakout', 'Ignore it'], a: 0, why: 'The breaker flipped to <b>resistance</b>; it’s a short entry area.' },
        ],
      },
    ],
  },
  {
    id: 'u5',
    title: 'Premium, discount & OTE',
    sub: 'Buying cheap, selling expensive',
    color: '#eab308',
    lessons: [
      {
        id: 'pd',
        title: 'Premium vs discount',
        icon: '🏷️',
        concept: 'pd',
        cards: [
          { h: 'Cheap or expensive?', html: 'Take a dealing range (swing low to swing high) and split it at <b>50%, the equilibrium</b>. Above = <b>premium</b>, below = <b>discount</b>.', ex: D('pdMC') },
          { h: 'The rule', html: '<b>Buy in discount, sell in premium.</b> In a bullish market, wait for price to pull back below 50% before looking for longs. Never buy at the top of the range "because it’s going up".' },
        ],
        drills: [D('pdMC', {}, 4)],
        mc: [
          { q: 'Range: 100 to 200. Price is at 175. It is in…', options: ['Premium', 'Discount', 'Equilibrium'], a: 0, why: 'Equilibrium is 150; 175 is above it: <b>premium</b>.' },
        ],
      },
      {
        id: 'ote',
        title: 'Optimal trade entry',
        icon: '🎯',
        concept: 'ote',
        cards: [
          { h: 'The deep pullback', html: 'Draw a Fibonacci over the swing leg. The <b>OTE zone is the 62%–79% retracement</b>, with <b>70.5%</b> as the sweet spot. It is a deep discount (for longs) inside an impulse.', ex: D('oteTap') },
          { h: 'Why it works', html: 'Entering deep in the pullback keeps your <b>stop small</b> (just beyond the swing) and your <b>reward large</b> (back to the high and beyond). Combine it with a gap or OB in the zone for confluence.' },
        ],
        drills: [D('oteTap', {}, 4)],
        mc: [
          { q: 'Leg from 100 (low) to 200 (high). The 70.5% retracement is at…', options: ['129.5', '170.5', '150'], a: 0, why: '200 − 0.705 × 100 = <b>129.5</b>.' },
        ],
      },
    ],
  },
  {
    id: 'u6',
    title: 'Time & price',
    sub: 'Killzones, Power of 3, Silver Bullet',
    color: '#f97316',
    lessons: [
      {
        id: 'killzones',
        title: 'Sessions & killzones',
        icon: '⏰',
        concept: 'killzones',
        cards: [
          { h: 'When the big moves happen', html: 'Killzones are the windows when London and New York banks are most active (New York time):<br><b>Asian</b> 20:00–00:00 · <b>London</b> 02:00–05:00 · <b>New York AM</b> 07:00–10:00 · <b>London close</b> 10:00–12:00.' },
          { h: 'In Indian time', html: 'Today’s killzones in IST:', live: 'kz' },
          { h: 'Asia sets the range', html: 'The Asian session often builds a range. London frequently <b>sweeps one side of it</b>, and New York often continues or reverses that move.' },
        ],
        drills: [D('kzMC', {}, 4)],
        mc: [
          { q: 'Which killzone overlaps the Indian stock market’s afternoon (roughly 12:30–15:30 IST in winter)?', options: ['London killzone', 'New York AM', 'Asian session'], a: 0, why: 'London 02:00–05:00 NY = <b>12:30–15:30 IST</b> in winter (11:30–14:30 in summer).' },
        ],
      },
      {
        id: 'po3',
        title: 'Power of 3 (AMD)',
        icon: '🔱',
        concept: 'po3',
        cards: [
          { h: 'Every candle tells three stories', html: '<b>Accumulation</b>: quiet range near the open.<br><b>Manipulation</b>: a fake move the wrong way that takes liquidity (the <b>Judas swing</b>).<br><b>Distribution</b>: the real move.', ex: D('amdMC') },
          { h: 'Using it', html: 'On a day you expect to be bullish, look to buy <b>below the open</b> during the manipulation, after sell-side liquidity is swept. A bullish daily candle often makes its <b>low early</b> in the day.' },
        ],
        drills: [D('amdMC', {}, 4)],
        mc: [
          { q: 'Bullish bias. Price opens, then drops below the open and sweeps the Asian low. This is likely…', options: ['Manipulation (Judas swing)', 'Distribution', 'The start of a downtrend, certainly'], a: 0, why: 'A move <b>against</b> your bias that grabs liquidity, early in the session = <b>manipulation</b>.' },
        ],
      },
      {
        id: 'silverbullet',
        title: 'The Silver Bullet',
        icon: '🥈',
        concept: 'silverbullet',
        cards: [
          { h: 'A one-hour setup', html: 'The <b>Silver Bullet</b> is a time-based setup: inside a one-hour window, wait for <b>liquidity to be taken</b>, then a <b>displacement that leaves an FVG</b>, and enter on the return into that gap.' },
          { h: 'The windows (NY time)', html: '<b>03:00–04:00</b> (London) · <b>10:00–11:00</b> (NY AM, the best known) · <b>14:00–15:00</b> (NY PM).<br><br>Target the next obvious liquidity. If nothing sets up in the window, there is no trade.' },
        ],
        drills: [D('kzMC', {}, 1), D('fvgTap', {}, 1)],
        mc: [
          { q: 'The best-known Silver Bullet window is…', options: ['10:00–11:00 New York time', '09:15–10:15 IST', 'Any hour you like'], a: 0, why: 'The NY AM Silver Bullet runs <b>10:00–11:00 New York time</b> (19:30–20:30 IST in summer, 20:30–21:30 in winter).' },
          { q: 'What is the entry in a Silver Bullet setup?', options: ['The FVG created by displacement in the window', 'The first candle of the hour', 'A random limit order'], a: 0, why: 'Liquidity taken → displacement → <b>enter in the FVG</b>.' },
          { q: 'The window ends and no FVG formed after a sweep. You…', options: ['Take no trade', 'Enter anyway', 'Double the size tomorrow'], a: 0, why: 'No setup inside the window = <b>no trade</b>. Discipline is the edge.' },
        ],
      },
    ],
  },
  {
    id: 'u7',
    title: 'The trade model',
    sub: 'Put it together, manage risk',
    color: '#ef4444',
    lessons: [
      {
        id: 'model',
        title: 'The full model',
        icon: '🧩',
        concept: 'model',
        cards: [
          { h: 'The checklist', html: '1. <b>Bias</b> from the higher timeframe (draw on liquidity).<br>2. Wait for a <b>liquidity sweep</b> against it, ideally in a killzone.<br>3. A <b>market structure shift with displacement</b>.<br>4. Enter on the return into the <b>FVG / OB</b>, ideally in discount / OTE.<br>5. <b>Stop</b> beyond the sweep. <b>Target</b> the opposite liquidity.', ex: D('setupMC', { forceKind: 'valid' }) },
          { h: 'Waiting is a position', html: 'If one step is missing (no sweep, no shift, no gap) there is <b>no trade</b>. The model gives you permission to do nothing, which is most of the time.' },
        ],
        drills: [D('setupMC', {}, 4)],
        mc: [
          { q: 'Sweep of sell-side liquidity, then price drifts up slowly without breaking the last lower high. You…', options: ['Wait: no MSS yet', 'Buy immediately', 'Short it'], a: 0, why: 'No market structure shift = no confirmation. <b>Wait.</b>' },
          { q: 'Where does the stop go on a long from the model?', options: ['Just beyond the low that swept the liquidity', 'At the FVG’s CE', 'No stop needed'], a: 0, why: 'If price takes out the sweep low, the idea is <b>wrong</b>. That is your invalidation.' },
        ],
      },
      {
        id: 'risk',
        title: 'Risk, R & sizing',
        icon: '🛡️',
        concept: 'risk',
        cards: [
          { h: 'Think in R', html: '<b>1R</b> = the amount you lose if the stop is hit. A trade that makes three times that is <b>+3R</b>. Measure everything in R and your results become comparable across instruments and sizes.' },
          { h: 'Size from the stop', html: '<b>Shares = (account × risk %) ÷ (entry − stop)</b>.<br>Risking 0.5–1% per trade means a 10-trade losing streak costs ~10%, not your account.' },
          { h: 'Journal it', html: 'Keep a trading journal: log every trade with a screenshot, the setup you saw and the result in R. After 50 trades your own data will tell you which setups actually work <b>for you</b>.' },
        ],
        drills: [D('riskMC', {}, 4)],
        mc: [
          { q: 'You risk 1% per trade. How much of the account do 5 straight losses cost?', options: ['About 4.9%', 'About 50%', 'About 1%'], a: 0, why: '0.99⁵ ≈ 0.951, so roughly <b>4.9%</b>. Small risk keeps you in the game.' },
        ],
      },
    ],
  },
];

export const LESSONS = UNITS.flatMap((u) => u.lessons.map((l) => ({ ...l, unit: u.id })));
export const lessonById = (id) => LESSONS.find((l) => l.id === id);
export const unitById = (id) => UNITS.find((u) => u.id === id);

/** Every drill generator a unit uses (for its unit test). */
export function unitDrills(unit) {
  return unit.lessons.flatMap((l) => l.drills);
}
