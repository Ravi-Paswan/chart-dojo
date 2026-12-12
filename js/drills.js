// Chart Dojo — question generators. Every generator is pure: (seed, args) → question.
//
// question = {
//   concept, prompt (html), kind: 'choice' | 'zone' | 'candle' | 'point',
//   candles?, inst?, ann? (shown while answering), levels? (prices that must be visible),
//   options? [{id, label}] (choice), zones? (zone ids, drawn on the chart as ann {t:'zone'}),
//   check(sel) → {ok, msg?}, reveal: ann shown after answering, why: html explanation,
//   solve() → a correct selection, wrong() → an incorrect selection (both used by tests)
// }
// Selections: choice {choice}, zone {zone}, candle {i}, point {i, p}.
// Optional: times (NY 'HH:MM' per candle, drawn on the x-axis), src ('ep@minute' source for the explanation).

import { makeRng, Builder, mirrorCandles, swings, fvgs, structureLabels, pickInstrument, isBear, isBull } from './market.js';
import { TIME } from './content.js';
import { inline } from './md.js';
import { fromMin, toMin } from './time.js';

const LETTERS = ['A', 'B', 'C', 'D'];

function start(seed) {
  const r = makeRng(seed);
  return { r, inst: pickInstrument(r) };
}

function fin(b, mir) {
  const c = b.finish();
  if (!mir) return { candles: c, piv: b.piv.map((p) => ({ ...p })) };
  return { candles: mirrorCandles(c), piv: b.piv.map((p) => ({ i: p.i, type: p.type === 'H' ? 'L' : 'H', p: -p.p })) };
}

function choiceQ(r, options, answer, extra) {
  const opts = r.shuffle(options);
  return {
    kind: 'choice',
    options: opts,
    check: (s) => ({ ok: !!s && s.choice === answer }),
    solve: () => ({ choice: answer }),
    wrong: () => ({ choice: opts.find((o) => o.id !== answer).id }),
    answerLabel: options.find((o) => o.id === answer).label,
    ...extra,
  };
}

/** zones: [{good, p1, p2, i1, i2}] → letters assigned in a random order. */
function zoneQ(r, zones, extra) {
  const z = r.shuffle(zones).map((zz, k) => ({ ...zz, id: LETTERS[k] }));
  const good = z.find((zz) => zz.good).id;
  return {
    kind: 'zone',
    zones: z.map((zz) => zz.id),
    zoneList: z,
    zoneAnn: z.map((zz) => ({ t: 'zone', id: zz.id, i1: zz.i1, i2: zz.i2, p1: zz.p1, p2: zz.p2, color: 'blue' })),
    check: (s) => ({ ok: !!s && s.zone === good }),
    solve: () => ({ zone: good }),
    wrong: () => ({ zone: z.find((zz) => !zz.good).id }),
    answerLabel: `Zone ${good}`,
    ...extra,
  };
}

function pivotTags(piv) {
  return structureLabels(piv).map((p) => ({ t: 'label', i: p.i, p: p.p, text: p.label, pos: p.type === 'H' ? 'above' : 'below', color: 'muted' }));
}

// ------------------------------------------------------------------------------------- shared scenes

/** Rising structure: L0, H1, L1, H2 … Each pullback stays above the previous low (higher lows). */
function upTrend(b, r, legs, { endOnHigh = true, style = 'n' } = {}) {
  b.seg(r.int(3, 4), -r.range(1.5, 2.5));
  const pv = [b.pivot('L')];
  let lastL = pv[0].p;
  let lastH = null;
  for (let k = 0; k < legs; k++) {
    const H = lastH == null ? lastL + r.range(4, 6) : lastH + r.range(1.5, 3);
    b.seg(r.int(3, 5), H - b.p, style);
    pv.push(b.pivot('H'));
    lastH = pv[pv.length - 1].p;
    if (k === legs - 1 && endOnHigh) break;
    const nl = Math.min(lastL + r.range(1.3, 2.8), lastH - 2);
    b.seg(r.int(3, 4), nl - b.p, 'n', { floor: lastL + 0.3 });
    pv.push(b.pivot('L'));
    lastL = pv[pv.length - 1].p;
  }
  return pv;
}

function firstClose(c, from, pred) {
  for (let i = from; i < c.length; i++) if (pred(c[i])) return i;
  return -1;
}

// ---------------------------------------------------------------------------------------- generators

