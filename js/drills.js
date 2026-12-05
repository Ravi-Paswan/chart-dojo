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

import { makeRng, Builder, mirrorCandles, swings, fvgs, structureLabels, pickInstrument, isBear, isBull } from './market.js';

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

/** Uptrend L0-H1-L1-H2, then one ending: 'bos' | 'choch' | 'sweepLow' | 'sweepHigh'. */
function structScene(r, variant) {
  const b = new Builder(r, 2);
  const pv = upTrend(b, r, 2);
  const L1 = pv[2];
  const H2 = pv[3];
  let sweepI = null;
  if (variant === 'bos') {
    b.seg(3, -r.range(1.5, 2.5), 'n', { floor: L1.p + 0.6, ceil: H2.p });
    b.pivot('L');
    b.seg(3, H2.p - b.p + r.range(1.5, 2.5), 'i');
    b.seg(2, -r.range(0.4, 0.8));
  } else if (variant === 'choch') {
    b.seg(2, -(H2.p - L1.p) * 0.35, 'n', { floor: L1.p + 0.4, ceil: H2.p });
    b.seg(3, -(b.p - L1.p) - r.range(1.8, 2.8), 'i');
    b.seg(3, r.range(0.6, 1.2), 'n', { ceil: L1.p - 0.1 });
  } else if (variant === 'sweepLow') {
    b.seg(r.int(3, 4), L1.p + 0.7 - b.p, 'n', { floor: L1.p + 0.25, ceil: H2.p });
    const o = b.p;
    const c = o + r.range(0.15, 0.5);
    b.candle(o, c + r.range(0.05, 0.2), L1.p - r.range(0.5, 1.0), c);
    sweepI = b.i;
    b.seg(3, r.range(2.5, 3.5), 'i');
    b.seg(2, -r.range(0.4, 0.8), 'n', { floor: L1.p + 0.5 });
  } else if (variant === 'sweepHigh') {
    b.seg(3, -r.range(1.8, 2.6), 'n', { floor: L1.p + 0.8, ceil: H2.p });
    const L2 = b.pivot('L');
    b.seg(3, H2.p - 0.6 - b.p, 'n', { ceil: H2.p - 0.05, floor: L2.p });
    const o = b.p;
    const c = o - r.range(0.2, 0.5);
    b.candle(o, H2.p + r.range(0.5, 1.0), c - 0.1, c);
    sweepI = b.i;
    b.seg(3, -r.range(1.5, 2.4), 'i', { floor: L2.p + 0.2 });
  }
  return { b, L1, H2, sweepI };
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

  /** Tap the candle that confirms the break of structure (first CLOSE beyond the swing). */
  bosTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const { b, H2 } = structScene(r, 'bos');
    const { candles, piv } = fin(b, mir);
    const lvl = mir ? -H2.p : H2.p;
    const beyond = (c) => (mir ? c.c < lvl : c.c > lvl);
    const ans = firstClose(candles, H2.i + 1, beyond);
    const word = mir ? 'swing low' : 'swing high';
    return {
      concept: 'bos',
      kind: 'candle',
      prompt: `Price is trending ${mir ? 'down' : 'up'}. Tap the candle that <b>confirms the break of structure</b> through the marked ${word}.`,
      candles,
      inst,
      ann: [{ t: 'hline', p: lvl, label: word, from: H2.i, color: 'gold' }, ...pivotTags(piv.slice(0, 4))],
      check: (s) => {
        if (s && s.i === ans) return { ok: true };
        if (!s) return { ok: false };
        const c = candles[s.i];
        if (s.i < ans && (mir ? c.l < lvl : c.h > lvl)) return { ok: false, msg: 'Only the wick went through. A BOS needs a candle body to close beyond the level.' };
        if (s.i > ans) return { ok: false, msg: 'Structure was already broken earlier. Look for the first close beyond the level.' };
        return { ok: false };
      },
      solve: () => ({ i: ans }),
      wrong: () => ({ i: H2.i }),
      reveal: [{ t: 'mark', i: ans, color: 'gold' }, { t: 'label', i: ans, p: mir ? candles[ans].l : candles[ans].h, text: 'BOS', pos: mir ? 'below' : 'above', color: 'gold' }],
      why: `A <b>break of structure</b> is confirmed when a candle <b>closes</b> ${mir ? 'below the last swing low' : 'above the last swing high'}. It says the trend is continuing.`,
    };
  },

  /** BOS vs CHoCH vs liquidity sweep. */
  structMC(seed, { variants } = {}) {
    const { r, inst } = start(seed);
    const variant = r.pick(variants || ['bos', 'choch', 'sweepLow', 'sweepHigh']);
    const mir = r.chance(0.5);
    const { b, L1, H2, sweepI } = structScene(r, variant);
    const { candles, piv } = fin(b, mir);
    const M = (p) => (mir ? -p : p);
    const label = {
      bos: mir ? 'Bearish BOS: the downtrend continues' : 'Bullish BOS: the uptrend continues',
      choch: mir ? 'Bullish CHoCH: the trend is shifting up' : 'Bearish CHoCH: the trend is shifting down',
      sweepLow: mir ? 'Sweep of the high: buy stops taken, then rejected' : 'Sweep of the low: sell stops taken, then rejected',
      sweepHigh: mir ? 'Sweep of the low: sell stops taken, then rejected' : 'Sweep of the high: buy stops taken, then rejected',
    };
    const options = Object.keys(label).map((id) => ({ id, label: label[id] }));
    let reveal = [];
    let why = '';
    const upLike = (c, lv) => (mir ? c.c < M(lv) : c.c > M(lv));
    const dnLike = (c, lv) => (mir ? c.c > M(lv) : c.c < M(lv));
    if (variant === 'bos') {
      const i = firstClose(candles, H2.i + 1, (c) => upLike(c, H2.p));
      reveal = [{ t: 'mark', i, color: 'gold' }, { t: 'label', i, p: mir ? candles[i].l : candles[i].h, text: 'BOS', pos: mir ? 'below' : 'above', color: 'gold' }];
      why = `Price closed beyond the last ${mir ? 'low' : 'high'} <b>in the direction of the trend</b>. That is a break of structure (continuation).`;
    } else if (variant === 'choch') {
      const i = firstClose(candles, H2.i + 1, (c) => dnLike(c, L1.p));
      reveal = [{ t: 'mark', i, color: 'bear' }, { t: 'label', i, p: mir ? candles[i].h : candles[i].l, text: 'CHoCH', pos: mir ? 'above' : 'below', color: 'bear' }];
      why = `In ${mir ? 'a downtrend' : 'an uptrend'}, the key level is the last ${mir ? 'lower high' : 'higher low'}. A candle <b>closed through it, against the trend</b>. That is the first sign of reversal: a change of character (CHoCH), which ICT calls a market structure shift (MSS).`;
    } else {
      reveal = [{ t: 'mark', i: sweepI, color: 'violet' }, { t: 'label', i: sweepI, p: (variant === 'sweepLow') !== mir ? candles[sweepI].l : candles[sweepI].h, text: 'sweep', pos: (variant === 'sweepLow') !== mir ? 'below' : 'above', color: 'violet' }];
      why = 'Only a <b>wick</b> poked through the level and the candle <b>closed back inside</b>. Stops were triggered (liquidity taken) but no break was confirmed. That is a sweep, often followed by a move the other way.';
    }
    return {
      ...choiceQ(r, options, variant),
      concept: variant === 'bos' ? 'bos' : variant === 'choch' ? 'choch' : 'sweep',
      prompt: 'Look at the <b>last few candles</b> against the marked levels. What just happened?',
      candles,
      inst,
      ann: [
        { t: 'hline', p: M(H2.p), label: mir ? 'last low' : 'last high', from: H2.i, color: 'muted' },
        { t: 'hline', p: M(L1.p), label: mir ? 'last lower high' : 'last higher low', from: L1.i, color: 'muted' },
        ...pivotTags(piv.slice(0, 4)),
      ],
      reveal,
      why,
    };
  },

  /** Tap the CHoCH candle. */
  chochTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const { b, L1, H2 } = structScene(r, 'choch');
    const { candles, piv } = fin(b, mir);
    const lvl = mir ? -L1.p : L1.p;
    const ans = firstClose(candles, H2.i + 1, (c) => (mir ? c.c > lvl : c.c < lvl));
    return {
      concept: 'choch',
      kind: 'candle',
      prompt: `This was ${mir ? 'a downtrend' : 'an uptrend'}. Tap the candle that <b>confirms the change of character</b> (CHoCH / MSS).`,
      candles,
      inst,
      ann: pivotTags(piv.slice(0, 4)),
      check: (s) => {
        if (s && s.i === ans) return { ok: true };
        if (s && s.i < ans && s.i > H2.i) return { ok: false, msg: `Not yet: that candle hasn't closed through the last ${mir ? 'lower high' : 'higher low'}.` };
        if (s && s.i > ans) return { ok: false, msg: 'The shift was confirmed earlier, by the first close through the level.' };
        return { ok: false };
      },
      solve: () => ({ i: ans }),
      wrong: () => ({ i: H2.i }),
      reveal: [{ t: 'hline', p: lvl, label: mir ? 'last lower high' : 'last higher low', from: L1.i, color: 'gold' }, { t: 'mark', i: ans, color: 'gold' }, { t: 'label', i: ans, p: mir ? candles[ans].h : candles[ans].l, text: 'CHoCH', pos: mir ? 'above' : 'below', color: 'gold' }],
      why: `The level to watch is the last <b>${mir ? 'lower high (LH)' : 'higher low (HL)'}</b>, the swing that kept the trend alive. The first candle to <b>close</b> through it confirms the shift.`,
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
    const s = side || r.pick(['bsl', 'ssl']);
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
        reveal: mine.filter((f) => f.size >= 0.15).map((f) => ({ t: 'box', i1: f.i - 1, i2: Math.min(candles.length - 1, f.i + 4), p1: f.lo, p2: f.hi, color: d === 'bull' ? 'bull' : 'bear', label: 'FVG' })),
        why: `A ${d === 'bull' ? 'bullish' : 'bearish'} FVG forms when a strong middle candle moves so fast that <b>candle 3's ${d === 'bull' ? 'low' : 'high'} never overlaps candle 1's ${d === 'bull' ? 'high' : 'low'}</b>. That empty space is "inefficient" price that the market often comes back to rebalance.`,
      };
    }
    throw new Error('fvgTap: no gap generated');
  },

  /** Tap the 50% (consequent encroachment) of the marked FVG. */
  ceTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(5, -r.range(1, 2));
    const o1 = b.p;
    b.candle(o1, o1 + 0.9, o1 - 0.15, o1 + 0.75);
    const c1h = b.last.h;
    const big = r.range(3.2, 4.2);
    b.candle(b.p, b.p + big + 0.1, b.p - 0.1, b.p + big);
    const o3 = b.p;
    const gapTop = o3 - r.range(0.2, 0.5);
    b.candle(o3, o3 + 0.9, gapTop, o3 + 0.7);
    b.seg(3, 1.2, 'n');
    b.seg(3, -(b.p - gapTop) + 0.6, 'n', { floor: gapTop + 0.2 });
    const { candles } = fin(b, mir);
    const f = fvgs(candles, 0.3).filter((g) => g.dir === (mir ? 'bear' : 'bull')).reduce((a, g) => (!a || g.size > a.size ? g : a), null);
    void c1h;
    const mid = (f.lo + f.hi) / 2;
    const tol = Math.max(0.12, f.size * 0.17);
    return {
      concept: 'ce',
      kind: 'point',
      prompt: 'Tap the <b>consequent encroachment (CE)</b> of the marked gap, the level traders watch for a reaction.',
      candles,
      inst,
      ann: [{ t: 'box', i1: f.i - 1, i2: 'end', p1: f.lo, p2: f.hi, color: mir ? 'bear' : 'bull', label: 'FVG' }],
      check: (s) => {
        if (!s) return { ok: false };
        if (Math.abs(s.p - mid) <= tol) return { ok: true };
        if (s.p > f.hi || s.p < f.lo) return { ok: false, msg: 'That is outside the gap. CE is inside it, exactly halfway.' };
        return { ok: false, msg: 'Inside the gap, but not at the middle. CE is the 50% level.' };
      },
      solve: () => ({ i: f.i, p: mid }),
      wrong: () => ({ i: f.i, p: f.hi + 1 }),
      reveal: [{ t: 'hline', p: mid, label: 'CE (50%)', from: f.i - 1, color: 'gold', dash: false }],
      why: '<b>Consequent encroachment</b> is simply the <b>50% level of a fair value gap</b>. A gap that holds at its CE is still respected; a candle body closing through the CE weakens it.',
    };
  },

  /** Tap the order block. */
  obTap(seed) {
    const { r, inst } = start(seed);
    const mir = r.chance(0.5);
    const b = new Builder(r, 3);
    b.seg(5, 3);
    const H1 = b.pivot('H');
    b.seg(r.int(4, 5), -r.range(3.6, 4.6));
    const o = b.p;
    const c = o - r.range(0.6, 1.0);
    b.candle(o, o + 0.15, c - 0.2, c);
    b.pivot('L');
    const obEnd = b.i;
    const ob = b.c[obEnd];
    b.seg(3, H1.p - b.p + r.range(1.5, 2.5), 'i');
    b.seg(4, -r.range(1.8, 2.6), 'n', { floor: ob.h + 0.3 });
    b.seg(3, 1.5);
    const { candles } = fin(b, mir);
    let s0 = obEnd;
    const opp = mir ? isBull : isBear;
    while (s0 - 1 >= 0 && opp(candles[s0 - 1])) s0--;
    const okSet = new Set();
    for (let i = s0; i <= obEnd; i++) okSet.add(i);
    const obc = candles[obEnd];
    return {
      concept: 'ob',
      kind: 'candle',
      prompt: `Tap the <b>${mir ? 'bearish' : 'bullish'} order block</b>: the last ${mir ? 'up-close' : 'down-close'} candle before the displacement that broke structure.`,
      candles,
      inst,
      ann: [{ t: 'hline', p: mir ? -H1.p : H1.p, label: mir ? 'swing low' : 'swing high', from: H1.i, color: 'muted' }],
      check: (s) => {
        if (s && okSet.has(s.i)) return { ok: true };
        if (s && s.i > obEnd && s.i <= obEnd + 3) return { ok: false, msg: `That's part of the displacement itself. The OB is the last ${mir ? 'green' : 'red'} candle just before it.` };
        return { ok: false };
      },
      solve: () => ({ i: obEnd }),
      wrong: () => ({ i: obEnd + 2 }),
      reveal: [{ t: 'box', i1: obEnd, i2: 'end', p1: obc.h, p2: obc.l, color: mir ? 'bear' : 'bull', label: mir ? 'Bearish OB' : 'Bullish OB' }, { t: 'mark', i: obEnd, color: 'gold' }],
      why: `The ${mir ? 'bearish' : 'bullish'} order block is the <b>last ${mir ? 'up' : 'down'} candle before a displacement that breaks structure</b>. It marks where large orders were filled. When price returns to it, traders look for a reaction in the direction of the displacement.`,
    };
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
      prompt: `Price is pulling back after a ${mir ? 'drop' : 'rally'}. Tap inside the <b>OTE zone</b>, where you'd look to ${mir ? 'sell' : 'buy'}.`,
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
      solve: () => ({ i: candles.length - 1, p: at(0.705) }),
      wrong: () => ({ i: candles.length - 1, p: at(0.2) }),
      reveal: [
        { t: 'box', i1: mir ? H.i : L.i, i2: 'end', p1: at(0.62), p2: at(0.79), color: 'gold', op: 0.15, label: 'OTE 62–79%' },
        { t: 'hline', p: at(0.5), label: '50%', color: 'muted' },
        { t: 'hline', p: at(0.705), label: '70.5% sweet spot', color: 'gold' },
      ],
      why: `<b>Optimal Trade Entry</b>: draw a Fibonacci from the swing ${mir ? 'high to the swing low' : 'low to the swing high'}. The <b>62% to 79% retracement</b> (70.5% is the "sweet spot") is a deep pullback in ${mir ? 'premium' : 'discount'}, which gives a tight stop and a big reward.`,
    };
  },

  /** Killzones & IST conversion. */
  kzMC(seed) {
    const r = makeRng(seed);
    const KZ = [
      { id: 'asia', name: 'Asian session', from: 20, to: 24 },
      { id: 'london', name: 'London killzone', from: 2, to: 5 },
      { id: 'nyam', name: 'New York AM killzone', from: 7, to: 10 },
      { id: 'lclose', name: 'London close', from: 10, to: 12 },
    ];
    const hm = (m) => `${String(Math.floor((m / 60) % 24)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;
    const type = r.pick(['which', 'which', 'ist', 'ist']);
    if (type === 'which') {
      const dead = r.chance(0.2);
      const kz = r.pick(KZ);
      const mins = dead ? r.int(13 * 60 + 5, 18 * 60 + 50) : kz.from * 60 + r.int(10, (kz.to - kz.from) * 60 - 10);
      const options = KZ.map((k) => ({ id: k.id, label: `${k.name} (${hm(k.from * 60)}–${hm(k.to * 60)} NY)` }));
      if (dead) options.splice(r.int(0, 3), 1, { id: 'none', label: 'None: between killzones' });
      const q = choiceQ(r, dead ? options : options.map((o) => ({ ...o, label: o.label.replace(/ \(.*\)/, '') })), dead ? 'none' : kz.id);
      return {
        ...q,
        concept: 'killzones',
        prompt: `It's <b>${hm(mins)}</b> in New York. Which killzone is active?`,
        reveal: [],
        why: 'Killzones in New York time: <b>London 02:00–05:00</b>, <b>New York AM 07:00–10:00</b>, <b>London close 10:00–12:00</b> and the <b>Asian session 20:00–00:00</b>. Most big moves start inside them, when the major banks are active.',
      };
    }
    const winter = r.chance(0.5);
    const kz = r.pick([KZ[1], KZ[2], { id: 'sb', name: 'New York AM Silver Bullet', from: 10, to: 11 }]);
    const off = winter ? 630 : 570; // IST is +10:30 vs EST, +9:30 vs EDT
    const ans = kz.from * 60 + off;
    const opts = [ans, ans + 60, ans - 60, ans + (winter ? -30 : 30)].map((m) => ({ id: String(m), label: `${hm(m)} IST` }));
    return {
      ...choiceQ(r, opts, String(ans)),
      concept: 'killzones',
      prompt: `It's <b>${winter ? 'winter (Nov–Mar)' : 'summer (Mar–Nov)'}</b>, so New York is on <b>${winter ? 'EST, UTC−5' : 'EDT, UTC−4'}</b>. The ${kz.name} starts at ${hm(kz.from * 60)} New York time. What time is that in India?`,
      reveal: [],
      why: `India (IST, UTC+5:30) is <b>${winter ? '10h 30m' : '9h 30m'} ahead</b> of New York in ${winter ? 'winter' : 'summer'}. So ${hm(kz.from * 60)} NY = <b>${hm(ans)} IST</b>. India has no daylight saving, so these times shift by 1 hour when the US changes its clocks.`,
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

  /** Full model: long / short / wait. Returns trade levels + future candles for the simulator. */
  setupMC(seed, { forceKind, hints = true } = {}) {
    const { r, inst } = start(seed);
    const kind = forceKind || (r.chance(0.65) ? 'valid' : 'noMSS');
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
    if (kind === 'valid') {
      const d = H1.p - b.p + r.range(1.2, 2);
      const legStart = b.i + 1;
      b.seg(3, d, 'i');
      const fs = fvgs(b.c, 0.15).filter((f) => f.dir === 'bull' && f.i >= legStart && f.i <= b.i);
      gap = fs.reduce((a, f) => (!a || f.size > a.size ? f : a), null);
      if (!gap) return DRILLS.setupMC(seed + 104729, { forceKind, hints });
      b.seg(1, 0.5, 'n');
      b.seg(2, (gap.lo + gap.hi) / 2 - b.p, 'n', { floor: gap.lo - 0.05 });
      entry = (gap.lo + gap.hi) / 2;
      for (let i = legStart; i < b.c.length; i++) if (b.c[i].c > H1.p) {
        mssI = i;
        break;
      }
    } else {
      b.seg(5, H1.p - 0.8 - b.p, 'c', { ceil: H1.p - 0.3, floor: sweepLow + 0.3 });
      b.seg(2, -0.8, 'n', { floor: sweepLow + 0.3, ceil: H1.p - 0.3 });
      entry = b.p;
    }
    const decision = b.i;
    const stop = sweepLow - 0.35;
    const target = HT.p;
    // future: valid setups reach the target ~68% of the time; "no MSS" is a coin flip
    const win = r.chance(kind === 'valid' ? 0.68 : 0.5);
    if (win) {
      b.seg(r.int(2, 4), r.range(0.4, 1.2), 'n', { floor: stop + 0.3 });
      b.seg(r.int(3, 5), target + r.range(0.6, 1.2) - b.p, kind === 'valid' ? 'i' : 'n');
      b.seg(3, -r.range(0.5, 1.2));
    } else {
      b.seg(r.int(2, 3), r.range(0.3, 0.8), 'n', { ceil: target - 0.5 });
      b.seg(r.int(3, 4), stop - r.range(0.8, 1.5) - b.p, 'n');
      b.seg(3, r.range(-0.6, 0.6));
    }
    const { candles, piv } = fin(b, mir);
    void piv;
    const M = (p) => (mir ? -p : p);
    const answer = kind === 'valid' ? (mir ? 'short' : 'long') : 'wait';
    const options = [
      { id: 'long', label: 'Go long at the FVG' },
      { id: 'short', label: 'Go short at the FVG' },
      { id: 'wait', label: 'Wait: no valid setup yet' },
    ];
    const ann = hints
      ? [
          { t: 'hline', p: M(L1.p), label: mir ? 'old high (BSL)' : 'old low (SSL)', from: L1.i, to: decision, color: 'muted' },
          { t: 'hline', p: M(H1.p), label: mir ? 'last higher low' : 'last lower high', from: H1.i, to: decision, color: 'muted' },
        ]
      : [];
    const reveal = [{ t: 'mark', i: sweepI, color: 'violet' }, { t: 'label', i: sweepI, p: mir ? candles[sweepI].h : candles[sweepI].l, text: 'sweep', pos: mir ? 'above' : 'below', color: 'violet' }];
    if (kind === 'valid') {
      reveal.push({ t: 'label', i: mssI, p: M(H1.p), text: 'MSS', pos: mir ? 'below' : 'above', color: 'gold' });
      reveal.push({ t: 'box', i1: gap.i - 1, i2: decision, p1: M(gap.lo), p2: M(gap.hi), color: mir ? 'bear' : 'bull', label: 'FVG entry' });
    }
    return {
      ...choiceQ(r, options, answer),
      concept: 'model',
      prompt: hints ? 'Run the checklist: liquidity taken? structure shifted with displacement? price back in a gap? <b>What do you do?</b>' : '<b>Your call.</b> Long, short, or wait?',
      candles: candles.slice(0, decision + 1),
      full: candles,
      decision,
      inst,
      ann,
      levels: [M(target), M(stop)],
      trade: { side: mir ? 'short' : 'long', entry: M(entry), stop: M(stop), target: M(target) },
      setupKind: kind,
      reveal,
      why:
        kind === 'valid'
          ? `All three boxes are ticked: <b>${mir ? 'buy-side' : 'sell-side'} liquidity was swept</b>, then a <b>displacement broke the last ${mir ? 'higher low' : 'lower high'}</b> (MSS), and price has returned into the <b>FVG</b> it left. That is the classic ${mir ? 'short' : 'long'}: stop beyond the sweep, target the opposite liquidity.`
          : `Liquidity was swept, but price never <b>broke the last ${mir ? 'higher low' : 'lower high'} with displacement</b>. Without a market structure shift there is no confirmation and no FVG to enter from. Waiting is a position.`,
    };
  },

  /** Position size, R multiples, expectancy. */
  riskMC(seed) {
    const r = makeRng(seed);
    const inr = (v) => '₹' + Math.round(v).toLocaleString('en-IN');
    const type = r.pick(['size', 'size', 'r', 'exp', 'be']);
    const uniq = (arr) => [...new Set(arr)];
    if (type === 'size') {
      const cap = r.pick([50000, 100000, 200000, 500000]);
      const pct = r.pick([0.5, 1, 1, 2]);
      const entry = r.pick([480, 735, 1260, 1540, 2450, 2910]);
      const dist = r.pick([5, 8, 10, 12, 15, 20, 25]);
      const risk = (cap * pct) / 100;
      const qty = Math.floor(risk / dist);
      let opts = uniq([qty, qty * 10, Math.floor(cap / entry), Math.max(1, Math.round(qty / 2)), qty * 2]).filter((v) => v > 0).slice(0, 4);
      opts = opts.map((v) => ({ id: String(v), label: `${v.toLocaleString('en-IN')} shares` }));
      return {
        ...choiceQ(r, opts, String(qty)),
        concept: 'risk',
        prompt: `Account ${inr(cap)}. You risk <b>${pct}%</b> per trade. Buy at ${inr(entry)}, stop at ${inr(entry - dist)}. How many shares?`,
        reveal: [],
        why: `Risk in rupees = ${inr(cap)} × ${pct}% = <b>${inr(risk)}</b>. Risk per share = ${inr(dist)}. Size = ${inr(risk)} ÷ ${inr(dist)} = <b>${qty} shares</b>. The stop decides the size, never the other way round.`,
      };
    }
    if (type === 'r') {
      const entry = r.int(100, 900);
      const dist = r.pick([4, 5, 8, 10]);
      const k = r.pick([1.5, 2, 2.5, 3, -1, 0.5]);
      const exit = entry + k * dist;
      const fmt = (v) => `${v > 0 ? '+' : ''}${v}R`;
      const opts = uniq([k, -k, k * 2, k + 1]).map((v) => ({ id: String(v), label: fmt(v) }));
      return {
        ...choiceQ(r, opts, String(k)),
        concept: 'risk',
        prompt: `Long at ${entry}, stop at ${entry - dist}, closed at <b>${exit}</b>. What was the result in <b>R</b>?`,
        reveal: [],
        why: `1R = the distance to your stop = ${dist}. The trade made ${exit - entry > 0 ? '+' : ''}${exit - entry} → ${exit - entry} ÷ ${dist} = <b>${fmt(k)}</b>. Measuring in R makes every trade comparable, whatever the size.`,
      };
    }
    if (type === 'exp') {
      const wr = r.pick([30, 40, 50, 60]);
      const rr = r.pick([1, 1.5, 2, 3]);
      const e = Math.round(((wr / 100) * rr - (1 - wr / 100)) * 100) / 100;
      const opts = uniq([e, Math.round((wr / 100) * rr * 100) / 100, Math.round((e - 0.3) * 100) / 100, Math.round((e + 0.4) * 100) / 100]).map((v) => ({ id: String(v), label: `${v > 0 ? '+' : ''}${v}R per trade` }));
      return {
        ...choiceQ(r, opts, String(e)),
        concept: 'risk',
        prompt: `You win <b>${wr}%</b> of trades. Winners make <b>${rr}R</b>, losers lose 1R. What is your expectancy?`,
        reveal: [],
        why: `Expectancy = win% × avg win − loss% × avg loss = ${wr / 100} × ${rr} − ${(1 - wr / 100).toFixed(1)} × 1 = <b>${e > 0 ? '+' : ''}${e}R</b> per trade. ${e > 0 ? 'Positive: over many trades this makes money.' : 'Negative: this loses over time, however it feels.'}`,
      };
    }
    const rr = r.pick([1, 2, 3, 4]);
    const be = Math.round(100 / (1 + rr));
    const opts = uniq([be, 50, Math.round(100 / rr), be + 10]).map((v) => ({ id: String(v), label: `${v}%` }));
    return {
      ...choiceQ(r, opts, String(be)),
      concept: 'risk',
      prompt: `Every trade risks 1R to make <b>${rr}R</b>. What win rate do you need just to <b>break even</b>?`,
      reveal: [],
      why: `Break-even win rate = 1 ÷ (1 + RR) = 1 ÷ ${1 + rr} ≈ <b>${be}%</b>. With ${rr}:1 trades you can be wrong ${100 - be}% of the time and still not lose.`,
    };
  },
};

/** Static multiple-choice question from a lesson's bank. */
export function mcQ(item, seed) {
  const r = makeRng(seed);
  const opts = item.options.map((label, k) => ({ id: String(k), label }));
  return { ...choiceQ(r, opts, String(item.a)), concept: item.concept, prompt: item.q, reveal: [], why: item.why };
}
