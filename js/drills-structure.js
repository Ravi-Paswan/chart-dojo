// Drill generators, sections A (structure & liquidity) and B (imbalance & dealing range) of DRILLS.md.
// Each is pure: (seed, args) → question. Scenes are built bullish and mirrored for the bearish twin.

import { Builder, swings, fvgs, isBear, isBull, instrument, pickInstrument, resample } from './market.js';
import { start, fin, choiceQ, zoneQ, boxOf, bullGap, bearGap, series, firstClose } from './drillkit.js';
import { fromMin } from './time.js';

const SIDE = (mir) => ({
  bias: mir ? 'bearish' : 'bullish', hi: mir ? 'low' : 'high', lo: mir ? 'high' : 'low', highs: mir ? 'lows' : 'highs', lows: mir ? 'highs' : 'lows',
  above: mir ? 'below' : 'above', below: mir ? 'above' : 'below', up: mir ? 'down' : 'up', bull: mir ? 'bear' : 'bull',
  long: mir ? 'short' : 'long', buy: mir ? 'sell' : 'buy', upper: mir ? 'lower' : 'upper', lower: mir ? 'upper' : 'lower',
});
const M = (mir) => (p) => (mir ? -p : p);

/** A slow, overlapping climb: each candle's wicks overlap its neighbours', so no FVG can form. */
function stairs(b, r, n, d) {
  for (let k = 0; k < n; k++) {
    const o = b.p;
    const c = o + d * r.range(0.7, 1.3);
    b.candle(o, c + 0.22 + r() * 0.1, o - 0.22 - r() * 0.1, c);
  }
}