export const DRILLS = {
  /** Which labelled point is the open / high / low / close? */
  candleAnatomy(seed) {
    const { r, inst } = start(seed);
    const b = new Builder(r, 0);
    b.seg(6, r.range(-1.5, 1.5), 'n');
    const bull = r.chance(0.5);
    const o = b.p;
    const body = r.range(3, 4) * (bull ? 1 : -1);
    const c = o + body;
    const top = Math.max(o, c);
    const bot = Math.min(o, c);
    b.candle(o, top + r.range(1.3, 1.9), bot - r.range(1.3, 1.9), c);
    const k = b.i;
    const cd = b.c[k];
    const ask = r.pick(['open', 'close', 'high', 'low']);
    const level = { high: cd.h, low: cd.l, open: cd.o, close: cd.c }[ask];
    const pts = [cd.h, top, bot, cd.l];
    const zones = pts.map((p) => ({ good: Math.abs(p - level) < 1e-9, p1: p - 0.28, p2: p + 0.28, i1: k + 1, i2: k + 1 }));
    const names = { high: 'HIGH', low: 'LOW', open: 'OPEN', close: 'CLOSE' };
    const q = zoneQ(r, zones, {});
    return {
      ...q,
      concept: 'candles',
      prompt: `The last candle is <b>${bull ? 'bullish (green)' : 'bearish (red)'}</b>. Which point is its <b>${names[ask]}</b>?`,
      candles: b.finish(),
      inst,
      ann: [{ t: 'mark', i: k, color: 'muted' }, ...q.zoneAnn],
      reveal: [
        { t: 'hline', p: cd.h, label: 'high', from: k - 2, color: 'muted' },
        { t: 'hline', p: cd.o, label: 'open', from: k - 2, color: 'blue' },
        { t: 'hline', p: cd.c, label: 'close', from: k - 2, color: 'gold' },
        { t: 'hline', p: cd.l, label: 'low', from: k - 2, color: 'muted' },
      ],
      why: bull
        ? 'A bullish candle <b>opens at the bottom of its body and closes at the top</b>. The wick tips are the high and the low: prices that traded but were rejected.'
        : 'A bearish candle <b>opens at the top of its body and closes at the bottom</b>. The wick tips are the high and the low: prices that traded but were rejected.',
    };
  },

  /** Tap any fractal swing high / low. */
  swingTap(seed, { type } = {}) {
    const { r, inst } = start(seed);
    const t = type || r.pick(['H', 'L']);
    const b = new Builder(r, 0);
    let up = r.chance(0.5);
    for (let k = 0; k < 7; k++) {
      b.seg(r.int(3, 5), (up ? 1 : -1) * r.range(2.5, 5.5));
      b.pivot(up ? 'H' : 'L');
      up = !up;
    }
    b.seg(2, (up ? 1 : -1) * 1.2);
    const candles = b.finish();
    const sw = swings(candles, 2);
    const list = t === 'H' ? sw.hi : sw.lo;
    const set = new Set(list);
    const word = t === 'H' ? 'swing high' : 'swing low';
    return {
      concept: 'swings',
      kind: 'candle',
      prompt: `Tap any <b>${word}</b>: a candle whose ${t === 'H' ? 'high is above' : 'low is below'} the 2 candles on each side.`,
      candles,
      inst,
      ann: [],
      check: (s) => {
        if (s && set.has(s.i)) return { ok: true };
        if (s && list.some((i) => Math.abs(i - s.i) === 1)) return { ok: false, msg: `Close! The candle right next to it has the ${t === 'H' ? 'higher high' : 'lower low'}.` };
        return { ok: false };
      },
      solve: () => ({ i: list[Math.floor(list.length / 2)] }),
      wrong: () => {
        for (let i = 0; i < candles.length; i++) if (!set.has(i)) return { i };
        return { i: 0 };
      },
      reveal: list.map((i) => ({ t: 'label', i, p: t === 'H' ? candles[i].h : candles[i].l, text: t === 'H' ? '▼' : '▲', pos: t === 'H' ? 'above' : 'below', color: 'gold' })),
      why: `Swing points are where price turned. Traders put stop orders just beyond them, so swing ${t === 'H' ? 'highs' : 'lows'} become <b>liquidity</b> later. All ${list.length} valid ones are marked.`,
    };
  },

  /** Bullish, bearish or ranging structure? */
  trendMC(seed) {
    const { r, inst } = start(seed);
    const kind = r.pick(['up', 'down', 'range']);
    const b = new Builder(r, 2);
    if (kind === 'range') {
      b.seg(3, -2);
      b.pivot('L');
      for (let k = 0; k < 3; k++) {
        b.seg(r.int(3, 5), 6 + r.range(-0.4, 0.4) - b.p);
        b.pivot('H');
        b.seg(r.int(3, 5), r.range(-0.4, 0.4) - b.p);
        b.pivot('L');
      }
      b.seg(3, 2.5);
    } else {
      upTrend(b, r, 3, { endOnHigh: false });
      b.seg(3, r.range(1, 2));
    }
    const { candles, piv } = fin(b, kind === 'down');
    const options = [
      { id: 'up', label: 'Bullish: higher highs & higher lows' },
      { id: 'down', label: 'Bearish: lower highs & lower lows' },
      { id: 'range', label: 'Ranging: no clear direction' },
    ];
    return {
      ...choiceQ(r, options, kind),
      concept: 'structure',
      prompt: 'Read the swings. What is the <b>market structure</b>?',
      candles,
      inst,
      ann: [],
      reveal: pivotTags(piv),
      why: {
        up: 'Each high beats the last (HH) and each pullback holds above the previous low (HL). That is a <b>bullish</b> structure: look for longs.',
        down: 'Each high is lower (LH) and each low is lower (LL). That is a <b>bearish</b> structure: look for shorts.',
        range: 'Highs stall at the same area and lows hold at the same area. Price is <b>ranging</b>: liquidity builds above and below the range.',
      }[kind],
    };
  },

  /** Which leg shows displacement? */
  dispZones(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(3, -1.2);
    const order = r.shuffle(['i', 'c']);
    const legs = [];
    order.forEach((style, k) => {
      const s = b.i + 1;
      const d = r.range(4.2, 5.2);
      if (style === 'i') b.seg(3, d, 'i');
      else b.seg(r.int(8, 10), d, 'c');
      legs.push({ style, s, e: b.i });
      if (k === 0) b.seg(4, -r.range(2, 2.6));
    });
    b.seg(3, -1.2);
    const { candles } = fin(b, mir);
    const zones = legs.map((L) => {
      let lo = Infinity;
      let hi = -Infinity;
      for (let i = L.s; i <= L.e; i++) {
        lo = Math.min(lo, candles[i].l);
        hi = Math.max(hi, candles[i].h);
      }
      return { good: L.style === 'i', i1: L.s, i2: L.e, p1: lo - 0.2, p2: hi + 0.2 };
    });
    const q = zoneQ(r, zones, {});
    const imp = legs.find((L) => L.style === 'i');
    const gaps = fvgs(candles, 0.1).filter((f) => f.i >= imp.s && f.i <= imp.e);
    return {
      ...q,
      concept: 'displacement',
      prompt: 'Both legs travel about the same distance. Which one shows <b>displacement</b>?',
      candles,
      inst,
      ann: q.zoneAnn,
      reveal: gaps.map((f) => ({ t: 'box', i1: f.i - 1, i2: Math.min(candles.length - 1, f.i + 3), p1: f.lo, p2: f.hi, color: mir ? 'bear' : 'bull', label: 'FVG' })),
      why: 'Displacement is a <b>fast, one-sided move with big bodies and small wicks</b>. It usually leaves fair value gaps behind. The slow, overlapping grind covers the same distance with no urgency, so it carries no "smart money" signature.',
    };
  },

  /** Where is buy-side / sell-side liquidity resting? */
  liqZones(seed, { side } = {}) {
    const { r, inst } = start(seed);
    const s = { buy: 'bsl', sell: 'ssl' }[side] || side || r.pick(['bsl', 'ssl']);
    const b = new Builder(r, 3);
    const highs = [];
    const lows = [];
    for (let k = 0; k < 3; k++) {
      b.seg(r.int(3, 4), 6 + r.range(-0.3, 0.3) - b.p);
      highs.push(b.pivot('H').p);
      b.seg(r.int(3, 4), r.range(-0.3, 0.3) - b.p);
      lows.push(b.pivot('L').p);
    }
    b.seg(4, 3 - b.p);
    const candles = b.finish();
    const top = Math.max(...highs);
    const bot = Math.min(...lows);
    const n = candles.length;
    const zones = [
      { good: s === 'bsl', p1: top + 0.25, p2: top + 1.5, i1: n - 9, i2: 'end' },
      { good: s === 'ssl', p1: bot - 1.5, p2: bot - 0.25, i1: n - 9, i2: 'end' },
      { good: false, p1: 2.3, p2: 3.7, i1: n - 9, i2: 'end' },
    ];
    const q = zoneQ(r, zones, {});
    return {
      ...q,
      concept: 'liquidity',
      prompt: `Where is <b>${s === 'bsl' ? 'buy-side' : 'sell-side'} liquidity</b> resting?`,
      candles,
      inst,
      ann: q.zoneAnn,
      levels: [top + 1.6, bot - 1.6],
      reveal: [
        { t: 'hline', p: top, label: 'BSL: buy stops above highs', color: 'bull' },
        { t: 'hline', p: bot, label: 'SSL: sell stops below lows', color: 'bear' },
      ],
      why: s === 'bsl'
        ? '<b>Buy-side liquidity</b> sits <b>above highs</b>: shorts place their stop-losses there (a stop on a short is a buy order) and breakout traders put buy orders there too.'
        : '<b>Sell-side liquidity</b> sits <b>below lows</b>: longs place their stop-losses there (a stop on a long is a sell order) and breakdown traders put sell orders there too.',
    };
  },

  /** Tap one of the equal highs / lows. */
  eqTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 2);
    const nH = 4;
    const pair = r.shuffle([0, 1, 2, 3]).slice(0, 2).sort();
    const eqLevel = 6.5;
    const hs = [];
    b.seg(3, -2);
    b.pivot('L');
    for (let k = 0; k < nH; k++) {
      const target = pair.includes(k) ? eqLevel + r.range(-0.05, 0.05) : eqLevel - r.range(1.4, 2.4);
      b.seg(r.int(3, 4), target - b.p, 'n', { ceil: eqLevel + 0.25 });
      hs.push(b.pivot('H'));
      b.seg(r.int(3, 4), r.range(-0.5, 0.8) - b.p, 'n', { ceil: eqLevel });
      b.pivot('L');
    }
    b.seg(3, 2);
    const { candles } = fin(b, mir);
    const ans = pair.map((k) => hs[k].i);
    const lvl = (c) => (mir ? c.l : c.h);
    const target = mir ? -eqLevel : eqLevel;
    return {
      concept: 'eq',
      kind: 'candle',
      prompt: `Tap one of the <b>equal ${mir ? 'lows' : 'highs'}</b>: the ${mir ? 'double bottom' : 'double top'} where stop orders pile up.`,
      candles,
      inst,
      ann: [],
      check: (s) => {
        if (!s) return { ok: false };
        if (ans.includes(s.i)) return { ok: true };
        if (ans.some((i) => Math.abs(i - s.i) === 1) && Math.abs(lvl(candles[s.i]) - target) < 0.4) return { ok: true };
        return { ok: false, msg: `That ${mir ? 'low' : 'high'} stands alone. Look for two ${mir ? 'lows' : 'highs'} at almost exactly the same price.` };
      },
      solve: () => ({ i: ans[0] }),
      wrong: () => ({ i: hs[[0, 1, 2, 3].find((k) => !pair.includes(k))].i }),
      reveal: [{ t: 'hline', p: target, label: mir ? 'equal lows = SSL' : 'equal highs = BSL', color: 'gold' }, ...ans.map((i) => ({ t: 'mark', i, color: 'gold' }))],
      why: `Equal (or "relatively equal") ${mir ? 'lows' : 'highs'} look like strong ${mir ? 'support' : 'resistance'} to most traders, so stops cluster just ${mir ? 'below' : 'above'} them. That makes them an obvious <b>liquidity pool</b>, a magnet price often runs before reversing.`,
    };
  },

  /** Tap the candle that swept liquidity. */
  sweepTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 4);
    b.seg(4, 2);
    b.pivot('H');
    b.seg(4, -b.p + r.range(-0.2, 0.2));
    const L1 = b.pivot('L');
    b.seg(4, 5.5 - b.p, 'n', { floor: L1.p });
    b.pivot('H');
    b.seg(r.int(3, 4), L1.p + 0.7 - b.p, 'n', { floor: L1.p + 0.2 });
    const o = b.p;
    const c = o + r.range(0.15, 0.5);
    b.candle(o, c + 0.15, L1.p - r.range(0.5, 1.0), c);
    const sw = b.i;
    b.seg(3, r.range(3, 4), 'i');
    b.seg(2, -0.8, 'n', { floor: L1.p + 0.6 });
    const { candles } = fin(b, mir);
    const lv = mir ? -L1.p : L1.p;
    return {
      concept: 'sweep',
      kind: 'candle',
      prompt: `Tap the candle that <b>swept ${mir ? 'buy-side' : 'sell-side'} liquidity</b> (a stop hunt) before the reversal.`,
      candles,
      inst,
      ann: [],
      check: (s) => {
        if (s && s.i === sw) return { ok: true };
        if (s && s.i === L1.i) return { ok: false, msg: `That candle <i>created</i> the ${mir ? 'high' : 'low'}. The sweep is the later candle that wicks beyond it and closes back inside.` };
        return { ok: false };
      },
      solve: () => ({ i: sw }),
      wrong: () => ({ i: L1.i }),
      reveal: [{ t: 'hline', p: lv, label: mir ? 'old high (BSL)' : 'old low (SSL)', from: L1.i, color: 'muted' }, { t: 'mark', i: sw, color: 'violet' }, { t: 'label', i: sw, p: mir ? candles[sw].h : candles[sw].l, text: 'sweep', pos: mir ? 'above' : 'below', color: 'violet' }],
      why: `The sweep candle trades <b>${mir ? 'above the old high' : 'below the old low'}</b> (triggering the stops parked there), then <b>closes back inside</b>. Taking that liquidity fuels the move the other way.`,
    };
  },

  /** Tap inside a bullish / bearish FVG. */
  fvgTap(seed, { dir } = {}) {
    for (let k = 0; k < 30; k++) {
      const { r, inst } = start(seed + k * 7919);
      const d = dir || r.pick(['bull', 'bear']);
      const mir = d === 'bear';
      const b = new Builder(r, 0);
      for (let leg = 0; leg < 3; leg++) {
        b.seg(r.int(3, 5), -r.range(1.5, 2.5));
        b.seg(3, r.range(3.5, 5), 'i');
      }
      b.seg(3, -1.5);
      const { candles } = fin(b, mir);
      const all = fvgs(candles, 0.08);
      const mine = all.filter((f) => f.dir === d);
      const big = mine.filter((f) => f.size >= 0.35);
      if (!big.length) continue;
      const hit = (s, f) => Math.abs(s.i - f.i) <= 1 && s.p >= f.lo - Math.max(0.15, f.size * 0.2) && s.p <= f.hi + Math.max(0.15, f.size * 0.2);
      const best = big.reduce((a, f) => (f.size > a.size ? f : a));
      return {
        concept: 'fvg',
        kind: 'point',
        prompt: `Tap inside a <b>${d === 'bull' ? 'bullish' : 'bearish'} fair value gap</b>: the gap between candle 1's ${d === 'bull' ? 'high' : 'low'} and candle 3's ${d === 'bull' ? 'low' : 'high'}.`,
        candles,
        inst,
        ann: [],
        check: (s) => {
          if (!s) return { ok: false };
          if (mine.some((f) => hit(s, f))) return { ok: true };
          if (all.some((f) => f.dir !== d && hit(s, f))) return { ok: false, msg: `That's a ${d === 'bull' ? 'bearish' : 'bullish'} gap. Look for one left by a ${d === 'bull' ? 'rally' : 'drop'}.` };
          return { ok: false };
        },
        solve: () => ({ i: best.i, p: (best.lo + best.hi) / 2 }),
        wrong: () => {
          const i = candles.findIndex((c, j) => !all.some((f) => Math.abs(f.i - j) <= 2));
          const j = i < 0 ? 0 : i;
          return { i: j, p: candles[j].h + 3 };
        },
        reveal: [
          ...mine.filter((f) => f.size >= 0.15).map((f) => ({ t: 'box', i1: f.i - 1, i2: Math.min(candles.length - 1, f.i + 4), p1: f.lo, p2: f.hi, color: d === 'bull' ? 'bull' : 'bear', label: f === best ? '' : 'FVG' })),
          { t: 'mark', i: best.i - 1, color: 'gold' },
          { t: 'mark', i: best.i + 1, color: 'gold' },
          { t: 'label', i: best.i - 1, p: d === 'bull' ? candles[best.i - 1].l : candles[best.i - 1].h, text: d === 'bull' ? 'c1 high' : 'c1 low', pos: d === 'bull' ? 'below' : 'above', color: 'gold' },
          { t: 'label', i: best.i + 1, p: d === 'bull' ? candles[best.i + 1].h : candles[best.i + 1].l, text: d === 'bull' ? 'c3 low' : 'c3 high', pos: d === 'bull' ? 'above' : 'below', color: 'gold' },
        ],
        why: `A ${d === 'bull' ? 'bullish' : 'bearish'} FVG forms when a strong middle candle moves so fast that <b>candle 3's ${d === 'bull' ? 'low' : 'high'} never overlaps candle 1's ${d === 'bull' ? 'high' : 'low'}</b>. That empty space is "inefficient" price that the market often comes back to rebalance.`,
      };
    }
    throw new Error('fvgTap: no gap generated');
  },

  /** Premium or discount? */
  pdMC(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 2);
    b.seg(4, -2);
    const L = b.pivot('L');
    b.seg(6, r.range(7, 10));
    const H = b.pivot('H');
    const R = H.p - L.p;
    const deep = r.chance(0.5);
    const f = deep ? r.range(0.6, 0.85) : r.range(0.2, 0.38);
    b.seg(r.int(4, 6), H.p - f * R - b.p, 'n', { floor: L.p + 0.3, ceil: H.p });
    const { candles } = fin(b, mir);
    const hiL = mir ? -L.p : H.p;
    const loL = mir ? -H.p : L.p;
    const price = candles[candles.length - 1].c;
    const premium = (price - loL) / (hiL - loL) > 0.5;
    const eq = (hiL + loL) / 2;
    const bias = r.chance(0.5);
    const bull = !mir;
    let q;
    if (!bias) {
      q = choiceQ(r, [{ id: 'p', label: 'Premium (upper half)' }, { id: 'd', label: 'Discount (lower half)' }], premium ? 'p' : 'd');
      q.prompt = 'The dealing range is marked. Is current price in <b>premium</b> or <b>discount</b>?';
    } else {
      const good = bull ? !premium : premium;
      q = choiceQ(r, [{ id: 'y', label: `Yes: price is in ${bull ? 'discount' : 'premium'}` }, { id: 'n', label: `No: price is in ${bull ? 'premium' : 'discount'}, so wait` }], good ? 'y' : 'n');
      q.prompt = `Your bias is <b>${bull ? 'bullish' : 'bearish'}</b>. Is this a good area to look for <b>${bull ? 'longs' : 'shorts'}</b>?`;
    }
    return {
      ...q,
      concept: 'pd',
      candles,
      inst,
      ann: [{ t: 'hline', p: hiL, label: 'range high', color: 'muted' }, { t: 'hline', p: loL, label: 'range low', color: 'muted' }, { t: 'arrow', p: price, label: 'price now', color: 'gold' }],
      reveal: [
        { t: 'box', i1: 0, i2: 'end', p1: eq, p2: hiL, color: 'bear', op: 0.08, label: 'Premium (sell here)' },
        { t: 'box', i1: 0, i2: 'end', p1: loL, p2: eq, color: 'bull', op: 0.08, label: 'Discount (buy here)' },
        { t: 'hline', p: eq, label: 'equilibrium 50%', color: 'gold', dash: false },
      ],
      why: `Split the range at 50% (<b>equilibrium</b>). Above it is <b>premium</b> (expensive), below it is <b>discount</b> (cheap). Smart money buys in discount and sells in premium. Price is in <b>${premium ? 'premium' : 'discount'}</b> here.`,
    };
  },

  /** Power of 3: accumulation / manipulation / distribution. */
  amdMC(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    const O = 0;
    b.seg(r.int(7, 9), r.range(-0.4, 0.4), 'c', { floor: O - 1.1, ceil: O + 1.1 });
    const accE = b.i;
    b.seg(4, -(b.p - O) - r.range(2.2, 3.2), 'n');
    b.pivot('L');
    const manE = b.i;
    b.seg(4, r.range(5, 6.5), 'i');
    b.seg(6, r.range(1.5, 2.5), 'n');
    const { candles } = fin(b, mir);
    const phases = [
      { id: 'a', name: 'Accumulation', i1: 0, i2: accE },
      { id: 'm', name: 'Manipulation', i1: accE + 1, i2: manE },
      { id: 'd', name: 'Distribution', i1: manE + 1, i2: candles.length - 1 },
    ];
    const ask = r.pick(phases);
    return {
      ...choiceQ(r, phases.map((p) => ({ id: p.id, label: p.name })), ask.id),
      concept: 'po3',
      prompt: `A ${mir ? 'bearish' : 'bullish'} day. Which <b>Power of 3</b> phase is highlighted?`,
      candles,
      inst,
      ann: [{ t: 'hline', p: 0, label: 'daily open', color: 'muted' }, { t: 'region', i1: ask.i1, i2: ask.i2, color: 'gold', op: 0.14, label: '?' }],
      reveal: phases.map((p) => ({ t: 'region', i1: p.i1, i2: p.i2, color: p.id === 'a' ? 'blue' : p.id === 'm' ? 'violet' : mir ? 'bear' : 'bull', op: 0.1, label: p.name })),
      why: `Power of 3 (AMD): <b>Accumulation</b>, a quiet range near the open; <b>Manipulation</b>, a fake move ${mir ? 'above the open that grabs buy stops' : 'below the open that grabs sell stops'} (the "Judas swing"); <b>Distribution</b>, the real expansion ${mir ? 'down' : 'up'}. On a ${mir ? 'bearish' : 'bullish'} day the ${mir ? 'high' : 'low'} often forms early, during manipulation.`,
    };
  },

  /** Tap the candle that completes the market structure shift (only after sell stops were run). */
  mssTap(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 4);
      b.seg(4, 2);
      b.pivot('H');
      b.seg(r.int(4, 5), -r.range(4, 5));
      const L1 = b.pivot('L');
      b.seg(4, r.range(2.2, 3), 'n', { floor: L1.p + 0.3 });
      const H1 = b.pivot('H');
      b.seg(r.int(3, 4), L1.p + 0.6 - b.p, 'n', { floor: L1.p + 0.2, ceil: H1.p - 0.1 });
      b.seg(2, -r.range(1.1, 1.6), 'n', { ceil: H1.p - 0.1 });
      const runI = b.i;
      if (b.c[runI].l >= L1.p - 0.3) b.c[runI].l = L1.p - r.range(0.4, 0.8);
      const runLow = b.c[runI].l;
      b.pivot('L');
      b.seg(3, H1.p - b.p + r.range(1.2, 2), 'i');
      b.seg(3, -r.range(0.6, 1.0), 'n', { floor: H1.p - 0.5 });
      const { candles } = fin(b, mir);
      const lvl = mir ? -H1.p : H1.p;
      const beyond = (c) => (mir ? c.c < lvl : c.c > lvl);
      const ans = firstClose(candles, runI + 1, beyond);
      if (ans < 0) continue;
      // no candle may have closed beyond the short-term high between it forming and the liquidity run
      if (firstClose(candles, H1.i + 1, beyond) !== ans) continue;
      const side = mir ? 'buy stops above the old high' : 'sell stops below the old low';
      return {
        concept: 'mss',
        kind: 'candle',
        prompt: `Price runs the <b>${side}</b>, then turns. Tap the candle that <b>completes the market structure shift</b>.`,
        candles,
        inst,
        ann: [
          { t: 'hline', p: mir ? -L1.p : L1.p, label: mir ? 'old high (BSL)' : 'old low (SSL)', from: L1.i, color: 'muted' },
          { t: 'hline', p: lvl, label: 'short-term ' + (mir ? 'low' : 'high'), from: H1.i, color: 'muted' },
        ],
        check: (s) => {
          if (s && s.i === ans) return { ok: true };
          if (!s) return { ok: false };
          if (s.i < runI) return { ok: false, msg: 'Liquidity had not been taken yet at that candle. The shift only matters after the stops are run.' };
          if (s.i === runI) return { ok: false, msg: `That candle is the run on ${mir ? 'buy' : 'sell'}-side liquidity. The shift comes after it.` };
          if (s.i < ans) return { ok: false, msg: `Not yet: that candle has not closed ${mir ? 'below' : 'above'} the short-term ${mir ? 'low' : 'high'}.` };
          return { ok: false, msg: 'The shift was already complete earlier, at the first close through the level.' };
        },
        solve: () => ({ i: ans }),
        wrong: () => ({ i: runI }),
        reveal: [
          { t: 'mark', i: runI, color: 'violet' },
          { t: 'label', i: runI, p: mir ? -runLow : runLow, text: 'run', pos: mir ? 'above' : 'below', color: 'violet' },
          { t: 'mark', i: ans, color: 'gold' },
          { t: 'label', i: ans, p: mir ? candles[ans].l : candles[ans].h, text: 'MSS', pos: mir ? 'below' : 'above', color: 'gold' },
        ],
        why: `First the ${side} are taken. Then an energetic move <b>closes ${mir ? 'below the short-term low' : 'above the short-term high'}</b> that formed before the run. The shift only matters <b>because liquidity was taken first</b>.`,
      };
    }
    throw new Error('mssTap: no scene');
  },

  /** Tap the order block: the whole consecutive series of opposite-close candles before the displacement. */
  obTap(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const b = new Builder(r, 3);
      b.seg(3, 1.6);
      const lone = b.i + 1; // a lone down candle mid-trend: not an order block
      const lo0 = b.p;
      b.candle(lo0, lo0 + 0.15, lo0 - 0.75, lo0 - 0.6);
      b.seg(3, 2.2);
      const H1 = b.pivot('H');
      b.seg(r.int(3, 4), -r.range(2.6, 3.4));
      const o0 = b.p;
      b.candle(o0, o0 + 0.5, o0 - 0.1, o0 + 0.35); // up-close candle: the series starts after it
      const n = r.int(2, 4);
      const s0 = b.i + 1;
      for (let j = 0; j < n; j++) {
        const o = b.p;
        const c = o - r.range(0.45, 0.8);
        b.candle(o, o + r.range(0.05, 0.18), c - r.range(0.05, 0.2), c);
      }
      b.pivot('L');
      const obEnd = b.i;
      b.seg(3, H1.p - b.p + r.range(1.5, 2.4), 'i');
      const dispEnd = b.i;
      b.seg(4, -r.range(1.4, 2), 'n', { floor: b.c[obEnd].h + 0.4 });
      b.seg(2, 0.9);
      const { candles } = fin(b, mir);
      const opp = mir ? isBull : isBear;
      let ok = opp(candles[lone]) && !opp(candles[s0 - 1]);
      for (let i = s0; i <= obEnd; i++) ok = ok && opp(candles[i]);
      if (opp(candles[obEnd + 1])) ok = false;
      const gaps = fvgs(candles, 0.12).filter((f) => f.dir === (mir ? 'bear' : 'bull') && f.i > obEnd && f.i <= dispEnd + 1);
      if (!ok || !gaps.length) continue;
      const box = (i1, i2) => {
        let lo = Infinity;
        let hi = -Infinity;
        for (let i = i1; i <= i2; i++) {
          lo = Math.min(lo, candles[i].l);
          hi = Math.max(hi, candles[i].h);
        }
        return { i1, i2, p1: lo - 0.05, p2: hi + 0.05 };
      };
      const zones = [
        { ...box(s0, obEnd), good: true, tag: 'series' },
        { ...box(obEnd, obEnd), good: false, tag: 'last' },
        { ...box(obEnd + 1, dispEnd), good: false, tag: 'disp' },
        { ...box(lone, lone), good: false, tag: 'lone' },
      ];
      const q = zoneQ(r, zones, {});
      const tagOf = Object.fromEntries(q.zoneList.map((z) => [z.id, z.tag]));
      const word = mir ? 'up-close' : 'down-close';
      const ser = box(s0, obEnd);
      const g = gaps[0];
      return {
        ...q,
        check: (s) => {
          if (!s) return { ok: false };
          const t = tagOf[s.zone];
          if (t === 'series') return { ok: true };
          if (t === 'last') return { ok: false, msg: `Close, but the order block is the whole consecutive series of ${word} candles, not just the last one.` };
          if (t === 'disp') return { ok: false, msg: 'That is the displacement itself. The order block is the series just before it.' };
          return { ok: false, msg: 'A single opposite candle in the middle of a move is not an order block: no change in delivery, no imbalance after it.' };
        },
        concept: 'ob',
        prompt: `Tap the <b>${mir ? 'bearish' : 'bullish'} order block</b>: where the state of delivery changed before the displacement through the ${mir ? 'swing low' : 'swing high'}.`,
        candles,
        inst,
        ann: [{ t: 'hline', p: mir ? -H1.p : H1.p, label: mir ? 'swing low' : 'swing high', from: H1.i, color: 'muted' }, ...q.zoneAnn],
        reveal: [
          { t: 'box', i1: s0, i2: 'end', p1: ser.p1, p2: ser.p2, color: mir ? 'bear' : 'bull', label: mir ? 'Bearish OB' : 'Bullish OB' },
          { t: 'box', i1: g.i - 1, i2: g.i + 1, p1: g.lo, p2: g.hi, color: 'gold' },
        ],
        why: `An order block is the <b>consecutive series of ${word} candles</b> before a displacement ${mir ? 'lower' : 'higher'}, a change in the state of delivery. It is <b>only valid because the displacement left an imbalance</b> (the gap marked in gold).`,
      };
    }
    throw new Error('obTap: no scene');
  },

  /** Tap the OTE zone (62–79% retracement). */
  oteTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 2);
    b.seg(4, -2);
    const L = b.pivot('L');
    b.seg(5, r.range(7, 9), 'n');
    b.seg(2, r.range(1, 2), 'i');
    const H = b.pivot('H');
    const R = H.p - L.p;
    b.seg(3, -R * r.range(0.18, 0.3), 'n', { ceil: H.p, floor: H.p - 0.4 * R });
    const { candles } = fin(b, mir);
    const s0 = mir ? -L.p : L.p; // where the leg started
    const e0 = mir ? -H.p : H.p; // where it ended
    const at = (f) => e0 + (s0 - e0) * f;
    const zlo = Math.min(at(0.62), at(0.79));
    const zhi = Math.max(at(0.62), at(0.79));
    const tol = 0.04 * R;
    return {
      concept: 'ote',
      kind: 'point',
      prompt: `Price is pulling back after a ${mir ? 'drop' : 'rally'}. Tap inside the <b>OTE zone</b>, where you would look to ${mir ? 'sell' : 'buy'}.`,
      candles,
      inst,
      levels: [zlo, zhi],
      ann: [{ t: 'hline', p: e0, label: mir ? 'swing low' : 'swing high', color: 'muted', from: mir ? L.i : H.i }, { t: 'hline', p: s0, label: mir ? 'swing high' : 'swing low', color: 'muted', from: mir ? H.i : L.i }],
      check: (s) => {
        if (!s) return { ok: false };
        if (s.p >= zlo - tol && s.p <= zhi + tol) return { ok: true };
        const pos = (s.p - e0) / (s0 - e0);
        if (pos < 0.62) return { ok: false, msg: `Too shallow: that is only a ${Math.round(Math.max(0, pos) * 100)}% retracement. OTE is 62–79%.` };
        return { ok: false, msg: `Too deep: that is a ${Math.round(pos * 100)}% retracement. OTE is 62–79%.` };
      },
      solve: () => ({ i: candles.length - 1, p: at(0.7) }),
      wrong: () => ({ i: candles.length - 1, p: at(0.2) }),
      reveal: [
        { t: 'box', i1: mir ? H.i : L.i, i2: 'end', p1: at(0.62), p2: at(0.79), color: 'gold', op: 0.15, label: 'OTE 62–79%' },
        { t: 'hline', p: at(0.5), label: '50%', color: 'muted' },
      ],
      why: `<b>Optimal trade entry</b>: draw the fib from the swing ${mir ? 'high to the swing low' : 'low to the swing high'}. The <b>62% to 79%</b> retracement is a deep pullback into ${mir ? 'premium' : 'discount'}: a tight stop with plenty of room to the target.`,
    };
  },

  /** Session windows (index vs FX) from content/time-windows.json. */
  killzoneMC(seed, { market } = {}) {
    const r = makeRng(seed);
    const W = (list, id) => TIME[list].find((w) => w.id === id);
    const span = (w) => (w.time ? w.time : `${w.start}–${w.end}`);
    const qs = [
      { m: 'fx', ask: 'In <b>FX</b>, when is the <b>New York open killzone</b>?', w: W('fx', 'ny-open'), alt: ['08:30–11:00', '02:00–05:00', '09:30–12:00'] },
      { m: 'fx', ask: 'In <b>FX</b>, when is the <b>London open killzone</b>?', w: W('fx', 'london-open'), alt: ['07:00–10:00', '00:00–03:00', '03:00–06:00'] },
      { m: 'fx', ask: 'When is the <b>London close</b> window (profit-taking)?', w: W('fx', 'london-close'), alt: ['10:00–12:00', '11:30–13:00', '15:00–16:00'] },
      { m: 'fx', ask: 'In FX, by when do you <b>cancel unfilled limit orders</b>?', w: W('fx', 'order-expiry'), alt: ['10:00', '13:30', '16:00'] },
      { m: 'index', ask: 'For <b>index futures</b>, when is the <b>NY AM session</b>?', w: W('index', 'ny-am'), alt: ['07:00–10:00', '09:30–12:30', '02:00–05:00'] },
      { m: 'index', ask: 'When is <b>NY lunch</b>, when you take <b>no new trades</b>?', w: W('index', 'ny-lunch'), alt: ['11:00–11:30', '12:30–14:00', '13:30–16:00'] },
      { m: 'index', ask: 'For <b>index futures</b>, when is the <b>NY PM session</b>?', w: W('index', 'ny-pm'), alt: ['12:00–13:00', '14:00–15:00', '15:00–17:00'] },
    ].filter((x) => !market || x.m === market);
    const it = r.pick(qs);
    const ans = span(it.w);
    const opts = [ans, ...it.alt].map((s, k) => ({ id: String(k), label: `${s} NY` }));
    return {
      ...choiceQ(r, opts, '0'),
      concept: 'session',
      prompt: `${it.ask} <span class="muted">(New York time)</span>`,
      reveal: [],
      why: `<b>${it.w.label}: ${ans} New York time.</b> Index futures: AM session 08:30–11:00 (can run to noon), lunch 12:00–13:00 with no new trades, PM session 13:30–16:00. FX: London 02:00–05:00, New York 07:00–10:00, London close 10:00–11:00.`,
      src: it.w.src,
    };
  },

  /** A highlighted candle on an NY-time intraday chart: which session, and may you open a trade? */
  sessionMC(seed) {
    const { r } = start(seed);
    const inst = pickInstrument(r, { names: ['ES', 'NQ'], tfs: ['15m'] });
    const b = new Builder(r, 0);
    const t0 = 6 * 60; // 06:00 NY, 15-minute candles to 16:00
    const N = 40;
    while (b.c.length < N) b.seg(r.int(3, 5), r.range(-2.5, 2.5), r.pick(['n', 'n', 'c']));
    const candles = b.finish().slice(0, N);
    const times = candles.map((_, i) => fromMin(t0 + i * 15));
    const slots = [
      { id: 'pre', label: 'Before the NY AM session: wait', from: '06:00', to: '08:15' },
      { id: 'am', label: 'NY AM session: trades allowed', from: '08:30', to: '10:45' },
      { id: 'lunch', label: 'NY lunch: no new trades', from: '12:00', to: '12:45' },
      { id: 'pm', label: 'NY PM session: trades allowed', from: '13:30', to: '15:45' },
    ];
    const slot = r.pick(slots);
    const idxOf = (t) => (toMin(t) - t0) / 15;
    const i = r.int(idxOf(slot.from), idxOf(slot.to));
    const regions = TIME.index.filter((w) => ['ny-am', 'ny-lunch', 'ny-pm'].includes(w.id)).map((w) => ({
      t: 'region', i1: idxOf(w.start), i2: Math.min(N - 1, idxOf(w.end) - 1), color: w.kind === 'no-trade' ? 'bear' : 'blue', op: 0.1, label: w.label.replace(' — no new trades', ''),
    }));
    return {
      ...choiceQ(r, slots.map((s) => ({ id: s.id, label: s.label })), slot.id),
      concept: 'session',
      prompt: `The highlighted ${inst.name} candle opened at <b>${times[i]} New York time</b>. Which window is it in?`,
      candles,
      inst,
      times,
      ann: [{ t: 'mark', i, color: 'gold' }],
      reveal: regions,
      why: 'Index futures, New York time: <b>AM session 08:30–11:00</b>, <b>lunch 12:00–13:00 (no new trades)</b>, <b>PM session 13:30–16:00</b>. Outside those windows you wait.',
      src: '5@10',
    };
  },

  /** Full model: long / short / wait. Returns trade levels + future candles for the simulator. */
  setupMC(seed, { forceKind, hints = true } = {}) {
    for (let k = 0; k < 80; k++) {
      const q = setupTry(seed + k * 7919, forceKind, hints);
      if (q) return q;
    }
    throw new Error('setupMC: no scene');
  },
};

