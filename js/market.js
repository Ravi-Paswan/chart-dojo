// Chart Dojo — simulated price action: seeded RNG, a candle builder with planted swing points, and detectors.
// All prices here are in abstract "units" (a normal candle moves ~0.5–1 unit). The chart maps units to an
// instrument's price only for the axis labels, so every detector and answer is scale-free.

export function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  const r = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.range = (lo, hi) => lo + r() * (hi - lo);
  r.int = (lo, hi) => Math.floor(lo + r() * (hi - lo + 1));
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  r.chance = (p) => r() < p;
  r.shuffle = (arr) => {
    const a2 = arr.slice();
    for (let i = a2.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a2[i], a2[j]] = [a2[j], a2[i]];
    }
    return a2;
  };
  r.gauss = () => {
    let u = 0;
    while (!u) u = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
  };
  return r;
}

const STYLE = {
  i: { noise: 0.1, wick: 0.16 }, // impulse / displacement: big same-colour bodies, small wicks
  n: { noise: 0.42, wick: 0.38 }, // normal swing
  c: { noise: 0.75, wick: 0.5 }, // chop / grind
};

export class Builder {
  constructor(r, start = 0) {
    this.r = r;
    this.c = [];
    this.p = start;
    this.piv = []; // {i, type:'H'|'L', p}
  }
  get i() {
    return this.c.length - 1;
  }
  get last() {
    return this.c[this.c.length - 1];
  }

  /** Move price by `delta` over `n` candles. opt.floor / opt.ceil keep every candle strictly inside a level. */
  seg(n, delta, style = 'n', opt = {}) {
    const r = this.r;
    const { noise, wick } = STYLE[style];
    const from = this.p;
    for (let k = 1; k <= n; k++) {
      const o = this.p;
      let c = k === n ? from + delta : from + (delta * k) / n + r.gauss() * noise;
      if (style === 'i' && Math.sign(c - o) !== Math.sign(delta)) c = o + (delta / n) * 0.7;
      if (opt.floor != null) c = Math.max(c, opt.floor + 0.2);
      if (opt.ceil != null) c = Math.min(c, opt.ceil - 0.2);
      let h = Math.max(o, c) + r() * r() * wick * 1.6 + 0.04;
      let l = Math.min(o, c) - r() * r() * wick * 1.6 - 0.04;
      if (opt.floor != null) l = Math.max(l, opt.floor + 0.06);
      if (opt.ceil != null) h = Math.min(h, opt.ceil - 0.06);
      l = Math.min(l, o, c);
      h = Math.max(h, o, c);
      this.c.push({ o, h, l, c });
      this.p = c;
    }
    return this;
  }

  /** Append one hand-made candle. Prices are relative to nothing — absolute units. */
  candle(o, h, l, c) {
    this.c.push({ o, h: Math.max(h, o, c), l: Math.min(l, o, c), c });
    this.p = c;
    return this;
  }

  /** Make the last candle a clean swing high/low against the candles to its left, and remember its level. */
  pivot(type) {
    const i = this.i;
    const cd = this.c[i];
    if (type === 'H') {
      let m = -Infinity;
      for (let j = Math.max(0, i - 3); j < i; j++) m = Math.max(m, this.c[j].h);
      cd.h = Math.max(cd.h, m + 0.12, cd.c + 0.08);
      this.piv.push({ i, type, p: cd.h });
    } else {
      let m = Infinity;
      for (let j = Math.max(0, i - 3); j < i; j++) m = Math.min(m, this.c[j].l);
      cd.l = Math.min(cd.l, m - 0.12, cd.c - 0.08);
      this.piv.push({ i, type, p: cd.l });
    }
    return this.piv[this.piv.length - 1];
  }

  /** Keep the 3 candles after each pivot from poking past it (so pivots stay true swing points). */
  finish() {
    for (const pv of this.piv) {
      for (let j = pv.i + 1; j <= Math.min(this.c.length - 1, pv.i + 3); j++) {
        const cd = this.c[j];
        if (pv.type === 'H' && cd.h >= pv.p && Math.max(cd.o, cd.c) < pv.p - 0.1) cd.h = Math.max(Math.max(cd.o, cd.c), pv.p - 0.05 - this.r() * 0.05);
        if (pv.type === 'L' && cd.l <= pv.p && Math.min(cd.o, cd.c) > pv.p + 0.1) cd.l = Math.min(Math.min(cd.o, cd.c), pv.p + 0.05 + this.r() * 0.05);
      }
    }
    return this.c;
  }
}