export const STRUCTURE = {
  // ------------------------------------------------------------------------------------- A. structure & liquidity

  /** Is a gap being respected? Bodies inside (wicks may poke) vs bodies closing beyond the far edge. */
  bodyRespect(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const hold = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(4, -1.5);
    b.seg(3, 1.2);
    const lo = b.p + r.range(0.4, 0.6);
    const hi = lo + r.range(1.4, 2.2);
    b.seg(1, lo - 0.3 - b.p);
    const g = bullGap(b, r, lo, hi);
    b.seg(2, r.range(0.7, 1.2), 'n', { floor: hi + 0.2 });
    const k = r.int(3, 5);
    const target = hold ? lo + r.range(0.25, 0.45) * (hi - lo) : lo - r.range(0.4, 0.75);
    const from = b.p;
    for (let j = 1; j <= k; j++) {
      const o = b.p;
      let c = from + ((target - from) * j) / k + (j < k ? r.range(-0.12, 0.12) : 0);
      if (hold) c = Math.max(c, lo + 0.14);
      b.candle(o, Math.max(o, c) + r.range(0.03, 0.18), Math.max(hold ? lo - 0.02 : -Infinity, Math.min(o, c) - r.range(0.03, 0.15)), c);
    }
    if (hold) b.c[b.c.length - 1 - r.int(0, 1)].l = lo - r.range(0.18, 0.45);
    const { candles } = fin(b, mir);
    const m = M(mir);
    const opts = [
      { id: 'y', label: 'Yes: the bodies stay inside, only wicks poke through' },
      { id: 'n', label: 'No: bodies closed beyond the far edge' },
    ];
    return {
      ...choiceQ(r, opts, hold ? 'y' : 'n'),
      concept: 'fvg',
      prompt: `Price is back in the ${mir ? 'bearish' : 'bullish'} fair value gap. Is the gap being <b>respected</b>?`,
      candles,
      inst,
      ann: [{ t: 'box', i1: g.i - 1, i2: 'end', p1: m(lo), p2: m(hi), color: mir ? 'bear' : 'bull', label: 'FVG' }],
      reveal: [{ t: 'hline', p: m(lo), label: 'far edge', from: g.i - 1, color: 'gold' }],
      why: hold
        ? 'Judge by the <b>bodies</b>. A wick through the far edge is permissible: the bulk of the trading stayed inside, so the gap is still being respected.'
        : 'The <b>bodies closed beyond the far edge</b> of the gap. That is not respect: the gap failed to hold price.',
      src: '9@25',
    };
  },

  /** Tap an intermediate-term (or long-term) high / low. */
  hierarchyTap(seed) {
    for (let k = 0; k < 60; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 0);
      b.seg(3, r.range(-1, 1));
      let up = true;
      const legs = r.int(9, 12);
      for (let j = 0; j < legs; j++) {
        b.seg(r.int(2, 4), (up ? 1 : -1) * r.range(1.5, 4.5));
        b.pivot(up ? 'H' : 'L');
        up = !up;
      }
      b.seg(2, (up ? 1 : -1) * 1);
      const raw = b.finish();
      const sth = [];
      for (let i = 1; i < raw.length - 1; i++) if (raw[i].h > raw[i - 1].h && raw[i].h > raw[i + 1].h) sth.push(i);
      const nest = (list) => list.filter((i, j) => j > 0 && j < list.length - 1 && raw[i].h > raw[list[j - 1]].h && raw[i].h > raw[list[j + 1]].h);
      const ith = nest(sth);
      const lth = nest(ith);
      const rank = {};
      sth.forEach((i) => (rank[i] = 1));
      ith.forEach((i) => (rank[i] = 2));
      lth.forEach((i) => (rank[i] = 3));
      const plain = sth.filter((i) => rank[i] === 1);
      if (!ith.length || !plain.length) continue;
      const ask = lth.length && r.chance(0.4) ? 3 : 2;
      const good = ask === 3 ? lth : ith;
      const goodSet = new Set(good);
      const { candles } = fin(b, mir);
      const word = mir ? 'low' : 'high';
      const tag = ['', 'S', 'I', 'L'];
      return {
        concept: 'hierarchy',
        kind: 'candle',
        prompt: ask === 3
          ? `Tap the <b>long-term ${word}</b>: an intermediate-term ${word} with ${mir ? 'higher' : 'lower'} intermediate-term ${word}s on both sides.`
          : `Tap an <b>intermediate-term ${word}</b>: a short-term ${word} (3-candle swing) with ${mir ? 'higher' : 'lower'} short-term ${word}s on both sides.`,
        candles,
        inst,
        ann: [],
        check: (s) => {
          if (!s) return { ok: false };
          if (goodSet.has(s.i)) return { ok: true };
          if (rank[s.i] === 1) return { ok: false, msg: `That is only a short-term ${word}: its neighbouring short-term ${word}s are not both ${mir ? 'higher' : 'lower'}.` };
          if (rank[s.i] === 2 && ask === 3) return { ok: false, msg: `That is an intermediate-term ${word}. The long-term one has ${mir ? 'higher' : 'lower'} intermediate-term ${word}s on both sides.` };
          return { ok: false, msg: `That candle is not a swing ${word} at all.` };
        },
        solve: () => ({ i: good[0] }),
        wrong: () => ({ i: plain[0] }),
        reveal: sth.map((i) => ({ t: 'label', i, p: mir ? candles[i].l : candles[i].h, text: `${tag[rank[i]]}T${mir ? 'L' : 'H'}`, pos: mir ? 'below' : 'above', color: rank[i] === 1 ? 'muted' : rank[i] === 2 ? 'gold' : 'violet' })),
        why: `Short-term ${word}s are any 3-candle swings. An <b>intermediate-term</b> ${word} has ${mir ? 'higher' : 'lower'} short-term ${word}s on both sides; a <b>long-term</b> ${word} has ${mir ? 'higher' : 'lower'} intermediate-term ${word}s on both sides. All of them are labelled.`,
        src: '11@10',
      };
    }
    throw new Error('hierarchyTap: no scene');
  },

  /** The rebalance high of a bearish FVG: weakness, and what a break of it means. */
  hierarchyMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const broken = r.chance(0.5);
      const b = new Builder(r, 8);
      b.seg(3, 1);
      const S0 = b.pivot('H');
      b.seg(4, -3, 'n', { ceil: S0.p - 0.3 });
      b.seg(3, 1.8, 'n', { ceil: S0.p - 0.5 });
      const S2 = b.pivot('H');
      b.seg(2, -0.9, 'n', { ceil: S2.p - 0.2 });
      const hi = b.p - 0.2;
      const lo = hi - r.range(1.3, 1.9);
      const g = bearGap(b, r, lo, hi);
      b.seg(3, -r.range(1.6, 2.4), 'n', { ceil: lo - 0.15 });
      b.seg(r.int(3, 4), lo + r.range(0.3, 0.55) * (hi - lo) - b.p, 'n', { ceil: hi - 0.12 });
      const RB = b.pivot('H');
      if (RB.p >= hi - 0.03 || RB.p <= lo) continue;
      if (broken) {
        b.seg(2, -0.9, 'n', { ceil: RB.p - 0.2 });
        b.seg(3, RB.p + r.range(0.6, 1.0) - b.p, 'n');
      } else {
        b.seg(4, -r.range(2, 3), 'n', { ceil: RB.p - 0.2 });
      }
      const candles = b.finish();
      if (broken && candles[candles.length - 1].c <= RB.p) continue;
      const opts = broken
        ? [
            { id: 'a', label: 'The idea is likely wrong: step aside and wait' },
            { id: 'b', label: 'Add to the short' },
            { id: 'c', label: 'Move the stop higher and hold' },
            { id: 'd', label: 'Nothing has changed' },
          ]
        : [
            { id: 'a', label: 'Extreme weakness: anticipate failure and a break lower' },
            { id: 'b', label: 'Strength: expect a break higher' },
            { id: 'c', label: 'Nothing: it is noise' },
            { id: 'd', label: 'It is automatically a long-term high' },
          ];
      return {
        ...choiceQ(r, opts, 'a'),
        concept: 'hierarchy',
        prompt: broken
          ? 'Your short is based on the <b>rebalance high</b> (where price rebalanced the bearish gap and turned). Price has now traded above it. What now?'
          : 'Price rebalanced the bearish gap and turned down. The <b>rebalance high</b> is not even as high as the short-term high before it. What does that tell you?',
        candles,
        inst,
        ann: [
          { t: 'box', i1: g.i - 1, i2: 'end', p1: lo, p2: hi, color: 'bear', label: 'FVG' },
          { t: 'hline', p: S2.p, label: 'short-term high', from: S2.i, color: 'muted' },
          { t: 'label', i: RB.i, p: RB.p, text: 'rebalance high', pos: 'above', color: 'gold' },
        ],
        reveal: [],
        why: broken
          ? 'The rebalance high is an <b>intermediate-term high</b> that should not be traded through if you are bearish. Once it breaks, the idea is probably flawed: step aside rather than force it.'
          : 'Every rebalance of an imbalance creates an intermediate-term swing. When that high <b>cannot even reach the short-term highs around it</b>, the market is showing extreme weakness: anticipate failure and a break lower.',
        src: broken ? '12@42' : '12@40',
      };
    }
    throw new Error('hierarchyMC: no scene');
  },

  /** Valid MSS? liquidity + close beyond / no liquidity taken / wick only. */
  mssValidMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const kind = r.pick(['valid', 'noliq', 'wick']);
      const b = new Builder(r, 4);
      b.seg(4, 2);
      b.pivot('H');
      b.seg(r.int(4, 5), -r.range(4, 5));
      const L1 = b.pivot('L');
      b.seg(4, r.range(2.2, 3), 'n', { floor: L1.p + 0.3 });
      const H1 = b.pivot('H');
      b.seg(r.int(3, 4), L1.p + 0.7 - b.p, 'n', { floor: L1.p + 0.25, ceil: H1.p - 0.1 });
      let runI;
      if (kind === 'noliq') {
        b.seg(2, r.range(0.1, 0.3), 'n', { floor: L1.p + 0.4, ceil: H1.p - 0.2 });
        runI = b.i;
        b.pivot('L');
      } else {
        b.seg(2, -r.range(1.1, 1.6), 'n', { ceil: H1.p - 0.1 });
        runI = b.i;
        if (b.c[runI].l >= L1.p - 0.3) b.c[runI].l = L1.p - r.range(0.4, 0.8);
        b.pivot('L');
      }
      if (kind === 'wick') {
        b.seg(3, H1.p - 0.5 - b.p, 'n', { ceil: H1.p - 0.15 });
        const o = b.p;
        b.candle(o, H1.p + r.range(0.3, 0.6), o - 0.1, H1.p - r.range(0.2, 0.45));
        b.seg(2, -r.range(0.6, 1.0), 'n', { ceil: H1.p - 0.15 });
      } else {
        b.seg(3, H1.p - b.p + r.range(1.2, 2), 'i');
        b.seg(2, -r.range(0.5, 0.9), 'n', { floor: H1.p - 0.5 });
      }
      const raw = b.finish();
      if (kind === 'noliq' && raw.slice(L1.i + 1).some((c) => c.l <= L1.p)) continue;
      if (kind !== 'noliq' && raw[runI].l >= L1.p) continue;
      const closes = firstClose(raw, H1.i + 1, (c) => c.c > H1.p);
      if (kind === 'wick' && closes >= 0) continue;
      if (kind !== 'wick' && (closes < 0 || closes <= runI)) continue;
      const { candles } = fin(b, mir);
      const m = M(mir);
      const s = SIDE(mir);
      const opts = [
        { id: 'valid', label: 'Valid MSS' },
        { id: 'noliq', label: 'Not valid: no liquidity was taken first' },
        { id: 'wick', label: 'Not valid: only a wick through, no close beyond' },
      ];
      return {
        ...choiceQ(r, opts, kind),
        concept: 'mss',
        prompt: `A possible ${mir ? 'bearish' : 'bullish'} market structure shift. Is it <b>valid</b>?`,
        candles,
        inst,
        ann: [
          { t: 'hline', p: m(L1.p), label: `old ${s.lo}`, from: L1.i, color: 'muted' },
          { t: 'hline', p: m(H1.p), label: `short-term ${s.hi}`, from: H1.i, color: 'muted' },
        ],
        reveal: kind === 'valid' ? [{ t: 'mark', i: runI, color: 'violet' }, { t: 'mark', i: closes, color: 'gold' }] : kind === 'wick' ? [{ t: 'mark', i: runI, color: 'violet' }] : [],
        why: {
          valid: `The ${s.lo === 'low' ? 'sell' : 'buy'} stops beyond the old ${s.lo} were taken, then an energetic move <b>closed ${s.above} the short-term ${s.hi}</b>. Both conditions are met.`,
          noliq: `Price broke the short-term ${s.hi}, but it <b>never took the liquidity beyond the old ${s.lo}</b> first. No liquidity taken, no MSS.`,
          wick: `Liquidity was taken, but price only <b>wicked through</b> the short-term ${s.hi} and closed back. ICT wants an energetic move that closes beyond it.`,
        }[kind],
        src: kind === 'wick' ? '6@19' : '3@10',
      };
    }
    throw new Error('mssValidMC: no scene');
  },

  /** Most likely draw on liquidity, given the bias and what was already taken. */
  drawMC(seed) {
    const { r, inst } = start(seed);
    const b = new Builder(r, 3);
    const top = 6;
    const bot = 0;
    b.seg(3, -2);
    for (let k = 0; k < 2; k++) {
      b.seg(r.int(3, 4), top + r.range(-0.06, 0.06) - b.p, 'n', { ceil: top + 0.1 });
      b.pivot('H');
      b.seg(r.int(3, 4), bot + r.range(-0.06, 0.06) - b.p, 'n', { floor: bot - 0.1 });
      b.pivot('L');
    }
    b.seg(3, 3 - b.p, 'n', { floor: bot + 0.4, ceil: top - 0.4 });
    const candles = b.finish();
    const ctx = r.pick([
      { a: 'ssl', t: 'Bias: <b>bearish</b>. The buy stops above the equal highs were already run at the London open.' },
      { a: 'ssl', t: 'Bias: <b>bearish</b>. The daily draw is an old low below; price just failed at the equal highs.' },
      { a: 'bsl', t: 'Bias: <b>bullish</b>. The sell stops below the equal lows were swept this morning.' },
      { a: 'bsl', t: 'Bias: <b>bullish</b>. The daily draw is an old high above; price is holding above the equal lows.' },
    ]);
    const opts = [
      { id: 'ssl', label: 'The sell stops below the equal lows' },
      { id: 'bsl', label: 'The buy stops above the equal highs' },
      { id: 'mid', label: 'The middle of the range' },
      { id: 'none', label: 'Nowhere in particular: draws are random' },
    ];
    return {
      ...choiceQ(r, opts, ctx.a),
      concept: 'liquidity',
      prompt: 'Where is price <b>most likely drawing</b> next?',
      context: ctx.t,
      candles,
      inst,
      levels: [top + 1.2, bot - 1.2],
      ann: [
        { t: 'hline', p: top, label: 'relatively equal highs', color: 'muted' },
        { t: 'hline', p: bot, label: 'relatively equal lows', color: 'muted' },
      ],
      reveal: [{ t: 'hline', p: ctx.a === 'ssl' ? bot : top, label: ctx.a === 'ssl' ? 'draw: sell-side liquidity' : 'draw: buy-side liquidity', color: 'gold', dash: false }],
      why: `Price draws to liquidity (or an imbalance) in the direction of the bias. With a ${ctx.a === 'ssl' ? 'bearish' : 'bullish'} bias the draw is the <b>${ctx.a === 'ssl' ? 'sell stops below the equal lows' : 'buy stops above the equal highs'}</b>; liquidity that was already taken no longer pulls.`,
      src: '7@3',
    };
  },

  /** Which of two scenes fits a bearish (bullish) day? Buy-side first then down, or the low first then up. */
  orderOfLiquidityMC(seed) {
    const { r, inst } = start(seed, { tfs: ['15m'] });
    const first = r.pick(['bear', 'bull']);
    const pats = [first, first === 'bear' ? 'bull' : 'bear'];
    const b = new Builder(r, 0);
    const scenes = [];
    for (const p of pats) {
      const s0 = b.i + 1;
      const O = b.p;
      const d = p === 'bear' ? 1 : -1;
      b.seg(3, r.range(-0.3, 0.3), 'c');
      b.seg(3, O + d * r.range(1.8, 2.4) - b.p, 'n');
      b.seg(5, O - d * r.range(3.5, 4.5) - b.p, 'i');
      b.seg(2, d * 0.5, 'n');
      scenes.push({ p, s0, e: b.i, O });
    }
    const candles = b.finish();
    const ask = r.pick(['bear', 'bull']);
    const letter = (p) => (scenes[0].p === p ? 'A' : 'B');
    const opts = [{ id: 'A', label: 'Scene A' }, { id: 'B', label: 'Scene B' }];
    return {
      ...choiceQ(r, opts, letter(ask), { keepOrder: true }),
      concept: 'liquidity',
      prompt: `Two sessions. Which one has the order of liquidity of a <b>${ask === 'bear' ? 'bearish' : 'bullish'} day</b>?`,
      candles,
      inst,
      ann: scenes.flatMap((s, k) => [
        { t: 'region', i1: s.s0, i2: s.e, color: 'muted', op: 0.05, label: k ? 'B' : 'A' },
        { t: 'hline', p: s.O, label: 'open', from: s.s0, to: s.e, color: 'muted' },
      ]),
      reveal: [],
      why: ask === 'bear'
        ? 'A bearish day runs the <b>buy-side first</b>: a false rally above the open, then the real delivery lower. Taking the low first and then rallying is the bullish order.'
        : 'A bullish day takes the <b>sell-side first</b>: a false drop below the open, then the real delivery higher. Running the highs first and selling off is the bearish order.',
      src: '25@21',
    };
  },

  /** Sweep (beyond and back) or run (through and continue)? */
  sweepOrRun(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const sweep = r.chance(0.5);
    const b = new Builder(r, 2);
    b.seg(3, 2);
    const H = b.pivot('H');
    b.seg(4, -2.5, 'n', { ceil: H.p - 0.2 });
    b.seg(3, H.p - 0.5 - b.p, 'n', { ceil: H.p - 0.15 });
    const o = b.p;
    if (sweep) {
      b.candle(o, H.p + r.range(0.3, 0.7), o - 0.1, H.p - r.range(0.25, 0.5));
      b.seg(3, -r.range(1.5, 2.5), 'n', { ceil: H.p - 0.15 });
    } else {
      b.candle(o, H.p + r.range(0.45, 0.7), o - 0.05, H.p + r.range(0.3, 0.42));
      b.seg(4, r.range(2.5, 4), 'i');
    }
    const { candles } = fin(b, mir);
    const s = SIDE(mir);
    const opts = [
      { id: 'sweep', label: 'Sweep: beyond the level, then back into the range' },
      { id: 'run', label: 'Run: through the level, and it kept going' },
    ];
    return {
      ...choiceQ(r, opts, sweep ? 'sweep' : 'run', { keepOrder: true }),
      concept: 'sweep',
      prompt: `Price traded through the old ${s.hi}. Was that a <b>sweep</b> or a <b>run</b>?`,
      candles,
      inst,
      ann: [{ t: 'hline', p: M(mir)(H.p), label: `old ${s.hi}`, from: H.i, color: 'muted' }],
      reveal: [],
      why: sweep
        ? `A <b>sweep</b> trades just beyond the ${s.hi}, takes the stops and reverses back into the range. Your plan then looks for the reversal setup.`
        : `A <b>run</b> goes straight through the ${s.hi} and keeps going: an expansion. The level was just a waypoint; fading it would be fighting the move.`,
      src: '23@5',
    };
  },

  /** Asia / London session highs and lows on an NY-time chart. */
  levelMapTap(seed) {
    for (let k = 0; k < 60; k++) {
      const { r } = start(seed + k * 7919);
      const inst = pickInstrument(r, { names: ['ES', 'NQ', 'EURUSD', 'GBPUSD'], tfs: ['15m'] });
      const b = new Builder(r, 0);
      b.seg(4, r.range(-0.5, 0.5));
      b.seg(8, r.range(-0.6, 0.6), 'c');
      b.seg(10, r.range(-2, 2));
      b.seg(10, r.range(-2, 2));
      const d = r.chance(0.5) ? 1 : -1;
      b.seg(6, d * r.range(2.5, 3.5));
      b.seg(6, -d * r.range(1.8, 2.6));
      const ls = b.c.slice(32, 44);
      const lH = Math.max(...ls.map((c) => c.h));
      const lL = Math.min(...ls.map((c) => c.l));
      b.seg(12, (lH + lL) / 2 - b.p + r.range(-0.4, 0.4), 'n', { floor: lL + 0.15, ceil: lH - 0.15 });
      const candles = b.finish();
      const hi = (a, z) => Math.max(...candles.slice(a, z + 1).map((c) => c.h));
      const lo = (a, z) => Math.min(...candles.slice(a, z + 1).map((c) => c.l));
      const lv = [
        { id: 'asiaH', name: 'Asia session high', p: hi(4, 11), e: 11 },
        { id: 'asiaL', name: 'Asia session low', p: lo(4, 11), e: 11 },
        { id: 'lonH', name: 'London session high', p: hi(32, 43), e: 43 },
        { id: 'lonL', name: 'London session low', p: lo(32, 43), e: 43 },
      ];
      // every level must stand clear of the others (and not be traded through later)
      if (lv.some((a, i) => lv.some((z, j) => i !== j && Math.abs(a.p - z.p) < 0.75))) continue;
      if (hi(12, 55) >= lv[0].p || lo(12, 55) <= lv[1].p) {
        // Asia extremes taken later are still levels, but keep the picture clean for learners
        if (r.chance(0.7)) continue;
      }
      const all = [...candles.map((c) => c.h), ...candles.map((c) => c.l)];
      const top = Math.max(...all);
      const bot = Math.min(...all);
      let mid = null;
      for (let t = 0; t < 30 && mid == null; t++) {
        const p = r.range(bot + 0.4, top - 0.4);
        if (lv.every((x) => Math.abs(x.p - p) > 0.75)) mid = p;
      }
      if (mid == null) continue;
      const target = r.pick(lv);
      const others = r.shuffle(lv.filter((x) => x !== target)).slice(0, 2);
      const z = [target, ...others].map((x) => ({ good: x === target, p1: x.p - 0.22, p2: x.p + 0.22, i1: x.e + 1, i2: 'end', tag: x.id }));
      z.push({ good: false, p1: mid - 0.22, p2: mid + 0.22, i1: 44, i2: 'end', tag: 'mid' });
      const q = zoneQ(r, z);
      const times = candles.map((_, i) => fromMin(18 * 60 + i * 15));
      return {
        ...q,
        concept: 'levels',
        prompt: `The chart starts at 18:00 New York time. Tap the <b>${target.name}</b>.`,
        candles,
        inst,
        times,
        ann: q.zoneAnn,
        reveal: [
          { t: 'region', i1: 4, i2: 11, color: 'violet', op: 0.08, label: 'Asia 19–21' },
          { t: 'region', i1: 32, i2: 43, color: 'blue', op: 0.08, label: 'London 02–05' },
          ...lv.map((x) => ({ t: 'hline', p: x.p, from: x.e - 6, label: x.name.replace(' session', ''), color: x === target ? 'gold' : 'muted' })),
        ],
        why: 'Session extremes are liquidity pools that get swept or run. In New York time: <b>Asia 19:00–21:00</b>, <b>London 02:00–05:00</b>, New York 07:00–10:00. Mark them every day, together with the previous days\' highs and lows.',
        src: '3@33',
      };
    }
    throw new Error('levelMapTap: no scene');
  },

  /** Internal vs external range liquidity. */
  irlErlTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 4);
    b.seg(4, 2);
    const H = b.pivot('H');
    b.seg(5, -H.p + r.range(-0.2, 0.2), 'n', { ceil: H.p - 0.2 });
    const L = b.pivot('L');
    b.seg(2, r.range(0.9, 1.3), 'n', { floor: L.p + 0.2 });
    const lo = b.p + 0.3;
    const hi = lo + r.range(0.8, 1.2);
    const g = bullGap(b, r, lo, hi);
    b.seg(3, H.p - r.range(0.7, 1.1) - b.p, 'n', { floor: hi + 0.15, ceil: H.p - 0.3 });
    b.seg(3, hi + r.range(0.5, 0.9) - b.p, 'n', { floor: hi + 0.2, ceil: H.p - 0.3 });
    const { candles } = fin(b, mir);
    const m = M(mir);
    const top = mir ? -L.p : H.p;
    const bot = mir ? -H.p : L.p;
    const ask = r.pick(['internal', 'below', 'above']);
    const zones = [
      { tag: 'internal', p1: m(lo), p2: m(hi), i1: g.i - 1, i2: 'end' },
      { tag: 'below', p1: bot - 1.3, p2: bot - 0.25, i1: L.i - 2, i2: 'end' },
      { tag: 'above', p1: top + 0.25, p2: top + 1.3, i1: H.i - 2, i2: 'end' },
    ].map((z) => ({ ...z, good: z.tag === ask }));
    const q = zoneQ(r, zones);
    return {
      ...q,
      concept: 'irl',
      prompt: ask === 'internal' ? 'Tap the <b>internal range liquidity</b>.' : `Tap the <b>external range liquidity ${ask}</b> the range.`,
      candles,
      inst,
      levels: [top + 1.4, bot - 1.4],
      ann: [{ t: 'hline', p: top, label: 'range high', color: 'muted' }, { t: 'hline', p: bot, label: 'range low', color: 'muted' }, ...q.zoneAnn],
      reveal: [],
      why: '<b>Internal</b> range liquidity sits inside the leg: short-term highs and lows or imbalances like this FVG. <b>External</b> range liquidity is the stops beyond the range\'s extremes. A typical plan: partial at the internal target, final at the external one.',
      src: '6@45',
    };
  },

  /** Tap the third drive into an old high. */
  threeDrivesTap(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 4);
      b.seg(3, 2);
      const OH = b.pivot('H');
      b.seg(5, -OH.p + r.range(-0.3, 0.3));
      b.pivot('L');
      const drives = [];
      let h = OH.p - r.range(3.2, 3.8);
      let low = b.p;
      for (let j = 0; j < 3; j++) {
        b.seg(3, h - b.p, 'n', { ceil: OH.p - 0.6 });
        drives.push(b.pivot('H'));
        if (j < 2) {
          b.seg(3, Math.max(low + 0.6, h - r.range(1.6, 2.2)) - b.p, 'n', { floor: low + 0.3, ceil: h - 0.2 });
          low = b.pivot('L').p;
          h += r.range(0.9, 1.2);
        }
      }
      b.seg(3, -r.range(2.5, 3.5), 'i');
      const raw = b.finish();
      const d = drives.map((x) => x.i);
      if (!(raw[d[0]].h < raw[d[1]].h && raw[d[1]].h < raw[d[2]].h && raw[d[2]].h < OH.p - 0.3)) continue;
      if (raw.slice(d[2] + 1).some((c) => c.h >= raw[d[2]].h)) continue;
      const { candles } = fin(b, mir);
      const s = SIDE(mir);
      return {
        concept: 'liquidity',
        kind: 'candle',
        prompt: `Price presses toward an old ${s.hi} in stages. Tap the <b>third drive</b>.`,
        candles,
        inst,
        ann: [{ t: 'hline', p: M(mir)(OH.p), label: `old ${s.hi}`, from: OH.i, color: 'muted' }],
        check: (x) => {
          if (x && x.i === d[2]) return { ok: true };
          if (x && (x.i === d[0] || x.i === d[1])) return { ok: false, msg: `That is drive ${x.i === d[0] ? 1 : 2}. The third is the last, ${mir ? 'lowest' : 'highest'} swing before the drop.` };
          return { ok: false };
        },
        solve: () => ({ i: d[2] }),
        wrong: () => ({ i: d[1] }),
        reveal: d.map((i, j) => ({ t: 'label', i, p: mir ? candles[i].l : candles[i].h, text: String(j + 1), pos: mir ? 'below' : 'above', color: 'gold' })),
        why: `Three successively ${mir ? 'lower lows' : 'higher highs'} press toward the old ${s.hi}; each takes the stops of traders who faded the last one. The third drive <b>does not need to take the old ${s.hi}</b>: liquidity is already being taken in stages. You still wait for displacement and an FVG.`,
        src: '5@17',
      };
    }
    throw new Error('threeDrivesTap: no scene');
  },

  /** After a purge of sell stops in discount, the revert target. */
  purgeRevertMC(seed) {
    const { r } = start(seed);
    const inst = instrument(r.pick(['ES', 'NQ']), 'Daily');
    const b = new Builder(r, 0);
    b.seg(6, r.range(6, 8));
    const top = b.p;
    b.seg(3, -r.range(1, 1.6));
    const hi3 = Math.max(...b.c.slice(-3).map((c) => c.h));
    const lo3 = Math.min(...b.c.slice(-3).map((c) => c.l));
    const o = b.p;
    b.candle(o, o + r.range(0.4, 0.8), lo3 - r.range(0.4, 0.8), o + r.range(0.3, 0.7));
    const pi = b.i;
    const candles = b.finish();
    const opts = [
      { id: 'a', label: 'The highest high of the last three days' },
      { id: 'b', label: 'The low of the week' },
      { id: 'c', label: 'The purge low itself' },
      { id: 'd', label: 'The midnight opening price' },
    ];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'liquidity',
      prompt: 'Daily chart, in a deep discount of the range. Today <b>purged the short-term low</b> (the marked candle). What does purge-and-revert target?',
      candles,
      inst,
      ann: [{ t: 'mark', i: pi, color: 'violet' }, { t: 'hline', p: lo3, label: 'short-term low', from: pi - 3, color: 'muted' }],
      reveal: [{ t: 'hline', p: hi3, label: 'high of the last 3 days', from: pi - 3, color: 'gold', dash: false }],
      why: 'When price <b>purges sell-side liquidity</b> in a deep discount, it tends to <b>revert to the highest high of the last three days</b>, where shorts have trailed their buy stops. Use it inside a discount and narrative, not on its own.',
      src: '19@83',
    };
  },

  // ------------------------------------------------------------------------------------- B. imbalance & range

  /** Which candle edges bound the gap? */
  fvgEdgesMC(seed) {
    const { r, inst } = start(seed);
    const bear = r.chance(0.5);
    const askTop = r.chance(0.5);
    const b = new Builder(r, 4);
    let g;
    if (bear) {
      b.seg(5, r.range(1.5, 2.5));
      const hi = b.p - 0.3;
      g = bearGap(b, r, hi - r.range(0.9, 1.4), hi);
      b.seg(2, -r.range(0.6, 1), 'n', { ceil: g.lo - 0.1 });
    } else {
      b.seg(5, -r.range(1.5, 2.5));
      const lo = b.p + 0.3;
      g = bullGap(b, r, lo, lo + r.range(0.9, 1.4));
      b.seg(2, r.range(0.6, 1), 'n', { floor: g.hi + 0.1 });
    }
    const candles = b.finish();
    const ans = bear ? (askTop ? 'c1l' : 'c3h') : askTop ? 'c3l' : 'c1h';
    const opts = [
      { id: 'c1l', label: "Candle 1's low" },
      { id: 'c1h', label: "Candle 1's high" },
      { id: 'c3l', label: "Candle 3's low" },
      { id: 'c3h', label: "Candle 3's high" },
    ];
    const lab = (i, t) => ({ t: 'label', i, p: bear ? candles[i].h : candles[i].l, text: t, pos: bear ? 'above' : 'below', color: 'muted' });
    return {
      ...choiceQ(r, opts, ans),
      concept: 'fvg',
      prompt: `The <b>${askTop ? 'top' : 'bottom'}</b> of this ${bear ? 'bearish' : 'bullish'} fair value gap is…`,
      candles,
      inst,
      ann: [lab(g.i - 1, '1'), lab(g.i, '2'), lab(g.i + 1, '3'), { t: 'box', i1: g.i - 1, i2: 'end', p1: g.lo, p2: g.hi, color: bear ? 'bear' : 'bull' }],
      reveal: [],
      why: bear
        ? 'A bearish FVG runs from <b>candle 1\'s low</b> (the top) down to <b>candle 3\'s high</b> (the bottom): the price range that only candle 2 traded through.'
        : 'A bullish FVG runs from <b>candle 1\'s high</b> (the bottom) up to <b>candle 3\'s low</b> (the top): the price range that only candle 2 traded through.',
      src: '6@11',
    };
  },

  /** Price trades into a gap (not through it) and continues: no full fill needed. */
  fvgFillMC(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(4, -1.5);
    b.seg(2, 0.8);
    const lo = b.p + 0.3;
    const hi = lo + r.range(1.3, 1.9);
    const g = bullGap(b, r, lo, hi);
    b.seg(3, r.range(1, 1.6), 'n', { floor: hi + 0.15 });
    const depth = r.range(0.3, 0.6);
    b.seg(3, hi - depth * (hi - lo) - b.p, 'n', { floor: hi - depth * (hi - lo) - 0.02 });
    b.seg(4, r.range(2.5, 3.5), 'i');
    const { candles } = fin(b, mir);
    const v = r.chance(0.5);
    const opts = v
      ? [
          { id: 'a', label: 'No: trading into it was enough' },
          { id: 'b', label: 'Yes: price must reach the far edge first' },
          { id: 'c', label: 'Yes: price must close beyond it first' },
          { id: 'd', label: 'Only if the gap is on the 1-minute chart' },
        ]
      : [
          { id: 'a', label: 'The draw mattered more than a full rebalance' },
          { id: 'b', label: 'The gap is now invalid' },
          { id: 'c', label: 'Price must come back and fill it before going further' },
          { id: 'd', label: 'The gap was never a real gap' },
        ];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'fvg',
      prompt: v ? 'Price traded into the gap, but not through it, then continued. <b>Did the gap need to fill completely?</b>' : `Price only reached part of the gap, then ${mir ? 'dropped' : 'rallied'} hard. What does that show?`,
      candles,
      inst,
      ann: [{ t: 'box', i1: g.i - 1, i2: 'end', p1: M(mir)(lo), p2: M(mir)(hi), color: mir ? 'bear' : 'bull', label: 'FVG' }],
      reveal: [],
      why: 'ICT does not insist that every imbalance fully rebalances. Price only needs to <b>trade into</b> the gap; where it is drawing matters more. Waiting for a full fill is how you miss the move.',
      src: '38@5',
    };
  },

  /** Two gaps in the leg: enter at the near one, stop beyond the far one. */
  twoFvgMC(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(3, 1);
    b.seg(3, -2);
    b.pivot('L');
    b.seg(2, 0.8);
    const lo1 = b.p + 0.3;
    const g1 = bullGap(b, r, lo1, lo1 + r.range(0.4, 0.6));
    b.seg(1, 0.25, 'n', { floor: g1.hi + 0.1 });
    const lo2 = Math.max(b.p + 0.15, g1.hi + 0.5);
    const g2 = bullGap(b, r, lo2, lo2 + r.range(0.9, 1.3));
    b.seg(3, r.range(1.4, 2), 'i');
    b.pivot('H');
    b.seg(2, g2.hi + r.range(0.4, 0.7) - b.p, 'n', { floor: g2.hi + 0.25 });
    const { candles } = fin(b, mir);
    const s = SIDE(mir);
    const m = M(mir);
    const near = s.upper;
    const far = s.lower;
    const opts = [
      { id: 'a', label: `Enter at the ${near} gap; stop ${s.below} the ${far} gap` },
      { id: 'b', label: `Enter only at the ${far} gap; stop just ${s.below} it` },
      { id: 'c', label: `Enter at the ${near} gap; stop between the two gaps` },
      { id: 'd', label: 'Skip it: two gaps cancel each other out' },
    ];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'fvg',
      prompt: `You want to ${s.long === 'long' ? 'buy' : 'sell'} the retrace. The leg left <b>two gaps</b>. How do you place the order?`,
      candles,
      inst,
      ann: [
        { t: 'box', i1: g1.i - 1, i2: 'end', p1: m(g1.lo), p2: m(g1.hi), color: 'muted', label: `${far} gap` },
        { t: 'box', i1: g2.i - 1, i2: 'end', p1: m(g2.lo), p2: m(g2.hi), color: mir ? 'bear' : 'bull', label: `${near} gap` },
      ],
      reveal: [],
      why: `With a second small gap beyond yours, expect price may stab into it. <b>Enter on the nearer (${near}) gap</b> so you don't miss the fill, and <b>put the stop ${s.below} the far (${far}) gap</b> so a run into it doesn't knock you out.`,
      src: '21@20',
    };
  },

  /** Search 5 → 4 → 3 → 2 → 1 minute for the first gap in the leg. */
  topDownMC(seed) {
    const { r } = start(seed);
    const inst = pickInstrument(r, { names: ['ES', 'NQ'], tfs: ['1m'] });
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(8, r.range(-0.6, 0.6), 'c');
    b.seg(3, -r.range(1.2, 1.8));
    b.pivot('L');
    const legS = b.i + 1;
    const style = r.pick(['i', 'n', 'c', 'n']);
    b.seg(r.int(10, 15), r.range(4, 6), style);
    const legE = b.i;
    b.seg(5, -r.range(1, 1.8));
    const raw = b.finish();
    const tfs = [5, 4, 3, 2, 1];
    const found = tfs.map((k) => {
      const res = resample(raw, k);
      return fvgs(res, 0.08).some((f) => f.dir === 'bull' && f.i * k <= legE && f.i * k + k - 1 >= legS);
    });
    const firstK = tfs.find((k, j) => found[j]);
    const ans = firstK ? String(firstK) : 'none';
    const { candles } = fin(b, mir);
    const opts = [...tfs.map((k) => ({ id: String(k), label: `The ${k}-minute gap` })), { id: 'none', label: 'No trade' }];
    const scan = tfs.map((k, j) => `<li><b>${k}m</b>: ${found[j] ? 'FVG inside the leg' : 'no gap'}</li>`).join('');
    const gaps1 = fvgs(raw, 0.08).filter((f) => f.dir === 'bull' && f.i >= legS && f.i <= legE);
    return {
      ...choiceQ(r, opts, ans, { keepOrder: true }),
      concept: 'fvg',
      prompt: 'You have the displacement leg (shaded). Your scan for a fair value gap inside it found the results below. <b>Which do you use?</b>',
      context: `<ul class="scan">${scan}</ul>`,
      candles,
      inst,
      ann: [{ t: 'region', i1: legS, i2: legE, color: 'blue', op: 0.07, label: 'displacement leg' }],
      reveal: gaps1.map((f) => ({ t: 'box', i1: f.i - 1, i2: f.i + 1, p1: M(mir)(f.lo), p2: M(mir)(f.hi), color: 'gold' })),
      why: firstK
        ? `Search <b>5 → 4 → 3 → 2 → 1 minute</b> and <b>stop at the first timeframe that shows a gap</b> inside the leg. Here that is the ${firstK}-minute chart, so there is no need to go lower.`
        : 'No gap on the 5, 4, 3, 2 or even the 1-minute chart inside the leg. <b>If the 1-minute has no FVG, you don\'t have a trade.</b>',
      src: '10@38',
    };
  },

  /** Which FVG is in the right half of the displacement leg? */
  premiumFilterMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const kind = r.pick(['oneGood', 'oneBad', 'mixed', 'twoBad']);
      const b = new Builder(r, 2);
      b.seg(4, -2);
      const L = b.pivot('L');
      const R = r.range(7.5, 9);
      const plan = {
        oneGood: [{ f: r.range(0.2, 0.32), good: true }],
        oneBad: [{ f: r.range(0.64, 0.78), good: false }],
        mixed: [{ f: r.range(0.2, 0.32), good: true }, { f: r.range(0.66, 0.78), good: false }],
        twoBad: [{ f: r.range(0.58, 0.63), good: false }, { f: r.range(0.79, 0.84), good: false }],
      }[kind];
      let floor = L.p + 0.1;
      const gaps = [];
      let bad = false;
      for (const pl of plan) {
        const s = r.range(0.45, 0.65);
        const lo = L.p + pl.f * R - s / 2;
        const d = lo - 0.25 - b.p;
        if (d > 0.05) b.seg(Math.max(1, Math.round(d / 0.9)), d, 'n', { floor });
        else if (d < -0.3) bad = true;
        gaps.push({ ...bullGap(b, r, lo, lo + s), good: pl.good });
        floor = lo + s + 0.12;
      }
      if (bad) continue;
      const d = L.p + R - b.p;
      b.seg(Math.max(2, Math.round(d / 0.9)), d, 'n', { floor });
      const H = b.pivot('H');
      b.seg(2, -0.12 * R, 'n', { floor: Math.max(floor + 0.1, H.p - 0.2 * R) });
      const raw = b.finish();
      if (Math.max(...raw.map((c) => c.h)) > H.p + 1e-9) continue;
      const mid = L.p + R / 2;
      if (gaps.some((g) => (g.hi <= mid) !== g.good)) continue;
      const { candles } = fin(b, mir);
      const m = M(mir);
      const named = gaps.map((g, j) => ({ ...g, id: 'AB'[j] }));
      const good = named.find((g) => g.good);
      const opts = [...named.map((g) => ({ id: g.id, label: `Gap ${g.id}` })), { id: 'none', label: named.length > 1 ? 'Neither: no gap is in the right half' : 'None: the gap is in the wrong half' }];
      const s = SIDE(mir);
      return {
        ...choiceQ(r, opts, good ? good.id : 'none', { keepOrder: true }),
        concept: 'pd',
        prompt: `Bias is ${s.bias}. The displacement leg is measured. Which FVG <b>qualifies for a ${s.long}</b>?`,
        candles,
        inst,
        ann: [
          { t: 'hline', p: m(H.p), label: `leg ${s.hi}`, from: L.i, color: 'muted' },
          { t: 'hline', p: m(L.p), label: `leg ${s.lo}`, from: L.i, color: 'muted' },
          { t: 'hline', p: m(mid), label: '50%', from: L.i, color: 'gold', dash: false },
          ...named.map((g) => ({ t: 'box', i1: g.i - 1, i2: 'end', p1: m(g.lo), p2: m(g.hi), color: mir ? 'bear' : 'bull', label: g.id })),
        ],
        reveal: [],
        why: good
          ? `For a ${s.long} the gap must sit ${mir ? 'at or above' : 'at or below'} <b>50% of the displacement leg</b> (${mir ? 'premium' : 'discount'}). Gap ${good.id} does; ${named.length > 1 ? 'the other is in the wrong half.' : 'so it qualifies.'}`
          : `Every gap here is in the ${mir ? 'discount (lower)' : 'premium (upper)'} half of the leg. You only ${mir ? 'sell in premium' : 'buy in discount'}: <b>no trade</b>.`,
        src: '25@38',
      };
    }
    throw new Error('premiumFilterMC: no scene');
  },

  /** Anchor the fib on bodies (normal) or wicks (FOMC)? */
  anchorMC(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const fomc = r.chance(0.5);
    const b = new Builder(r, 2);
    b.seg(4, -2);
    let o = b.p;
    b.candle(o, o + 0.2, o - r.range(1.4, 2), o - 0.25);
    const L = b.pivot('L');
    b.seg(6, r.range(5.5, 7));
    o = b.p;
    b.candle(o, o + r.range(1.4, 2), o - 0.15, o + 0.3);
    const H = b.pivot('H');
    b.seg(3, -r.range(1.2, 1.8));
    const { candles } = fin(b, mir);
    const lowI = mir ? H.i : L.i;
    const highI = mir ? L.i : H.i;
    const bodyHi = Math.max(candles[highI].o, candles[highI].c);
    const bodyLo = Math.min(candles[lowI].o, candles[lowI].c);
    const opts = [
      { id: 'b', label: 'Bodies: the highest and lowest open or close' },
      { id: 'w', label: 'Wicks: the extremes of the range' },
      { id: 'm', label: 'The midpoint of each candle' },
    ];
    return {
      ...choiceQ(r, opts, fomc ? 'w' : 'b'),
      concept: 'fib',
      prompt: 'You are about to draw the fib on this swing. <b>Where do you anchor it?</b>',
      context: fomc ? 'Context: <b>FOMC afternoon</b> (statement at 14:00), a high-volatility event.' : 'Context: a <b>normal session</b>, no major news.',
      candles,
      inst,
      ann: [],
      reveal: [
        { t: 'hline', p: bodyHi, label: 'body high', from: lowI, color: fomc ? 'muted' : 'gold' },
        { t: 'hline', p: bodyLo, label: 'body low', from: lowI, color: fomc ? 'muted' : 'gold' },
        { t: 'hline', p: candles[highI].h, label: 'wick high', from: lowI, color: fomc ? 'gold' : 'muted' },
        { t: 'hline', p: candles[lowI].l, label: 'wick low', from: lowI, color: fomc ? 'gold' : 'muted' },
      ],
      why: fomc
        ? 'On high-volatility events like <b>FOMC</b>, the whole range is in play, so ICT anchors on the <b>wick extremes</b>.'
        : 'In normal conditions ICT anchors on the <b>bodies</b>: the highest open or close to the lowest open or close. Wicks are a distraction from the bulk of the trading.',
      src: fomc ? '23@12' : '16@9',
    };
  },

  /** Which candidate range is the current dealing range? */
  rangePickMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 6);
      b.seg(3, 2);
      const H0 = b.pivot('H');
      b.seg(4, -r.range(5, 6), 'n', { ceil: H0.p - 0.2 });
      const L0 = b.pivot('L');
      b.seg(4, r.range(2.5, 3.2), 'n', { floor: L0.p + 0.3, ceil: H0.p - 1 });
      const H1 = b.pivot('H');
      b.seg(4, L0.p - r.range(1, 1.6) - b.p, 'n', { ceil: H1.p - 0.2 });
      const L1 = b.pivot('L');
      b.seg(6, H0.p - r.range(0.6, 1.2) - L1.p, 'n', { floor: L1.p + 0.3 });
      const H2 = b.pivot('H');
      b.seg(3, -r.range(1.8, 2.6), 'n', { floor: L1.p + 1.5, ceil: H2.p - 0.2 });
      const raw = b.finish();
      if (raw.slice(H2.i + 1).some((c) => c.h >= H2.p) || raw.slice(L1.i + 1).some((c) => c.l <= L1.p)) continue;
      const { candles } = fin(b, mir);
      const z = (a, e, good, tag) => {
        const bx = boxOf(candles, a, e, 0.08);
        return { ...bx, good, tag };
      };
      const zones = [z(L1.i, H2.i, true, 'current'), z(H0.i, L0.i, false, 'old1'), z(L0.i, H1.i, false, 'old2'), z(H1.i, L1.i, false, 'old3')];
      const q = zoneQ(r, zones);
      const s = SIDE(mir);
      return {
        ...q,
        concept: 'pd',
        prompt: `Price is retracing after a ${mir ? 'drop' : 'rally'}. Which box is the <b>current dealing range</b>?`,
        candles,
        inst,
        ann: q.zoneAnn,
        reveal: [{ t: 'hline', p: mir ? -((L1.p + H2.p) / 2) : (L1.p + H2.p) / 2, from: L1.i, label: 'equilibrium', color: 'gold' }],
        why: `The dealing range is the <b>most recent swing ${s.lo} to swing ${s.hi} that started the current move</b>: the newest, most energetic leg. Older swings no longer frame where price is cheap or expensive.`,
        src: '19@93',
      };
    }
    throw new Error('rangePickMC: no scene');
  },

  /** Name the PD array in context. */
  pdArrayMC(seed) {
    const { r } = start(seed);
    const P = { d: 'A discount array: a place to look to buy', p: 'A premium array: a place to look to sell', s: 'Suspect: a discount array sitting in premium', n: 'Not a PD array' };
    const v = r.pick([
      { q: 'The narrative is <b>bullish</b>. Price retraces down to an <b>old high that was broken</b> earlier. That level is…', a: 'd', why: 'When the narrative says price draws higher, a broken old high can act as <b>support: a discount array</b>.', src: '16@35' },
      { q: 'The narrative is <b>bearish</b>. Price rallies into a <b>bearish fair value gap</b> in the upper half of the range. That gap is…', a: 'p', why: 'A bearish FVG in premium is a <b>premium array</b>: a place to look to sell, in the right half of the range.', src: '16@50' },
      { q: 'The narrative is <b>bullish</b>, but the bullish order block you are watching sits in the <b>premium half</b> of the dealing range. It is…', a: 's', why: 'A discount array inside discount is high probability; a discount array sitting in <b>premium is suspect</b>. Combine range position with the array.', src: '16@50' },
      { q: 'The narrative is <b>bullish</b> and price is in discount. Below price is a <b>bullish fair value gap</b>. That gap is…', a: 'd', why: 'A bullish FVG in discount is a <b>discount array</b>: buy discount arrays in discount.', src: '16@50' },
    ]);
    const opts = Object.entries(P).map(([id, label]) => ({ id, label }));
    return { ...choiceQ(r, opts, v.a), concept: 'pd', prompt: v.q, reveal: [], why: v.why, src: v.src };
  },

  /** Tap the order block's mean threshold (its 50%). */
  meanThresholdTap(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 3);
      b.seg(4, 2);
      b.pivot('H');
      b.seg(3, -r.range(2, 2.6));
      const o0 = b.p;
      b.candle(o0, o0 + 0.45, o0 - 0.1, o0 + 0.32);
      const ob = series(b, r, r.int(2, 3), 1);
      b.pivot('L');
      b.seg(3, r.range(3.5, 4.5), 'i');
      b.seg(3, -r.range(0.8, 1.2), 'n', { floor: b.c[ob.e].h + 0.6 });
      const raw = b.finish();
      if (!raw.slice(ob.s, ob.e + 1).every(isBear)) continue;
      const { candles } = fin(b, mir);
      const bx = boxOf(candles, ob.s, ob.e, 0);
      const mean = (bx.lo + bx.hi) / 2;
      const all = candles.flatMap((c) => [c.h, c.l]);
      const span = Math.max(...all) - Math.min(...all);
      const tol = Math.max(0.12 * (bx.hi - bx.lo), span * 0.025);
      return {
        concept: 'ob',
        kind: 'point',
        prompt: `The ${mir ? 'bearish' : 'bullish'} order block is boxed. Tap its <b>mean threshold</b>.`,
        candles,
        inst,
        levels: [],
        ann: [{ t: 'box', i1: ob.s, i2: 'end', p1: bx.lo, p2: bx.hi, color: mir ? 'bear' : 'bull', label: 'order block' }],
        check: (s) => {
          if (!s) return { ok: false };
          if (Math.abs(s.p - mean) <= tol) return { ok: true };
          if (s.p > bx.hi || s.p < bx.lo) return { ok: false, msg: 'That is outside the order block. The mean threshold is inside it, at its halfway point.' };
          return { ok: false, msg: `Close: the mean threshold is exactly halfway between the block's ${mir ? 'low and high' : 'high and low'}.` };
        },
        solve: () => ({ i: ob.s, p: mean }),
        wrong: () => ({ i: ob.s, p: bx.hi + tol * 3 + 0.2 }),
        reveal: [{ t: 'hline', p: mean, label: 'mean threshold 50%', from: ob.s, color: 'gold', dash: false }],
        why: 'The <b>mean threshold</b> is the 50% (median) of the order block. If the block is going to hold, price should not close beyond it.',
        src: '19@79',
      };
    }
    throw new Error('meanThresholdTap: no scene');
  },

  /** Which candidate is a valid order block? Imbalance after it vs none vs a lone candle. */
  obValidMC(seed) {
    for (let k = 0; k < 60; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 0);
      b.seg(3, 1.6);
      const lone = b.i + 1;
      const lo0 = b.p;
      b.candle(lo0, lo0 + 0.12, lo0 - 0.7, lo0 - 0.55);
      stairs(b, r, 6, 0.38);
      const cand = {};
      for (const kind of r.shuffle(['good', 'slow'])) {
        b.seg(3, -r.range(2, 2.6));
        const o0 = b.p;
        b.candle(o0, o0 + 0.45, o0 - 0.1, o0 + 0.32);
        const sr = series(b, r, r.int(2, 3), 1);
        if (kind === 'good') {
          const lo = b.p + 0.25;
          const g = bullGap(b, r, lo, lo + r.range(0.7, 1.1));
          b.seg(2, r.range(0.8, 1.2), 'i');
          cand.good = { ...sr, g };
        } else {
          stairs(b, r, r.int(8, 10), 0.3);
          cand.slow = sr;
        }
        b.seg(2, 0.6);
      }
      const raw = b.finish();
      const gapsAfter = (e) => fvgs(raw, 0.1).some((f) => f.dir === 'bull' && f.i > e && f.i <= e + 5);
      if (!isBear(raw[lone]) || isBear(raw[lone + 1]) || isBear(raw[lone - 1])) continue;
      if (!raw.slice(cand.good.s, cand.good.e + 1).every(isBear) || !raw.slice(cand.slow.s, cand.slow.e + 1).every(isBear)) continue;
      if (!gapsAfter(cand.good.e) || gapsAfter(cand.slow.e) || gapsAfter(lone)) continue;
      const { candles } = fin(b, mir);
      const zones = [
        { ...boxOf(candles, cand.good.s, cand.good.e), good: true, tag: 'good' },
        { ...boxOf(candles, cand.slow.s, cand.slow.e), good: false, tag: 'slow' },
        { ...boxOf(candles, lone, lone), good: false, tag: 'lone' },
      ];
      const q = zoneQ(r, zones);
      const tagOf = Object.fromEntries(q.zoneList.map((z) => [z.id, z.tag]));
      const word = mir ? 'up-close' : 'down-close';
      return {
        ...q,
        check: (s) => {
          if (!s) return { ok: false };
          const t = tagOf[s.zone];
          if (t === 'good') return { ok: true };
          if (t === 'slow') return { ok: false, msg: 'Price left that series slowly, with overlapping candles: no imbalance, so no order block.' };
          return { ok: false, msg: `A single ${word} candle in the middle of a move is not an order block.` };
        },
        concept: 'ob',
        prompt: `Which box is a <b>valid ${mir ? 'bearish' : 'bullish'} order block</b>?`,
        candles,
        inst,
        ann: q.zoneAnn,
        reveal: [{ t: 'box', i1: cand.good.g.i - 1, i2: cand.good.g.i + 1, p1: M(mir)(cand.good.g.lo), p2: M(mir)(cand.good.g.hi), color: 'gold', label: 'imbalance' }],
        why: `An order block is the series of ${word} candles before a displacement, and it is <b>only valid because price left it with an imbalance</b>. "Without the imbalance there is no order block." A slow exit or a lone candle mid-trend doesn't qualify.`,
        src: '18@42',
      };
    }
    throw new Error('obValidMC: no scene');
  },

  /** Is institutional order flow still intact? */
  orderFlowMC(seed) {
    for (let k = 0; k < 60; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const kind = r.pick(['hold', 'raid', 'warn']);
      const b = new Builder(r, 0);
      b.seg(4, 3);
      let D;
      if (kind === 'warn') {
        b.seg(3, 1.4);
        const o = b.p;
        b.candle(o, o + 0.1, o - 0.45, o - 0.35);
        D = b.i;
      } else {
        b.seg(3, -1.6);
        const o = b.p;
        b.candle(o, o + 0.1, o - 0.6, o - 0.45);
        D = b.i;
        b.pivot('L');
      }
      const dLow = () => b.c[D].l;
      b.seg(5, r.range(3, 4), 'n', { floor: dLow() + 0.3 });
      b.pivot('H');
      if (kind === 'hold') {
        b.seg(4, dLow() + r.range(0.15, 0.35) - b.p, 'n', { floor: dLow() + 0.12 });
        b.seg(2, r.range(1, 1.5), 'i');
      } else if (kind === 'raid') {
        b.seg(3, dLow() + 0.5 - b.p, 'n', { floor: dLow() + 0.2 });
        const o = b.p;
        b.candle(o, o + 0.2, dLow() - r.range(0.2, 0.4), dLow() + r.range(0.35, 0.55));
        b.seg(2, r.range(1, 1.5), 'i');
      } else {
        b.seg(4, dLow() - r.range(0.7, 1.1) - b.p, 'n');
        b.seg(2, -0.6);
      }
      const raw = b.finish();
      if (!isBear(raw[D])) continue;
      const after = raw.slice(D + 2);
      const broke = after.some((c) => c.l < raw[D].l);
      const closedBelow = after.some((c) => c.c < raw[D].l);
      if (kind === 'hold' && broke) continue;
      if (kind === 'raid' && (!broke || closedBelow)) continue;
      if (kind === 'warn' && !closedBelow) continue;
      if (kind === 'warn' && raw[D - 1].l >= raw[D].l) continue; // not a swing low: no short-term low right there
      const { candles } = fin(b, mir);
      const s = SIDE(mir);
      const opts = [
        { id: 'hold', label: `Healthy: the ${mir ? 'up' : 'down'}-close candle held` },
        { id: 'raid', label: `Still healthy: a stop raid on the short-term ${s.lo} beside it` },
        { id: 'warn', label: 'Warning: order flow has broken' },
      ];
      return {
        ...choiceQ(r, opts, kind, { keepOrder: true }),
        concept: 'orderflow',
        prompt: `${mir ? 'Bearish' : 'Bullish'} swing. The marked ${mir ? 'up' : 'down'}-close candle should <b>${mir ? 'resist' : 'support'}</b> price. Price came back to it. Is the move still healthy?`,
        candles,
        inst,
        ann: [{ t: 'mark', i: D, color: 'gold' }],
        reveal: [{ t: 'hline', p: mir ? candles[D].h : candles[D].l, from: D, label: `candle ${s.lo}`, color: 'muted' }],
        why: {
          hold: `In a ${s.bias} swing, ${mir ? 'up' : 'down'}-close candles act as ${mir ? 'speed bumps' : 'support'}. Price came back into it and <b>held</b>: order flow is intact, keep trusting the move.`,
          raid: `Price dipped just ${s.below} the candle, but a <b>short-term ${s.lo} sat right there</b>: a stop raid, then re-accumulation. That is permissible.`,
          warn: `Price traded and closed ${s.below} the candle with <b>no short-term ${s.lo} nearby</b> to explain it. Institutional order flow has broken: reduce or exit.`,
        }[kind],
        src: kind === 'raid' ? '12@53' : '12@49',
      };
    }
    throw new Error('orderFlowMC: no scene');
  },

  /** Tap the breaker. */
  breakerTap(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 5);
      b.seg(3, 1);
      const H = b.pivot('H');
      b.seg(3, -r.range(2.4, 3), 'n', { ceil: H.p - 0.2 });
      const o = b.p;
      b.candle(o, o + 0.1, o - r.range(0.8, 1), o - r.range(0.6, 0.75));
      const L = b.pivot('L');
      b.seg(4, H.p + r.range(1, 1.6) - b.p, 'n', { floor: L.p + 0.3 });
      const HH = b.pivot('H');
      b.seg(3, L.p - r.range(1.2, 1.8) - b.p, 'i');
      const brk = b.i;
      b.seg(3, L.p - r.range(0.05, 0.3) - b.p, 'n', { ceil: L.p + 0.25 });
      const raw = b.finish();
      if (!isBear(raw[L.i]) || HH.p <= H.p + 0.3) continue;
      if (firstClose(raw, HH.i + 1, (c) => c.c < L.p) < 0) continue;
      const { candles } = fin(b, mir);
      const zones = [
        { ...boxOf(candles, L.i, L.i), good: true, tag: 'breaker' },
        { ...boxOf(candles, HH.i, HH.i), good: false, tag: 'run' },
        { ...boxOf(candles, H.i, H.i), good: false, tag: 'high' },
        { ...boxOf(candles, brk, brk), good: false, tag: 'break' },
      ];
      const q = zoneQ(r, zones);
      const s = SIDE(mir);
      return {
        ...q,
        concept: 'breaker',
        prompt: `${s.lo === 'low' ? 'Low, high, higher high, then a break below the low' : 'High, low, lower low, then a break above the high'}. Tap the <b>${mir ? 'bullish' : 'bearish'} breaker</b>.`,
        candles,
        inst,
        ann: [{ t: 'hline', p: M(mir)(L.p), label: `swing ${s.lo}`, from: L.i, color: 'muted' }, ...q.zoneAnn],
        reveal: [{ t: 'label', i: L.i, p: mir ? candles[L.i].h : candles[L.i].l, text: 'breaker: needs narrative', pos: mir ? 'above' : 'below', color: 'gold' }],
        why: `The ${mir ? 'up' : 'down'}-close candle at the swing ${s.lo} should have ${mir ? 'resisted' : 'supported'} price. After the run on ${mir ? 'sell' : 'buy'}-side liquidity and the break ${s.below} the ${s.lo}, it flips: that candle is the <b>breaker</b>. Without a clear draw on liquidity it is a guess, not a setup.`,
        src: '39@20',
      };
    }
    throw new Error('breakerTap: no scene');
  },
};
