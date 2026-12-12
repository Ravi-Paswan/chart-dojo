// Shared pieces for the drill generators: question builders for every kind, scene helpers and formatting.
// Every builder returns the fields the quiz runner and the fuzz test rely on: kind, check(sel), solve(), wrong(),
// answerLabel (plus options / zones / items as the kind needs).

import { makeRng, Builder, mirrorCandles, structureLabels, pickInstrument } from './market.js';

export const LETTERS = ['A', 'B', 'C', 'D'];

export function start(seed, pick) {
  const r = makeRng(seed);
  return { r, inst: pickInstrument(r, pick) };
}

export function fin(b, mir) {
  const c = b.finish();
  if (!mir) return { candles: c, piv: b.piv.map((p) => ({ ...p })) };
  return { candles: mirrorCandles(c), piv: b.piv.map((p) => ({ i: p.i, type: p.type === 'H' ? 'L' : 'H', p: -p.p })) };
}

/** options: [{id, label}]; answer: id. Options are shuffled unless keepOrder. */
export function choiceQ(r, options, answer, extra = {}) {
  const opts = extra.keepOrder ? options.slice() : r.shuffle(options);
  delete extra.keepOrder;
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

/** zones: [{good, p1, p2, i1, i2, tag?}] → letters assigned in a random order. */
export function zoneQ(r, zones, extra = {}) {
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

/** A typed numeric answer, accepted within ±tol. */
export function numberQ({ answer, tol, unit = '', placeholder, hint, label }, extra = {}) {
  const t = tol ?? 1e-9;
  return {
    kind: 'number',
    unit,
    placeholder,
    hint,
    answer,
    check: (s) => ({ ok: !!s && Number.isFinite(s.value) && Math.abs(s.value - answer) <= t + 1e-9 }),
    solve: () => ({ value: answer }),
    wrong: () => ({ value: answer + Math.max(t * 4 + 1, Math.abs(answer) * 0.5 + 1) }),
    answerLabel: label || `${fmtNum(answer)}${unit ? ' ' + unit : ''}`,
    ...extra,
  };
}

/** items in the correct order: [{id, label}]. Shown shuffled (never already solved). */
export function orderQ(r, items, extra = {}) {
  const want = items.map((x) => x.id);
  let shown = r.shuffle(items);
  for (let k = 0; k < 5 && shown.every((x, i) => x.id === want[i]); k++) shown = r.shuffle(items);
  if (shown.every((x, i) => x.id === want[i])) shown = items.slice().reverse();
  return {
    kind: 'order',
    items: shown,
    check: (s) => ({ ok: !!s && Array.isArray(s.order) && s.order.length === want.length && s.order.every((id, i) => id === want[i]) }),
    solve: () => ({ order: want.slice() }),
    wrong: () => ({ order: want.slice().reverse() }),
    answerLabel: items.map((x) => x.label.replace(/<[^>]+>/g, '')).join(' → '),
    ...extra,
  };
}

/** options: [{id, label, good}]: choose all the good ones (at least one is good, at least one isn't). */
export function multiQ(r, options, extra = {}) {
  const opts = r.shuffle(options);
  const good = options.filter((o) => o.good).map((o) => o.id).sort();
  const same = (a) => a.length === good.length && a.slice().sort().every((x, i) => x === good[i]);
  return {
    kind: 'multi',
    options: opts.map(({ id, label }) => ({ id, label })),
    check: (s) => ({ ok: !!s && Array.isArray(s.choices) && same(s.choices) }),
    solve: () => ({ choices: good.slice() }),
    wrong: () => ({ choices: good.length > 1 ? good.slice(1) : [...good, options.find((o) => !o.good).id] }),
    answerLabel: options.filter((o) => o.good).map((o) => o.label).join(' · '),
    ...extra,
  };
}

export function pivotTags(piv) {
  return structureLabels(piv).map((p) => ({ t: 'label', i: p.i, p: p.p, text: p.label, pos: p.type === 'H' ? 'above' : 'below', color: 'muted' }));
}

/** Rising structure: L0, H1, L1, H2 … Each pullback stays above the previous low (higher lows). */
export function upTrend(b, r, legs, { endOnHigh = true, style = 'n' } = {}) {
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

export function firstClose(c, from, pred) {
  for (let i = from; i < c.length; i++) if (pred(c[i])) return i;
  return -1;
}

/** Bounding box of candles i1..i2 (inclusive) as a zone/box shape. */
export function boxOf(c, i1, i2, pad = 0.05) {
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = i1; i <= i2; i++) {
    lo = Math.min(lo, c[i].l);
    hi = Math.max(hi, c[i].h);
  }
  return { i1, i2, p1: lo - pad, p2: hi + pad, lo, hi };
}

/**
 * Append a hand-made bullish 3-candle fair value gap whose bottom (candle 1's high) sits at `lo` and top
 * (candle 3's low) at `hi`. The builder's price should be a little under `lo`. Returns {i (middle), lo, hi}.
 */
export function bullGap(b, r, lo, hi) {
  const o1 = Math.min(b.p, lo - 0.12);
  const c1 = lo - r.range(0.04, 0.1);
  b.candle(o1, lo, Math.min(o1, c1) - r.range(0.05, 0.2), c1);
  const i = b.i + 1;
  const c2 = hi + r.range(0.2, 0.45);
  b.candle(c1, c2 + r.range(0.03, 0.12), c1 - r.range(0.02, 0.08), c2);
  const c3 = c2 + r.range(0.15, 0.45);
  b.candle(c2, c3 + r.range(0.05, 0.2), hi, c3);
  return { i, lo, hi, dir: 'bull', size: hi - lo };
}

/** The bearish twin of bullGap: top (candle 1's low) at `hi`, bottom (candle 3's high) at `lo`. Price should be a little above `hi`. */
export function bearGap(b, r, lo, hi) {
  const o1 = Math.max(b.p, hi + 0.12);
  const c1 = hi + r.range(0.04, 0.1);
  b.candle(o1, Math.max(o1, c1) + r.range(0.05, 0.2), hi, c1);
  const i = b.i + 1;
  const c2 = lo - r.range(0.2, 0.45);
  b.candle(c1, c1 + r.range(0.02, 0.08), c2 - r.range(0.03, 0.12), c2);
  const c3 = c2 - r.range(0.15, 0.45);
  b.candle(c2, lo, c3 - r.range(0.05, 0.2), c3);
  return { i, lo, hi, dir: 'bear', size: hi - lo };
}

/** Append n hand-made candles that all close against `dir` (dir 1 = down-close series in an up move). */
export function series(b, r, n, dir = 1) {
  const s = b.i + 1;
  for (let j = 0; j < n; j++) {
    const o = b.p;
    const c = o - dir * r.range(0.4, 0.7);
    const hi = Math.max(o, c) + r.range(0.04, 0.15);
    const lo = Math.min(o, c) - r.range(0.04, 0.16);
    b.candle(o, hi, lo, c);
  }
  return { s, e: b.i };
}

/** The quiz-facing price string for a unit value on an instrument. */
export const px = (inst, u) => inst.fmt(u);

export function fmtNum(v) {
  if (!Number.isFinite(v)) return String(v);
  const a = Math.abs(v);
  const dp = Number.isInteger(v) ? 0 : a >= 100 ? 2 : a >= 1 ? 2 : 4;
  return v.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: dp });
}
export const money = (v) => `$${v.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;

/** Round to an instrument tick (0.25 for index futures). */
export const tick = (v, t = 0.25) => Math.round(v / t) * t;
export const fmtPx = (v, dp = 2) => v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });

/** A row of NY times, one per candle, starting at t0 minutes after midnight with step minutes. */
export const timesFrom = (n, t0, step, fromMin) => Array.from({ length: n }, (_, i) => fromMin(t0 + i * step));

export { Builder, mirrorCandles };