/** Flip a bullish picture into its bearish twin (prices negate; highs ↔ lows). */
export function mirrorCandles(c) {
  return c.map((x) => ({ o: -x.o, c: -x.c, h: -x.l, l: -x.h }));
}

// ------------------------------------------------------------------------------------------- detectors

export const isBull = (cd) => cd.c > cd.o;
export const isBear = (cd) => cd.c < cd.o;
export const avgRange = (c) => c.reduce((s, x) => s + (x.h - x.l), 0) / Math.max(1, c.length);

/** Fractal swing points: a high higher than the `n` candles on each side (strict). */
export function swings(c, n = 2) {
  const hi = [];
  const lo = [];
  for (let i = n; i < c.length - n; i++) {
    let H = true;
    let L = true;
    for (let j = i - n; j <= i + n; j++) {
      if (j === i) continue;
      if (c[j].h >= c[i].h) H = false;
      if (c[j].l <= c[i].l) L = false;
    }
    if (H) hi.push(i);
    if (L) lo.push(i);
  }
  return { hi, lo };
}

/** Three-candle fair value gaps. Bullish: candle 3's low above candle 1's high. `i` = the middle candle. */
export function fvgs(c, min = 0.08) {
  const out = [];
  for (let i = 1; i < c.length - 1; i++) {
    const a = c[i - 1];
    const z = c[i + 1];
    if (z.l - a.h > min) out.push({ i, dir: 'bull', lo: a.h, hi: z.l, size: z.l - a.h });
    if (a.l - z.h > min) out.push({ i, dir: 'bear', lo: z.h, hi: a.l, size: a.l - z.h });
  }
  return out;
}

/** Label pivots HH / HL / LH / LL against the previous pivot of the same type. */
export function structureLabels(piv) {
  let lastH = null;
  let lastL = null;
  return piv.map((p) => {
    let t;
    if (p.type === 'H') {
      t = lastH == null ? 'H' : p.p > lastH ? 'HH' : 'LH';
      lastH = p.p;
    } else {
      t = lastL == null ? 'L' : p.p > lastL ? 'HL' : 'LL';
      lastL = p.p;
    }
    return { ...p, label: t };
  });
}

// ----------------------------------------------------------------------------------------- instruments

// The 2022 playlist teaches index futures (ES, NQ) and FX majors with the dollar index. `scale` maps one
// abstract unit to the instrument's price; `tick` rounds axis labels to something the instrument can print.
export const INSTRUMENTS = [
  { name: 'ES', long: 'E-mini S&P 500', base: 5320, scale: 2.5, dp: 2 },
  { name: 'NQ', long: 'E-mini Nasdaq-100', base: 18650, scale: 9, dp: 2 },
  { name: 'EURUSD', long: 'Euro / US dollar', base: 1.085, scale: 0.0004, dp: 5 },
  { name: 'GBPUSD', long: 'British pound / US dollar', base: 1.272, scale: 0.0005, dp: 5 },
  { name: 'USDCAD', long: 'US dollar / Canadian dollar', base: 1.362, scale: 0.0004, dp: 5 },
  { name: 'DXY', long: 'US dollar index', base: 104.2, scale: 0.035, dp: 3 },
];
export const TIMEFRAMES = ['1m', '5m', '15m', '1H'];

export function instrument(name, tf) {
  const inst = INSTRUMENTS.find((x) => x.name === name) || INSTRUMENTS[0];
  return { ...inst, tf, fmt: (u) => (inst.base + u * inst.scale).toLocaleString('en-US', { minimumFractionDigits: inst.dp, maximumFractionDigits: inst.dp, useGrouping: false }) };
}

export function pickInstrument(r, { names, tfs } = {}) {
  const list = names ? INSTRUMENTS.filter((x) => names.includes(x.name)) : INSTRUMENTS.filter((x) => x.name !== 'DXY');
  return instrument(r.pick(list).name, r.pick(tfs || TIMEFRAMES));
}

/** Merge every k consecutive candles into one (5 one-minute candles → one 5-minute candle). */
export function resample(c, k) {
  const out = [];
  for (let i = 0; i < c.length; i += k) {
    const g = c.slice(i, i + k);
    out.push({ o: g[0].o, c: g[g.length - 1].c, h: Math.max(...g.map((x) => x.h)), l: Math.min(...g.map((x) => x.l)) });
  }
  return out;
}