function setupTry(seed, forceKind, hints) {
  const { r, inst } = start(seed);
  const roll = r();
  const kind = forceKind || (roll < 0.55 ? 'valid' : roll < 0.8 ? 'noMSS' : 'premium');
  const mir = r.chance(0.5);
  const b = new Builder(r, 6);
  b.seg(3, 1.5);
  const HT = b.pivot('H');
  b.seg(r.int(4, 5), -r.range(4.5, 5.5));
  const L1 = b.pivot('L');
  b.seg(4, r.range(2.2, 3));
  const H1 = b.pivot('H');
  b.seg(r.int(3, 4), L1.p + 0.6 - b.p, 'n', { floor: L1.p + 0.2, ceil: H1.p });
  const o = b.p;
  const c = o + r.range(0.1, 0.4);
  b.candle(o, c + 0.15, L1.p - r.range(0.6, 1.0), c);
  const sweepI = b.i;
  const sweepLow = b.last.l;
  let entry = null;
  let mssI = null;
  let gap = null;
  let mid50 = null;
  let legStart = null;
  if (kind === 'valid' || kind === 'premium') {
    const d = H1.p - b.p + r.range(1.4, 2.2);
    legStart = b.i + 1;
    // where the energy is decides where the gap forms: early → low in the leg (discount), late → high (premium)
    if (kind === 'valid') {
      b.seg(2, d * 0.62, 'i');
      b.seg(2, d * 0.38, 'n');
    } else {
      // slow, overlapping first half; then one fast three-candle gap high in the leg
      b.seg(4, d * 0.5, 'n');
      const o1 = b.p;
      b.candle(o1, o1 + 0.35, o1 - 0.15, o1 + 0.25);
      const c1h = b.last.h;
      const big = d * 0.42;
      b.candle(b.p, b.p + big + 0.05, b.p - 0.05, b.p + big);
      const o3 = b.p;
      b.candle(o3, o3 + 0.3, Math.max(c1h + 0.25, o3 - 0.25), o3 + 0.15);
    }
    let legHigh = -Infinity;
    for (let i = legStart; i <= b.i; i++) legHigh = Math.max(legHigh, b.c[i].h);
    mid50 = (sweepLow + legHigh) / 2;
    const fs = fvgs(b.c, 0.15).filter((f) => f.dir === 'bull' && f.i >= legStart && f.i <= b.i);
    if (!fs.length) return null;
    if (kind === 'valid') {
      gap = fs.filter((f) => f.hi <= mid50).reduce((a, f) => (!a || f.size > a.size ? f : a), null);
    } else {
      if (fs.some((f) => f.lo < mid50)) return null;
      gap = fs.reduce((a, f) => (!a || f.size > a.size ? f : a), null);
    }
    if (!gap) return null;
    for (let i = legStart; i < b.c.length; i++) if (b.c[i].c > H1.p) {
      mssI = i;
      break;
    }
    if (mssI == null) return null;
    b.seg(2, (gap.lo + gap.hi) / 2 - b.p, 'n', { floor: gap.lo - 0.05 });
    entry = (gap.lo + gap.hi) / 2;
  } else {
    b.seg(5, H1.p - 0.8 - b.p, 'c', { ceil: H1.p - 0.3, floor: sweepLow + 0.3 });
    b.seg(2, -0.8, 'n', { floor: sweepLow + 0.3, ceil: H1.p - 0.3 });
    entry = b.p;
  }
  const decision = b.i;
  const stop = sweepLow - 0.35;
  const target = HT.p;
  if (kind === 'valid' && target - entry < 1.2 * (entry - stop)) return null; // a valid setup needs room to the target
  // future: valid setups reach the target ~68% of the time; off-model ones are a coin flip at best
  const win = r.chance(kind === 'valid' ? 0.68 : 0.45);
  if (win) {
    b.seg(r.int(2, 4), r.range(0.4, 1.2), 'n', { floor: stop + 0.3 });
    b.seg(r.int(3, 5), target + r.range(0.6, 1.2) - b.p, kind === 'valid' ? 'i' : 'n');
    b.seg(3, -r.range(0.5, 1.2));
  } else {
    b.seg(r.int(2, 3), r.range(0.3, 0.8), 'n', { ceil: target - 0.5 });
    b.seg(r.int(3, 4), stop - r.range(0.8, 1.5) - b.p, 'n');
    b.seg(3, r.range(-0.6, 0.6));
  }
  const { candles } = fin(b, mir);
  const M = (p) => (mir ? -p : p);
  const answer = kind === 'valid' ? (mir ? 'short' : 'long') : 'wait';
  const options = [
    { id: 'long', label: 'Go long at the FVG' },
    { id: 'short', label: 'Go short at the FVG' },
    { id: 'wait', label: 'No trade: the setup is not complete' },
  ];
  const ann = hints
    ? [
        { t: 'hline', p: M(L1.p), label: mir ? 'old high (BSL)' : 'old low (SSL)', from: L1.i, to: decision, color: 'muted' },
        { t: 'hline', p: M(H1.p), label: mir ? 'short-term low' : 'short-term high', from: H1.i, to: decision, color: 'muted' },
      ]
    : [];
  const reveal = [{ t: 'mark', i: sweepI, color: 'violet' }, { t: 'label', i: sweepI, p: mir ? candles[sweepI].h : candles[sweepI].l, text: 'run', pos: mir ? 'above' : 'below', color: 'violet' }];
  if (gap) {
    reveal.push({ t: 'label', i: mssI, p: M(H1.p), text: 'MSS', pos: mir ? 'below' : 'above', color: 'gold' });
    reveal.push({ t: 'hline', p: M(mid50), label: '50% of the leg', from: legStart, to: decision, color: 'gold' });
    reveal.push({ t: 'box', i1: gap.i - 1, i2: decision, p1: M(gap.lo), p2: M(gap.hi), color: kind === 'valid' ? (mir ? 'bear' : 'bull') : 'muted', label: kind === 'valid' ? 'FVG entry' : `FVG in ${mir ? 'discount' : 'premium'}: no trade` });
  }
  const half = mir ? 'premium (upper)' : 'discount (lower)';
  const why = {
    valid: `Every box is ticked: <b>${mir ? 'buy' : 'sell'}-side liquidity was run</b>, a displacement <b>shifted structure</b> through the short-term ${mir ? 'low' : 'high'}, and price is back in an <b>FVG in the ${half} half of the leg</b>. Stop beyond the run, target the opposite liquidity.`,
    noMSS: `Liquidity was run, but price never <b>closed through the short-term ${mir ? 'low' : 'high'} with displacement</b>. No market structure shift means no setup. Not trading is a position.`,
    premium: `Liquidity was run and structure shifted, but the only FVG sits in the <b>${mir ? 'discount (lower)' : 'premium (upper)'} half of the displacement leg</b>. The model only ${mir ? 'sells in premium' : 'buys in discount'}, so there is no trade.`,
  }[kind];
  return {
    ...choiceQ(r, options, answer),
    concept: 'model',
    prompt: hints ? 'Run the checklist: liquidity run? structure shifted with displacement? price back in an FVG in the right half of the leg? <b>What do you do?</b>' : '<b>Your call.</b> Long, short, or no trade?',
    candles: candles.slice(0, decision + 1),
    full: candles,
    decision,
    inst,
    ann,
    levels: [M(target), M(stop)],
    trade: { side: mir ? 'short' : 'long', entry: M(entry), stop: M(stop), target: M(target) },
    setupKind: kind,
    reveal,
    why,
  };
}

/** A fixed quiz item from a lesson: {q, o, a, why, src}. Options are shuffled. */
export function quizQ(item, seed, concept) {
  const r = makeRng(seed);
  const opts = item.o.map((label, k) => ({ id: String(k), label: inline(label) }));
  return { ...choiceQ(r, opts, String(item.a)), concept, prompt: inline(item.q), reveal: [], why: inline(item.why), src: item.src };
}
