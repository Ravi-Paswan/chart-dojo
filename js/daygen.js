// Trade the Day: a full synthetic session from a content/scenarios.json template.
//
// Each template is scripted here once, in its bullish ("canonical long") form, as 5-minute bars from 18:00
// (the futures day starts the evening before) to 16:00 New York time. The 5-minute bars are split into
// 1-minute bars whose high/low/open/close add back up exactly, so 1m, 5m and 15m views always agree.
// A day is mirrored (prices negate, highs ↔ lows) to give its bearish twin.
//
// Everything is pure and seeded: dayGen(seed, tplId?) → day; Ticket simulates an order minute by minute;
// grade() scores the process (pre-market plan, decision, entry, stop) and reports the result in R.

import { makeRng, Builder, fvgs, resample, instrument } from './market.js';
import { bullGap } from './drillkit.js';
import { toMin, fromMin } from './time.js';
import { SCENARIOS } from './content.js';

export const T0 = 18 * 60; // 18:00 NY, the start of the futures day
export const BARS = 264; // 5-minute bars, 18:00 → 16:00
export const MINUTES = BARS * 5;
/** 5-minute bar index of a NY 'HH:MM' (18:00 → 0, 00:00 → 72, 08:30 → 174, 16:00 → 264). */
export const idx = (hm) => ((toMin(hm) - T0 + 1440) % 1440) / 5;
/** NY 'HH:MM' of a minute index (0 = 18:00). */
export const clock = (m) => fromMin(T0 + m);
export const minuteOf = (hm) => idx(hm) * 5;
const A = 12; // the day's average range in units

// --------------------------------------------------------------------------------------------- builder

class Day {
  constructor(r) {
    this.r = r;
    this.b = new Builder(r, 0);
    this.lv = {}; // reference prices: mo, o830, pdh, pdl, …
    this.ev = {}; // events: run, trig, fvg, legHi, tap, mss
    this.noGap = new Set(); // 5m bars whose 1m split must not leave a gap
    this.levels = []; // extra labelled levels [{p, label}]
  }
  get p() {
    return this.b.p;
  }
  get n() {
    return this.b.c.length;
  }
  /** Bars up to (not including) the bar at hm, ending at price p. */
  to(hm, p, style = 'n', opt = {}) {
    const k = idx(hm) - this.n;
    if (k > 0) this.b.seg(k, p - this.b.p, style, opt);
    return this;
  }
  open(name) {
    this.lv[name] = this.b.p;
    return this.b.p;
  }
  /** Bars up to and including the bar at hm, whose low is exactly p (a clean swing low). */
  swingLow(hm, p) {
    const k = idx(hm) + 1 - this.n;
    if (k > 1) this.b.seg(k - 1, p + this.r.range(0.3, 0.55) - this.b.p, 'n', { floor: p });
    const o = Math.max(this.b.p, p + 0.12);
    const c = o + this.r.range(-0.05, 0.3);
    this.b.candle(o, Math.max(o, c) + this.r.range(0.05, 0.2), p, c);
    return { i: this.b.i, p };
  }
  swingHigh(hm, p) {
    const k = idx(hm) + 1 - this.n;
    if (k > 1) this.b.seg(k - 1, p - this.r.range(0.3, 0.55) - this.b.p, 'n', { ceil: p });
    const o = Math.min(this.b.p, p - 0.12);
    const c = o - this.r.range(-0.05, 0.3);
    this.b.candle(o, p, Math.min(o, c) - this.r.range(0.05, 0.2), c);
    return { i: this.b.i, p };
  }
  /** One bar that wicks to `low` and closes back up: the liquidity run. */
  sweep(low) {
    const o = this.b.p;
    const c = low + this.r.range(0.35, 0.7);
    this.b.candle(o, Math.max(o, c) + this.r.range(0.05, 0.2), low, c);
    this.ev.run = { i: this.b.i, p: low };
    return this.ev.run;
  }
  /** A slow, overlapping walk to price p (no FVG on 5m or 1m). */
  stairs(p, step = 0.28, w = 0.24) {
    const n = Math.max(2, Math.ceil(Math.abs(p - this.b.p) / step));
    const d = (p - this.b.p) / n;
    for (let k = 0; k < n; k++) {
      const o = this.b.p;
      const c = k === n - 1 ? p : o + d * this.r.range(0.75, 1.25);
      this.b.candle(o, Math.max(o, c) + w + this.r() * 0.08, Math.min(o, c) - w - this.r() * 0.08, c);
      this.noGap.add(this.b.i);
    }
  }
  /**
   * Displacement up from the run through `trig`, with a bullish FVG between fractions f1..f2 of the leg
   * (run low → leg high). Sets ev.fvg {i, lo, hi, c1}, ev.legHi, ev.mss.
   */
  disp(trig, { f1 = 0.16, f2 = 0.4, over = [0.8, 1.3], legHi = null } = {}) {
    const { r, b } = this;
    const low = this.ev.run.p;
    const H = legHi ?? trig + r.range(over[0], over[1]);
    const leg = H - low;
    const lo = Math.max(low + f1 * leg, b.p + 0.2);
    const hi = Math.max(lo + 0.45, low + f2 * leg);
    const g = bullGap(b, r, lo, hi);
    const up = r.int(1, 2);
    b.seg(up, H - 0.2 - b.p, 'i', { floor: hi + 0.1 });
    const o = b.p;
    b.candle(o, H, o - r.range(0.05, 0.15), H - r.range(0.08, 0.25));
    this.ev.fvg = { i: g.i, lo: g.lo, hi: g.hi, c1: b.c[g.i - 1].l };
    this.ev.legHi = { i: b.i, p: H };
    this.ev.dispEnd = b.i;
    this.ev.trig = this.ev.trig || { p: trig };
    this.ev.trig.p = trig;
    const k = b.c.findIndex((c, i) => i > this.ev.run.i && c.c > trig);
    this.ev.mss = { i: k };
    return this.ev.fvg;
  }
  /** Drift back toward the FVG and tag its near edge on the bar at hm; bodies hold above the far edge. */
  retrace(hm, { depth = 0.3, ceil = null, g = this.ev.fvg } = {}) {
    const top = ceil ?? this.ev.legHi.p;
    const k = idx(hm) - this.n;
    if (k > 0) this.b.seg(k, g.hi + this.r.range(0.3, 0.6) - this.b.p, 'n', { floor: g.hi + 0.1, ceil: top });
    const o = this.b.p;
    const c = g.hi + this.r.range(0.15, 0.4);
    this.b.candle(o, Math.min(top - 0.06, Math.max(o, c) + this.r.range(0.05, 0.15)), g.hi - depth * (g.hi - g.lo), c);
    this.ev.tap = { i: this.b.i };
  }
  tail(lo, hi) {
    this.to('16:00', this.r.range(lo + 0.3 * (hi - lo), hi - 0.3 * (hi - lo)), 'c', { floor: lo, ceil: hi });
  }
  quietNight(drift = 0) {
    this.to('00:00', drift + this.r.range(-0.4, 0.4), 'c', { floor: -1.6 + Math.min(0, drift), ceil: 1.6 + Math.max(0, drift) });
    return this.open('mo');
  }
}

/** A 15-minute bullish FVG between lo and hi (three 15m candles = nine 5m bars). Returns {lo, hi, c1, i}. */
function gap15(d, lo, hi) {
  const { b, r } = d;
  while (d.n % 3) b.seg(1, -0.05, 'n', { ceil: lo });
  const s = d.n;
  b.seg(2, lo - 0.35 - b.p, 'n', { ceil: lo + 0.06 });
  const o = b.p;
  b.candle(o, lo, o - r.range(0.1, 0.25), lo - r.range(0.08, 0.2)); // candle 1 closes at its high: lo
  b.seg(3, hi + r.range(0.5, 0.8) - b.p, 'i');
  const o3 = b.p;
  b.candle(o3, o3 + r.range(0.1, 0.25), hi, o3 + r.range(0.05, 0.3)); // candle 3's low: hi
  b.seg(2, r.range(0.2, 0.5), 'n', { floor: hi + 0.06 });
  const c1 = Math.min(...b.c.slice(s, s + 3).map((c) => c.l));
  return { lo, hi, c1, i: s + 4, tf: '15m' };
}

// ------------------------------------------------------------------------------------- the templates

// Fields: canonMir (the template's own direction is the mirror of the script), daily (the daily chart's story),
// bias / draw (canonical expected pre-market answers), window (accepted window ids), start (pre-market time),
// market, news [[time, impact, event]], weekday, script(d, r) → returns false to retry.
const S = {
  'bear-classic-830': {
    canonMir: true, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '08:00', news: [['08:30', 'red', 'USD · CPI']],
    script(d, r) {
      const mo = d.quietNight();
      d.to('02:00', mo + r.range(-0.3, 0.3), 'c', { floor: mo - 1, ceil: mo + 1.2 });
      const eq = mo - 0.3 * A;
      d.lv.judas = eq;
      const L1 = d.swingLow('03:00', eq);
      d.swingHigh('04:00', eq + r.range(1.6, 2.2));
      const L2 = d.swingLow('05:00', eq + r.range(0.02, 0.07));
      d.levels.push({ p: Math.max(L1.p, L2.p), label: 'relatively equal lows', i: L1.i });
      const trig = d.swingHigh('08:15', Math.min(mo - 0.5, eq + r.range(2.1, 2.7)));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('08:30', trig.p - r.range(0.6, 1), 'n', { ceil: trig.p, floor: L2.p + 0.3 });
      d.open('o830');
      d.sweep(L1.p - 0.1 * A);
      const g = d.disp(trig.p);
      d.retrace('09:05');
      const H = d.ev.legHi.p;
      d.lv.pdh = H + r.range(2.5, 4.5);
      d.to('10:00', H + r.range(0.3, 0.8), 'n', { floor: g.lo });
      d.to('10:45', d.lv.pdh + r.range(0.3, 0.7), 'n', { floor: H - 1.5 });
      d.tail(d.lv.pdh - 3.5, d.lv.pdh + 0.9);
      d.targets = [{ p: H, label: 'short-term high' }, { p: d.lv.pdh, label: 'previous-day high' }];
    },
  },

  'bull-classic-930': {
    canonMir: false, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '08:00', news: [['08:30', 'orange', 'USD · Jobless claims']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('02:30', mo - r.range(2.6, 3.2), 'n', { floor: mo - 3.8 });
      const g0 = bullGap(b, r, b.p + 0.25, b.p + 0.25 + r.range(0.75, 1.0));
      d.levels.push({ p: g0.hi, label: 'old FVG', i: g0.i, box: [g0.lo, g0.hi] });
      d.ev.oldGap = g0;
      const H1 = d.swingHigh('04:30', mo + r.range(1.0, 1.5));
      d.swingLow('05:30', mo - r.range(0.3, 0.6));
      const H2 = d.swingHigh('06:30', H1.p - r.range(0.02, 0.07));
      d.to('08:30', mo - r.range(0.35, 0.6), 'n', { floor: g0.hi + 1.0, ceil: H2.p - 0.4 });
      const o830 = d.open('o830');
      const stl = d.swingLow('09:00', g0.hi + r.range(0.5, 0.8));
      const trig = d.swingHigh('09:20', o830 + r.range(-0.1, 0.25));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('09:30', trig.p - r.range(0.5, 0.8), 'n', { ceil: trig.p, floor: stl.p + 0.2 });
      b.seg(1, stl.p - 0.15 - b.p, 'i');
      d.sweep(g0.hi - r.range(0.25, 0.5) * (g0.hi - g0.lo));
      const eqh = Math.max(H1.p, H2.p);
      const g = d.disp(trig.p, { over: [0.6, 1.0] });
      if (eqh - d.ev.legHi.p < 0.5) return false;
      d.retrace('10:05');
      d.to('10:55', eqh + r.range(0.25, 0.5), 'n', { floor: g.lo });
      d.tail(eqh - 2.5, eqh + 0.8);
      d.levels.push({ p: eqh, label: 'relatively equal highs', i: H1.i });
      d.targets = [{ p: eqh, label: 'relatively equal highs' }];
    },
  },

  'no-fvg-break': {
    canonMir: true, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '08:00', news: [['08:30', 'red', 'USD · Retail sales']],
    script(d, r) {
      const mo = d.quietNight();
      d.to('03:00', mo - r.range(0.6, 1.2), 'c', { floor: mo - 2, ceil: mo + 1 });
      const L = d.swingLow('06:00', mo - r.range(1.8, 2.3));
      const trig = d.swingHigh('08:00', L.p + r.range(1.8, 2.3));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('08:30', trig.p - r.range(0.6, 0.9), 'n', { ceil: trig.p, floor: L.p + 0.3 });
      d.open('o830');
      const run = d.sweep(L.p - r.range(0.6, 0.9));
      d.stairs(trig.p + r.range(0.6, 0.9));
      d.ev.legHi = { i: d.b.i, p: d.b.last.h };
      d.ev.mss = { i: d.b.c.findIndex((c, i) => i > run.i && c.c > trig.p) };
      const top = d.ev.legHi.p;
      d.to('10:00', top - r.range(0.6, 1.2), 'c', { floor: run.p + 1, ceil: top + 0.4 });
      d.to('11:00', top + r.range(1.5, 2.5), 'n', { floor: run.p + 1 });
      d.tail(top - 0.5, top + 3.5);
    },
    check(d) {
      const { run, legHi } = d.ev;
      const leg = (c) => fvgs(c.slice(run.i - 1, legHi.i + 2), 0.04).some((f) => f.dir === 'bull');
      return !leg(d.m5) && !fvgs(d.m1.slice(run.i * 5 - 2, legHi.i * 5 + 7), 0.04).some((f) => f.dir === 'bull');
    },
  },

  'fvg-in-discount': {
    canonMir: true, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '08:00', news: [['10:00', 'orange', 'USD · Consumer confidence']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('04:00', mo + r.range(-0.8, 0.8), 'c', { floor: mo - 1.6, ceil: mo + 1.6 });
      d.to('08:30', mo + r.range(-0.5, 0.5), 'c', { floor: mo - 1.6, ceil: mo + 1.6 });
      d.open('o830');
      const stl = d.swingLow('09:00', mo - r.range(2.0, 2.5));
      const trig = d.swingHigh('09:20', stl.p + r.range(1.6, 2.1));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('09:30', trig.p - 0.6, 'n', { ceil: trig.p, floor: stl.p + 0.2 });
      const run = d.sweep(stl.p - r.range(0.5, 0.8));
      const H = trig.p + r.range(1.4, 2.0);
      const leg = H - run.p;
      const lo = run.p + 0.5 * leg + r.range(0.6, 0.8);
      d.stairs(lo - 0.3, 0.55, 0.45);
      const g = bullGap(b, r, lo, Math.min(H - 0.5, lo + r.range(0.5, 0.75)));
      b.seg(1, H - 0.2 - b.p, 'i', { floor: g.hi + 0.1 });
      b.candle(b.p, H, b.p - 0.1, H - r.range(0.08, 0.25));
      d.ev.fvg = { i: g.i, lo: g.lo, hi: g.hi, c1: b.c[g.i - 1].l };
      d.ev.legHi = { i: b.i, p: H };
      d.ev.dispEnd = b.i;
      d.ev.mss = { i: b.c.findIndex((c, i) => i > run.i && c.c > trig.p) };
      d.retrace('10:00');
      if (r.chance(0.5)) {
        d.to('11:00', H + r.range(1, 2), 'n', { floor: g.lo });
        d.tail(H - 1, H + 3);
      } else {
        d.to('11:00', run.p - r.range(0.3, 0.8), 'n', { ceil: g.hi + 0.3 });
        d.tail(run.p - 2.5, run.p + 1.5);
      }
    },
    check(d) {
      const { run, legHi } = d.ev;
      const mid = (run.p + legHi.p) / 2;
      const bad = (list) => list.some((f) => f.dir === 'bull' && f.lo < mid);
      return !bad(fvgs(d.m5.slice(run.i - 1, legHi.i + 2), 0.04)) && !bad(fvgs(d.m1.slice(run.i * 5 - 2, legHi.i * 5 + 7), 0.04));
    },
  },

  'no-displacement': {
    canonMir: false, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '08:00', news: [['08:30', 'orange', 'USD · PPI']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('02:30', mo - r.range(1.5, 2), 'n', { floor: mo - 2.6 });
      const g0 = bullGap(b, r, b.p + 0.25, b.p + 0.25 + r.range(0.8, 1.1));
      d.levels.push({ p: g0.hi, label: 'old FVG', i: g0.i, box: [g0.lo, g0.hi] });
      d.swingHigh('05:00', g0.hi + r.range(2.6, 3.2));
      d.to('08:30', g0.hi + r.range(1.4, 1.8), 'n', { floor: g0.hi + 1.1 });
      d.open('o830');
      const ol = d.swingLow('08:45', g0.hi + r.range(0.7, 0.9));
      d.levels.push({ p: ol.p, label: 'old low', i: ol.i });
      d.lv.oldLow = ol.p;
      d.to('09:30', ol.p + r.range(0.6, 1), 'n', { floor: ol.p, ceil: ol.p + 1.8 });
      d.sweep(g0.hi - r.range(0.3, 0.5) * (g0.hi - g0.lo));
      d.stairs(Math.max(d.p + 0.1, ol.p - r.range(0.5, 0.7)), 0.22, 0.2);
      d.stairs(g0.lo - r.range(0.6, 1.2), 0.22, 0.2);
      d.to('11:00', g0.lo - r.range(1.2, 1.8), 'c', { ceil: ol.p - 0.4 });
      d.tail(g0.lo - 3.5, ol.p - 0.4);
    },
    check(d) {
      const ol = d.lv.oldLow;
      const s = d.ev.run.i + 1;
      const e = idx('11:00');
      return d.m5.slice(s, e).every((c) => c.h < ol) && !fvgs(d.m5.slice(s - 1, e), 0.04).some((f) => f.dir === 'bull');
    },
  },

  'two-fvg': {
    canonMir: true, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '08:00', news: [['08:30', 'red', 'USD · Non-farm payrolls']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('03:00', mo - r.range(0.5, 1), 'c', { floor: mo - 1.8, ceil: mo + 1.2 });
      const L = d.swingLow('06:30', mo - r.range(1.8, 2.4));
      d.levels.push({ p: L.p, label: 'sell-side', i: L.i });
      const trig = d.swingHigh('08:10', L.p + r.range(1.4, 1.9));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('08:30', trig.p - 0.6, 'n', { ceil: trig.p, floor: L.p + 0.3 });
      d.open('o830');
      const run = d.sweep(L.p - r.range(0.4, 0.7));
      const s1 = b.p + 0.2;
      const small = bullGap(b, r, s1, s1 + r.range(0.4, 0.55));
      const m1 = b.p + 0.2;
      const main = bullGap(b, r, m1, m1 + r.range(0.8, 1.1));
      const H = Math.max(trig.p + 0.8, run.p + 2 * (main.hi - run.p) + r.range(0.3, 0.8));
      b.seg(r.int(2, 3), H - 0.2 - b.p, 'i', { floor: main.hi + 0.1 });
      b.candle(b.p, H, b.p - 0.1, H - r.range(0.08, 0.25));
      d.ev.fvg = { i: main.i, lo: main.lo, hi: main.hi, c1: b.c[main.i - 1].l };
      d.ev.fvg2 = { i: small.i, lo: small.lo, hi: small.hi, c1: b.c[small.i - 1].l };
      d.ev.legHi = { i: b.i, p: H };
      d.ev.dispEnd = b.i;
      d.ev.mss = { i: b.c.findIndex((c, i) => i > run.i && c.c > trig.p) };
      // 08:50: stab through the main gap into the small one, close back above the main gap
      const k = idx('08:50') - d.n;
      if (k > 0) b.seg(k, main.hi + 0.5 - b.p, 'n', { floor: main.hi + 0.1, ceil: H });
      const o = b.p;
      b.candle(o, Math.min(H - 0.06, o + 0.1), small.hi - r.range(0.25, 0.45) * (small.hi - small.lo), main.hi + r.range(0.1, 0.3));
      d.ev.tap = { i: b.i };
      d.lv.pdh = H + r.range(2.5, 4);
      d.to('10:00', H + r.range(0.3, 0.7), 'n', { floor: main.lo });
      d.to('11:00', d.lv.pdh + r.range(0.3, 0.6), 'n', { floor: H - 1.5 });
      d.tail(d.lv.pdh - 3, d.lv.pdh + 0.8);
      d.targets = [{ p: H, label: 'short-term high' }, { p: d.lv.pdh, label: 'previous-day high' }];
      d.stopBeyond = small.lo; // the stop must allow for the stab into the second gap
    },
  },

  'big-overnight': {
    canonMir: false, daily: 'bull', bias: 'bull', draw: 'up', window: ['pm'], start: '08:00', news: [['10:00', 'orange', 'USD · JOLTS job openings']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('02:00', mo + r.range(-0.3, 0.3), 'c', { floor: mo - 1, ceil: mo + 1 });
      const rally = r.range(2.2, 2.6) * A;
      d.to('06:30', mo + rally - 4, 'n', { floor: mo - 0.5 });
      const g0 = bullGap(b, r, b.p + 0.25, b.p + 0.25 + r.range(0.8, 1.1));
      d.levels.push({ p: g0.hi, label: 'FVG', i: g0.i, box: [g0.lo, g0.hi] });
      const top = d.swingHigh('07:30', g0.hi + r.range(3.5, 4.2));
      d.to('08:30', top.p - r.range(1.2, 1.8), 'n', { ceil: top.p, floor: g0.hi + 1.2 });
      d.open('o830');
      const eq = g0.hi + r.range(0.6, 0.9);
      d.swingLow('09:45', eq);
      d.to('10:40', top.p - r.range(0.6, 1), 'c', { floor: eq + 0.2, ceil: top.p - 0.2 });
      const E2 = d.swingLow('11:30', eq + r.range(0.02, 0.06));
      d.levels.push({ p: E2.p, label: 'relatively equal lows', i: E2.i });
      d.to('12:40', eq + r.range(1.2, 1.8), 'c', { floor: eq + 0.4, ceil: top.p - 0.6 });
      const trig = d.swingHigh('13:05', eq + r.range(1.3, 1.7));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('13:20', eq + 0.4, 'n', { ceil: trig.p, floor: eq + 0.15 });
      d.sweep(g0.hi - r.range(0.25, 0.45) * (g0.hi - g0.lo));
      const g = d.disp(trig.p, { over: [0.7, 1.1] });
      if (top.p - d.ev.legHi.p < 0.6) return false;
      d.retrace('14:20');
      d.to('15:30', top.p + r.range(0.4, 1), 'n', { floor: g.lo });
      d.tail(top.p - 1.5, top.p + 1.6);
      d.targets = [{ p: top.p, label: 'overnight high' }];
    },
  },

  'lunch-sweep-pm': {
    canonMir: false, daily: 'bull', bias: 'bull', draw: 'up', window: ['pm'], start: '08:00', news: [['08:30', 'orange', 'USD · Durable goods']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('08:30', mo + r.range(-0.6, 0.4), 'c', { floor: mo - 1.6, ceil: mo + 1.4 });
      d.open('o830');
      d.to('10:15', b.p + r.range(3.5, 4.5), 'n', { floor: b.p - 0.8 });
      const g0 = bullGap(b, r, b.p + 0.2, b.p + 0.2 + r.range(0.7, 0.9));
      d.levels.push({ p: g0.hi, label: '5m FVG', i: g0.i, box: [g0.lo, g0.hi] });
      const top = d.swingHigh('11:00', g0.hi + r.range(3.7, 4.3));
      const ll = d.swingLow('12:15', g0.hi + r.range(0.6, 0.9));
      d.levels.push({ p: ll.p, label: 'lunch low', i: ll.i });
      const trig = d.swingHigh('12:45', ll.p + r.range(1.2, 1.6));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('13:05', ll.p + 0.4, 'c', { ceil: trig.p, floor: ll.p + 0.15 });
      d.sweep(g0.hi - r.range(0.25, 0.45) * (g0.hi - g0.lo));
      const g = d.disp(trig.p, { over: [0.7, 1.1] });
      if (top.p - d.ev.legHi.p < 0.6) return false;
      d.retrace('13:50');
      d.lv.pdh = top.p + r.range(1.8, 3);
      d.to('15:20', d.lv.pdh + r.range(0.3, 0.6), 'n', { floor: g.lo });
      d.tail(d.lv.pdh - 2, d.lv.pdh + 0.8);
      d.targets = [{ p: top.p, label: 'morning high' }, { p: d.lv.pdh, label: 'previous-day high' }];
    },
  },

  'consolidation-3pm': {
    canonMir: true, daily: 'range', bias: 'neutral', draw: 'mid', window: ['pm'], start: '08:00', news: [],
    script(d, r) {
      const mo = d.quietNight();
      d.to('09:30', mo + r.range(-0.5, 0.5), 'c', { floor: mo - 1.5, ceil: mo + 1.5 });
      d.open('o830');
      const RH = d.swingHigh('10:05', mo + r.range(3.2, 3.8));
      const RL = d.swingLow('10:50', mo - r.range(3.2, 3.8));
      const eq = RL.p + r.range(0.7, 1.0);
      d.to('12:15', mo + r.range(0, 1.2), 'c', { floor: eq + 0.3, ceil: RH.p - 0.3 });
      d.swingLow('12:40', eq);
      d.to('13:35', mo + r.range(0.5, 1.5), 'c', { floor: eq + 0.3, ceil: RH.p - 0.3 });
      const E2 = d.swingLow('14:10', eq + r.range(0.02, 0.06));
      d.levels.push({ p: E2.p, label: 'relatively equal lows', i: E2.i });
      const trig = d.swingHigh('14:45', eq + r.range(1.1, 1.5));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('15:00', eq + 0.4, 'n', { ceil: trig.p, floor: eq + 0.15 });
      d.sweep(eq - r.range(0.4, 0.7));
      const mid = (RH.p + RL.p) / 2;
      const g = d.disp(trig.p, { over: [0.6, 0.9] });
      if (mid - d.ev.legHi.p < 0.5) return false;
      d.retrace('15:35');
      d.to('15:55', mid + r.range(0.2, 0.5), 'n', { floor: g.lo });
      d.tail(mid - 0.8, mid + 0.9);
      d.lv.mid = mid;
      d.targets = [{ p: mid, label: "middle of the day's range" }];
    },
  },

  'heavy-no-judas': {
    canonMir: true, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '08:00', news: [['08:30', 'red', 'USD · CPI']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight(0.3);
      d.to('05:00', mo + r.range(1.5, 2.2), 'n', { floor: mo });
      d.to('08:30', mo + r.range(2, 2.6), 'c', { floor: mo + 0.6 });
      const o830 = d.open('o830');
      d.lv.heavy = true;
      for (let k = 0; k < 3; k++) {
        b.seg(r.int(2, 4), r.range(0.4, 0.8), 'n', { floor: o830 });
        const lo = b.p + 0.2;
        bullGap(b, r, lo, lo + r.range(0.25, 0.4));
        b.seg(r.int(3, 6), r.range(-0.5, 0.3), 'c', { floor: Math.max(o830, lo - 0.1) });
      }
      d.to('11:00', b.p + r.range(1, 1.8), 'n', { floor: o830 + 0.5 });
      d.tail(b.p - 1.5, b.p + 2);
    },
    check(d) {
      const mo = d.lv.mo;
      const o = d.lv.o830;
      return d.m5.slice(idx('00:00'), idx('08:30')).every((c) => c.l >= mo - 1e-9) && d.m5.slice(idx('08:30'), idx('11:00')).every((c) => c.l >= o - 1e-9);
    },
  },

  'fomc-day': {
    canonMir: false, daily: 'bull', bias: 'bull', draw: 'up', window: ['none'], start: '08:00', weekday: 'Wednesday',
    news: [['14:00', 'red', 'USD · FOMC statement'], ['14:30', 'red', 'USD · FOMC press conference']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('09:30', mo + r.range(-0.6, 0.6), 'c', { floor: mo - 1.8, ceil: mo + 1.8 });
      d.open('o830');
      const q = b.p;
      d.to('14:00', q + r.range(-0.3, 0.3), 'c', { floor: q - 1.1, ceil: q + 1.1 });
      b.seg(1, -r.range(1.6, 2.2), 'i'); // 14:00: the first leg
      const low1 = b.last.l;
      const lo = b.p + 0.15;
      const g = bullGap(b, r, lo, lo + r.range(0.45, 0.6)); // 14:05: another leg, leaving a gap
      b.seg(1, r.range(1.2, 1.7), 'i');
      const hi2 = b.last.h;
      if (g.hi > (hi2 + low1) / 2) return false;
      const o = b.p; // 14:25: the fake-out into the gap, below 50% of the 2 PM range
      b.candle(o, o + 0.08, g.hi - r.range(0.3, 0.5) * (g.hi - g.lo), g.hi + r.range(0.05, 0.2));
      d.levels.push({ p: (hi2 + low1) / 2, label: '50% of the 2 PM range', i: idx('14:00') });
      d.lv.pdh = q + r.range(3, 4);
      d.to('15:30', d.lv.pdh + r.range(0.3, 0.8), 'i', { floor: g.lo });
      d.tail(d.lv.pdh - 1.5, d.lv.pdh + 1.2);
    },
  },

  'counter-friday': {
    canonMir: false, daily: 'bearweek', bias: 'bull', draw: 'up', window: ['am', 'pm'], start: '08:00', weekday: 'Friday',
    news: [['10:00', 'yellow', 'USD · Consumer sentiment']],
    script(d, r) {
      const mo = d.open('mo0');
      const E = mo + r.range(4.2, 5);
      d.swingHigh('20:00', E);
      d.swingLow('21:15', E - r.range(1.5, 2));
      const E2 = d.swingHigh('23:00', E - r.range(0.02, 0.06));
      d.levels.push({ p: E2.p, label: 'relatively equal highs', i: E2.i });
      d.to('00:00', E - r.range(2.2, 2.6), 'n', { ceil: E - 0.5 });
      d.open('mo');
      const LL = d.swingLow('03:30', d.lv.mo - r.range(2.6, 3.2));
      d.levels.push({ p: LL.p, label: 'London low', i: LL.i });
      d.to('08:30', LL.p + r.range(1, 1.5), 'c', { floor: LL.p + 0.4, ceil: E - 1.5 });
      d.open('o830');
      const trig = d.swingHigh('09:15', LL.p + r.range(1.4, 1.8));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('09:35', LL.p + 0.4, 'n', { ceil: trig.p, floor: LL.p + 0.15 });
      d.sweep(LL.p - r.range(0.4, 0.6));
      const g = d.disp(trig.p, { f1: 0.14, f2: 0.32, over: [1.0, 1.4] });
      const Hp = Math.min(E - 1.2, d.ev.legHi.p + r.range(1.4, 2));
      d.to('11:50', Hp - r.range(0.5, 0.9), 'n', { floor: g.hi + 0.3, ceil: Hp });
      const H = d.swingHigh('12:10', Hp);
      if (H.p <= d.ev.legHi.p + 0.6) return false;
      d.ev.legHi = { i: H.i, p: H.p };
      d.ev.dispEnd = H.i; // the morning rally runs to the lunch high; the entry comes on the afternoon retrace
      const eqm = (H.p + d.ev.run.p) / 2;
      if (g.hi >= eqm) return false;
      d.to('13:30', H.p - r.range(0.8, 1.2), 'c', { ceil: H.p, floor: eqm + 0.2 });
      d.retrace('14:15', { ceil: H.p });
      d.to('15:40', E + r.range(0.25, 0.5), 'n', { floor: g.lo });
      d.tail(E - 1.5, E + 0.8);
      d.targets = [{ p: H.p, label: 'lunch high' }, { p: Math.max(E, E2.p), label: 'relatively equal highs' }];
    },
  },

  'change-gears': {
    canonMir: false, daily: 'bear', bias: 'bear', draw: 'down', window: ['am', 'pm'], start: '08:00', news: [['08:30', 'orange', 'USD · Jobless claims']],
    script(d, r) {
      const { b } = d;
      const mo = d.quietNight();
      d.to('04:00', mo + r.range(-0.4, 0.6), 'c', { floor: mo - 1.2, ceil: mo + 1.5 });
      const La = d.swingLow('06:00', mo - r.range(0.6, 0.9));
      d.swingHigh('06:45', La.p + r.range(1.2, 1.6));
      const Lb = d.swingLow('07:30', La.p - r.range(0.3, 0.5));
      d.to('08:30', Lb.p + r.range(0.6, 0.9), 'n', { floor: Lb.p + 0.2, ceil: La.p + 1.1 });
      d.open('o830');
      d.stairs(Lb.p - r.range(1.6, 2.2), 0.3, 0.26);
      const run = { i: b.i, p: Math.min(...b.c.slice(idx('08:30')).map((c) => c.l)) };
      run.i = idx('08:30') + b.c.slice(idx('08:30')).findIndex((c) => c.l === run.p);
      d.ev.run = run;
      const trig = Math.max(...b.c.slice(idx('08:50'), b.c.length).map((c) => c.h));
      d.ev.trig = { p: trig };
      d.ev.declineEnd = d.n;
      const g = gap15(d, Math.max(b.p + 0.6, trig - 0.6), Math.max(b.p + 0.6, trig - 0.6) + r.range(0.9, 1.3));
      d.ev.fvg = g;
      d.ev.dispEnd = d.b.i;
      d.ev.mss = { i: b.c.findIndex((c, i) => i > run.i && c.c > trig) };
      const H1 = b.p + r.range(0.8, 1.2);
      d.ev.legHi = { i: d.n, p: H1 };
      d.retrace('10:30', { ceil: H1 + 0.6 });
      const s = b.p + 0.3;
      b.seg(1, s - b.p, 'n', { floor: g.hi });
      const g2 = bullGap(b, r, b.p + 0.2, b.p + 0.2 + r.range(0.45, 0.6));
      const H = d.swingHigh('11:00', g2.hi + r.range(1.6, 2));
      d.ev.legHi = { i: H.i, p: H.p };
      const stl = d.swingLow('11:45', g2.hi + r.range(0.4, 0.6));
      d.levels.push({ p: stl.p, label: 'short-term low', i: stl.i });
      d.to('12:45', stl.p + r.range(0.6, 0.9), 'c', { floor: stl.p + 0.15, ceil: H.p - 0.2 });
      const o = b.p;
      b.candle(o, o + 0.1, g2.hi - r.range(0.25, 0.4) * (g2.hi - g2.lo), g2.hi + r.range(0.15, 0.35));
      d.ev.alt = [{ i: g2.i, lo: g2.lo, hi: g2.hi, c1: b.c[g2.i - 1].l, run: b.last.l }];
      d.lv.pdh = H.p + r.range(2, 3);
      d.to('15:00', d.lv.pdh + r.range(0.3, 0.6), 'n', { floor: g2.lo });
      d.tail(d.lv.pdh - 2, d.lv.pdh + 0.8);
      d.targets = [{ p: H.p, label: 'morning high' }, { p: d.lv.pdh, label: 'previous-day high' }];
    },
    check(d) {
      const s = idx('08:30');
      const e = d.ev.declineEnd;
      return !fvgs(d.m5.slice(s - 1, e + 1), 0.04).some((f) => f.dir === 'bear') && !fvgs(d.m1.slice(s * 5 - 2, e * 5 + 2), 0.04).some((f) => f.dir === 'bear');
    },
  },

  'fx-london': {
    canonMir: true, daily: 'bull', bias: 'bull', draw: 'up', window: ['london'], start: '01:00', market: 'EURUSD', news: [['04:00', 'yellow', 'EUR · German Ifo']],
    script(d, r) {
      const mo = d.quietNight();
      const pwl = mo - r.range(2.4, 3);
      d.levels.push({ p: pwl, label: 'previous week low', weekly: true });
      d.lv.pwl = pwl;
      d.to('02:00', mo + r.range(-0.3, 0.3), 'c', { floor: pwl + 1.2, ceil: mo + 1 });
      const trig = d.swingHigh('02:40', mo + r.range(0.1, 0.5));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('03:30', pwl + r.range(0.4, 0.7), 'n', { ceil: trig.p, floor: pwl + 0.1 });
      d.sweep(pwl - r.range(0.6, 1.0));
      const g = d.disp(trig.p, { over: [0.8, 1.2] });
      d.retrace('04:25');
      d.lv.pdh = d.ev.legHi.p + r.range(5, 7);
      const half = (d.ev.run.p + d.lv.pdh) / 2;
      d.to('07:30', half + r.range(0.3, 0.6), 'n', { floor: g.lo });
      d.to('10:00', half + r.range(0.5, 1.5), 'c', { floor: half - 1.5 });
      d.tail(half - 1, half + 2.5);
      d.targets = [{ p: half, label: '50% of the parent leg' }];
    },
  },

  'fx-news-ny': {
    canonMir: true, daily: 'bull', bias: 'bull', draw: 'up', window: ['am'], start: '07:00', market: 'USDCAD',
    news: [['08:30', 'red', 'CAD · Employment change'], ['08:30', 'red', 'USD · Non-farm payrolls']],
    script(d, r) {
      const mo = d.open('mo0');
      const E = mo + r.range(3, 3.6);
      d.swingHigh('21:00', E);
      d.swingLow('22:15', E - r.range(1.4, 1.8));
      const E2 = d.swingHigh('23:30', E - r.range(0.02, 0.06));
      d.levels.push({ p: E2.p, label: 'relatively equal highs', i: E2.i });
      d.to('00:00', E - r.range(1.2, 1.6), 'n', { ceil: E - 0.4 });
      d.open('mo');
      d.to('05:00', d.lv.mo - r.range(0.3, 0.8), 'c', { ceil: E - 0.6 });
      const stl = d.swingLow('07:00', d.lv.mo - r.range(2, 2.5));
      const trig = d.swingHigh('07:45', stl.p + r.range(1.0, 1.4));
      d.ev.trig = { i: trig.i, p: trig.p };
      d.to('08:20', stl.p + 0.35, 'n', { ceil: trig.p, floor: stl.p + 0.12 });
      d.sweep(stl.p - r.range(0.4, 0.6));
      d.to('08:30', d.b.p + 0.1, 'n', { floor: d.ev.run.p + 0.1, ceil: trig.p - 0.2 });
      d.open('o830');
      const g = d.disp(trig.p, { f1: 0.12, f2: 0.46, over: [1.0, 1.4] });
      if (E - d.ev.legHi.p < 0.8) return false;
      d.retrace('09:15', { depth: 0.25 });
      d.to('10:45', E + r.range(0.25, 0.5), 'n', { floor: g.lo });
      d.tail(E - 1.6, E + 0.6);
      d.targets = [{ p: Math.max(E, E2.p), label: 'relatively equal highs' }];
    },
  },
};

export const TEMPLATE_IDS = Object.keys(S);
export const NO_SETUP = SCENARIOS.filter((t) => t.expect && t.expect.setup === false).map((t) => t.id);

// ---------------------------------------------------------------------------------------- split & daily

/** Split each 5m bar into five 1m bars that add back up exactly (open, close, high, low). */
function split(m5, r, noGap) {
  const out = [];
  m5.forEach((k, j) => {
    const bull = k.c >= k.o;
    const iL = bull ? r.int(1, 2) : r.int(3, 4);
    const iH = bull ? r.int(3, 4) : r.int(1, 2);
    const q = [k.o, null, null, null, null, k.c];
    q[iL] = k.l;
    q[iH] = k.h;
    for (let t = 1; t < 5; t++) {
      if (q[t] != null) continue;
      let a = t - 1;
      while (q[a] == null) a--;
      let z = t + 1;
      while (q[z] == null) z++;
      const v = q[a] + ((q[z] - q[a]) * (t - a)) / (z - a) + r.gauss() * 0.08 * (k.h - k.l);
      q[t] = Math.max(k.l, Math.min(k.h, v));
    }
    const ng = noGap.has(j);
    for (let t = 0; t < 5; t++) {
      const o = q[t];
      const c = q[t + 1];
      const w = ng ? 0.7 * (k.h - k.l) : r() * r() * 0.3 * (k.h - k.l);
      out.push({ o, c, h: Math.min(k.h, Math.max(o, c) + w), l: Math.max(k.l, Math.min(o, c) - w) });
    }
  });
  return out;
}

/** The daily chart: 20 sessions telling the template's story, ending with the previous day (pdh / pdl). */
function dailyBars(r, mode, pdh, pdl) {
  const b = new Builder(r, 0);
  if (mode === 'bull' || mode === 'bear') {
    for (let k = 0; k < 3; k++) {
      b.seg(r.int(3, 4), r.range(2.6, 3.4), 'n');
      b.seg(2, -r.range(1, 1.5), 'n');
    }
    b.seg(3, r.range(2, 2.6), 'n');
    b.seg(2, -r.range(0.8, 1.2), 'n');
  } else if (mode === 'range') {
    for (let k = 0; k < 4; k++) b.seg(r.int(3, 4), (k % 2 ? -1 : 1) * r.range(1.4, 2), 'c');
    b.seg(2, r.range(-0.4, 0.4), 'c');
  } else {
    // a bearish week that has reached its draw: Monday–Thursday lower, today is Friday
    b.seg(6, r.range(3, 4), 'n');
    b.seg(5, -r.range(1, 1.5), 'n');
    b.seg(4, -r.range(4, 5), 'i');
  }
  let c = b.c.slice(-19);
  if (mode === 'bear') c = c.map((x) => ({ o: -x.o, c: -x.c, h: -x.l, l: -x.h }));
  const avg = c.reduce((s, x) => s + (x.h - x.l), 0) / c.length;
  const range = pdh - pdl;
  const k = (0.85 * range) / avg;
  const prevO = mode === 'bear' || mode === 'bearweek' ? pdl + r.range(0.72, 0.9) * range : mode === 'range' ? pdl + r.range(0.3, 0.7) * range : pdl + r.range(0.1, 0.28) * range;
  const last = c[c.length - 1].c;
  const sc = c.map((x) => ({ o: (x.o - last) * k + prevO, c: (x.c - last) * k + prevO, h: (x.h - last) * k + prevO, l: (x.l - last) * k + prevO }));
  sc.push({ o: prevO, c: 0, h: pdh, l: pdl });
  return sc;
}

// ------------------------------------------------------------------------------------------- generator

const WEEKDAYS = ['Tuesday', 'Wednesday', 'Thursday'];

function flipBar(x) {
  return { o: -x.o, c: -x.c, h: -x.l, l: -x.h };
}
function flipZone(z) {
  if (!z) return z;
  const out = { ...z, lo: -z.hi, hi: -z.lo };
  if (z.c1 != null) out.c1 = -z.c1;
  if (z.run != null) out.run = -z.run;
  return out;
}

/** Build one day. tplId forces a template; otherwise ~27% of days are no-setup days (4 of 15 templates). */
export function dayGen(seed, tplId = null) {
  const r0 = makeRng(seed);
  const picked = r0.pick(TEMPLATE_IDS); // drawn either way, so dayGen(seed, its template) replays a random day exactly
  const id = tplId && S[tplId] ? tplId : picked;
  const mirror = r0.chance(0.5);
  const T = S[id];
  const tpl = SCENARIOS.find((t) => t.id === id);
  for (let k = 0; k < 60; k++) {
    const r = makeRng(seed + 7919 * (k + 1));
    const d = new Day(r);
    if (T.script(d, r) === false) { why('script'); continue; }
    if (d.n !== BARS) { why('bars ' + d.n); continue; }
    d.m5 = d.b.c.map((x) => ({ ...x }));
    if (!d.m5.every((x) => x.h >= Math.max(x.o, x.c) - 1e-9 && x.l <= Math.min(x.o, x.c) + 1e-9)) continue;
    d.m1 = split(d.m5, r, d.noGap);
    if (T.check && !T.check(d)) { why('check'); continue; }
    if (tpl.expect.setup === true && !modelOk(d)) { why('model:' + WHY_M); continue; }
    // reference levels the scripts didn't pin
    const hiAll = Math.max(...d.m5.map((x) => x.h));
    const loAll = Math.min(...d.m5.map((x) => x.l));
    if (d.lv.pdh == null) d.lv.pdh = hiAll + r.range(0.8, 2.5);
    if (d.lv.pdl == null) d.lv.pdl = loAll - r.range(0.8, 2.5);
    if (d.lv.pdh < 0.5 || d.lv.pdl > -0.5) continue;
    const daily = dailyBars(r, T.daily, d.lv.pdh, d.lv.pdl);
    return finishDay({ seed, id, T, tpl, d, daily, mirror, r });
  }
  throw new Error(`dayGen: no day for ${id} (seed ${seed})`);
}

export const WHY = {};
let WHY_M = '';
const why = (k) => (WHY[k] = (WHY[k] || 0) + 1);

/** The canonical long model trade must work: limit at the gap's near edge fills after the MSS, stop holds, first target hits. */
function modelOk(d) {
  const { fvg, mss, run } = d.ev;
  WHY_M = 'ev';
  if (!fvg || !mss || mss.i < 0 || !run) return false;
  WHY_M = 'nogap';
  if (!fvgs(d.m5, 0.04).some((f) => f.dir === 'bull' && Math.abs(f.lo - fvg.lo) < 1e-6 && Math.abs(f.hi - fvg.hi) < 1e-6) && fvg.tf !== '15m') return false;
  if (fvg.tf === '15m' && !fvgs(resample(d.m5, 3), 0.04).some((f) => f.dir === 'bull' && Math.abs(f.lo - fvg.lo) < 1e-6)) return false;
  const leg = d.ev.legHi.p - run.p;
  WHY_M = 'half';
  if (fvg.hi > run.p + 0.5 * leg + 1e-9 && fvg.tf !== '15m') return false;
  WHY_M = 'trade';
  const stop = (d.stopBeyond ?? fvg.c1) - 0.05;
  const t1 = d.targets[0].p;
  let filled = false;
  for (let i = Math.max(mss.i, fvg.i + 2, (d.ev.dispEnd ?? d.ev.legHi.i) + 1); i < d.m5.length; i++) {
    const c = d.m5[i];
    if (!filled) {
      if (c.h >= t1) { WHY_M = 'runaway'; return false; } // ran away before the retrace: no fill
      if (c.l <= fvg.hi) filled = true;
      else continue;
    }
    if (c.l <= stop) { WHY_M = 'stopped'; return false; }
    if (c.h >= t1) return true;
  }
  return false;
}

function finishDay({ seed, id, T, tpl, d, daily, mirror, r }) {
  const m = mirror ? -1 : 1;
  const F = (p) => (p == null ? p : m * p);
  const bars = (list) => (mirror ? list.map(flipBar) : list);
  const native = mirror === T.canonMir; // shown in the template's own direction
  const dirC = 'long';
  const dir = mirror ? 'short' : dirC;
  const biasMap = { bull: mirror ? 'bear' : 'bull', bear: mirror ? 'bull' : 'bear', neutral: 'neutral' };
  const drawMap = { up: mirror ? 'down' : 'up', down: mirror ? 'up' : 'down', mid: 'mid' };
  const ev = {};
  for (const [k, v] of Object.entries(d.ev)) {
    if (k === 'fvg' || k === 'fvg2' || k === 'oldGap') ev[k] = mirror ? flipZone(v) : { ...v };
    else if (k === 'alt') ev.alt = v.map((z) => (mirror ? flipZone(z) : { ...z }));
    else if (v && typeof v === 'object') ev[k] = { ...v, p: F(v.p) };
    else ev[k] = v;
  }
  const lv = Object.fromEntries(Object.entries(d.lv).map(([k, v]) => [k, typeof v === 'number' ? F(v) : v]));
  if (mirror) [lv.pdh, lv.pdl] = [lv.pdl, lv.pdh];
  const levels = d.levels.map((x) => ({ ...x, p: F(x.p), box: x.box ? x.box.map(F).sort((a, z) => a - z) : undefined, label: mirror ? swapWords(x.label) : x.label }));
  const targets = (d.targets || []).map((t) => ({ p: F(t.p), label: mirror ? swapWords(t.label) : t.label }));
  const inst = instrument(T.market || r.pick(['ES', 'NQ']), '5m');
  const weekday = T.weekday || r.pick(WEEKDAYS);
  return {
    seed,
    id,
    tpl,
    name: tpl.name,
    native,
    mirror,
    inst,
    weekday,
    start: T.start,
    setup: tpl.expect.setup,
    dir: tpl.expect.setup === false ? null : dir,
    bias: biasMap[T.bias],
    draw: drawMap[T.draw],
    window: T.window,
    news: (T.news || []).map(([t, imp, ev2]) => ({ t, imp, ev: ev2 })),
    m5: bars(d.m5),
    m1: bars(d.m1),
    daily: bars(daily),
    lv,
    ev,
    levels,
    targets,
    stopBeyond: d.stopBeyond == null ? null : F(d.stopBeyond),
  };
}

const PAIRS = [['highs', 'lows'], ['high', 'low'], ['buy-side', 'sell-side'], ['buy stops', 'sell stops'], ['above', 'below']];
function swapWords(s) {
  return s.replace(/\b(highs|lows|high|low|buy-side|sell-side|buy stops|sell stops|above|below)\b/g, (w) => {
    for (const [a, b] of PAIRS) {
      if (w === a) return b;
      if (w === b) return a;
    }
    return w;
  });
}

// ------------------------------------------------------------------------------------------- the views

/** 1m bars visible at minute m (0…MINUTES), resampled to tf minutes; the last bar may still be forming. */
export function barsAt(day, m, tf) {
  const src = day.m1.slice(0, Math.max(1, m));
  return tf === 1 ? src : resample(src, tf);
}
export const timesFor = (n, tf, from = 0) => Array.from({ length: n }, (_, i) => clock((from + i) * tf));

// ------------------------------------------------------------------------------------------- the order

/**
 * An order and its position, simulated one 1m bar at a time.
 * o: {side, type 'limit'|'market', entry, stop, targets [p…], placedAt (minute)}; prices in units.
 */
export class Ticket {
  constructor(o, price) {
    this.side = o.side;
    this.s = o.side === 'long' ? 1 : -1;
    this.type = o.type || 'limit';
    this.entry = this.type === 'market' ? price : o.entry;
    this.stop = o.stop;
    this.stop0 = o.stop;
    this.targets = (o.targets || []).filter((t) => t != null && Number.isFinite(t)).sort((a, b) => this.s * (a - b));
    this.placedAt = o.placedAt;
    this.state = 'pending';
    this.qty = 1;
    this.exits = []; // {at, p, q, why}
    this.heat = 0; // max adverse excursion in price
    this.fillAt = null;
    this.hits = 0;
    if (this.type === 'market') this.fill(o.placedAt, price);
  }
  get risk() {
    return Math.abs(this.entry - this.stop0);
  }
  fill(m, p) {
    this.state = 'open';
    this.entry = p;
    this.fillAt = m;
  }
  exit(m, p, q, why) {
    const qq = Math.min(q, this.qty);
    if (qq <= 1e-9) return;
    this.exits.push({ at: m, p, q: qq, why });
    this.qty -= qq;
    if (this.qty <= 1e-9) {
      this.qty = 0;
      this.state = 'closed';
    }
  }
  /** Advance over one 1m bar c at minute m. */
  tick(c, m) {
    if (this.state === 'pending') {
      const hit = this.s > 0 ? c.l <= this.entry : c.h >= this.entry;
      if (!hit) return;
      const p = this.s > 0 ? Math.min(c.o, this.entry) : Math.max(c.o, this.entry);
      this.fill(m, p);
    }
    if (this.state !== 'open') return;
    const adverse = this.s > 0 ? this.entry - c.l : c.h - this.entry;
    this.heat = Math.max(this.heat, adverse);
    // stop first when both are touched in the same minute (the conservative read)
    if (this.s > 0 ? c.l <= this.stop : c.h >= this.stop) {
      this.exit(m, this.stop, this.qty, this.stop === this.stop0 ? 'stop' : 'trailed stop');
      return;
    }
    const n = this.targets.length;
    while (this.hits < n) {
      const t = this.targets[this.hits];
      if (!(this.s > 0 ? c.h >= t : c.l <= t)) break;
      this.hits++;
      this.exit(m, t, this.hits === n ? this.qty : 1 / n, `target ${this.hits}`);
      if (this.state === 'closed') return;
    }
  }
  cancel() {
    if (this.state === 'pending') this.state = 'cancelled';
  }
  closeAt(m, p, frac = 1, why = 'closed') {
    if (this.state !== 'open') return;
    this.exit(m, p, frac >= 1 ? this.qty : this.qty * frac, why);
  }
  /** The 50% / 75% rule (Ep 41) against the furthest target. */
  ruleStop(price) {
    const tgt = this.targets[this.targets.length - 1];
    if (tgt == null || this.state !== 'open') return null;
    const dir = this.s;
    const span = (tgt - this.entry) * dir;
    const prog = span > 0 ? ((price - this.entry) * dir) / span : 0;
    let ns = this.stop;
    if (prog >= 0.75) ns = this.entry;
    else if (prog >= 0.5) ns = this.stop0 + dir * 0.25 * this.risk;
    if ((ns - this.stop) * dir > 0) this.stop = ns;
    return { prog, stop: this.stop };
  }
  /** Profit in R of the original risk (open quantity marked at `price`). */
  R(price = null) {
    if (this.state === 'pending' || this.state === 'cancelled' || !this.risk) return 0;
    let r = this.exits.reduce((t, x) => t + (x.q * this.s * (x.p - this.entry)) / this.risk, 0);
    if (this.qty > 0 && price != null) r += (this.qty * this.s * (price - this.entry)) / this.risk;
    return r;
  }
}

// ----------------------------------------------------------------------------------------------- grade

/** FVG zones a correct order may use: the planted one(s), plus any gap in the trade's direction that formed in the right half of the leg. */
export function entryZones(day, upto = MINUTES) {
  const s = day.dir === 'short' ? -1 : 1;
  const zones = [];
  const add = (z, label) => z && zones.push({ lo: z.lo, hi: z.hi, stopMin: z.c1, label, tf: z.tf || '5m' });
  add(day.ev.fvg, 'the planted FVG');
  (day.ev.alt || []).forEach((z) => add(z, 'the afternoon FVG'));
  if (day.stopBeyond != null && zones[0]) zones[0].stopMin = day.stopBeyond;
  const run = day.ev.run;
  const legHi = day.ev.legHi;
  if (run && legHi) {
    const mid = (run.p + legHi.p) / 2;
    const want = s > 0 ? 'bull' : 'bear';
    for (const [list, k, tf] of [[day.m5, 5, '5m'], [day.m1, 1, '1m']]) {
      const end = Math.min(list.length - 1, Math.floor(upto / k));
      const from = Math.max(1, Math.floor((run.i * 5) / k));
      for (const f of fvgs(list.slice(0, end + 1), 0.04)) {
        if (f.i < from || f.dir !== want) continue;
        const inHalf = s > 0 ? f.hi <= mid + 1e-9 : f.lo >= mid - 1e-9;
        if (!inHalf && !day.lv.heavy) continue;
        const c1 = s > 0 ? list[f.i - 1].l : list[f.i - 1].h;
        zones.push({ lo: f.lo, hi: f.hi, stopMin: c1, label: `a ${tf} FVG in the leg`, tf });
      }
    }
  }
  return zones;
}

/**
 * Score the session. plan: {bias, draw, window}; t: Ticket or null; decision 'none' | 'trade'.
 * Returns {score, R, rows:[{k, ok, pts, max, text}], verdict}.
 */
export function grade(day, plan, t) {
  const rows = [];
  const row = (k, ok, max, text) => rows.push({ k, ok, pts: ok ? max : 0, max, text });
  const biasName = { bull: 'bullish', bear: 'bearish', neutral: 'neutral (a range day)' };
  const drawName = { up: 'buy-side above', down: 'sell-side below', mid: 'the middle of the range' };
  const winName = { london: 'London (02:00–05:00)', am: 'NY AM (08:30–11:00)', pm: 'NY PM (13:30–16:00)', none: 'standing aside' };
  row('Bias', plan.bias === day.bias, 10, `The read was <b>${biasName[day.bias]}</b>.${day.id === 'change-gears' ? ' The day then changed character; that is the lesson.' : ''}${day.id === 'counter-friday' ? ' Friday after a bearish week that met its draw: look for the retracement.' : ''}`);
  row('Draw', plan.draw === day.draw, 10, `The draw on liquidity: <b>${drawName[day.draw]}</b>.`);
  row('Window', day.window.includes(plan.window), 10, `The plan's window: <b>${day.window.map((w) => winName[w]).join(' or ')}</b>.`);
  const traded = !!t && t.state !== 'cancelled' && t.fillAt != null;
  const placed = !!t && t.state !== 'cancelled';
  const s = day.dir === 'short' ? -1 : 1;
  let entryOk = false;
  let stopOk = false;
  let zone = null;
  if (placed && day.dir) {
    const zs = entryZones(day, t.placedAt);
    for (const z of zs) {
      const tol = 0.15 * (z.hi - z.lo) + 0.1;
      if (t.entry >= z.lo - tol && t.entry <= z.hi + tol) {
        zone = z;
        break;
      }
    }
    entryOk = !!zone && t.side === day.dir;
    if (zone) {
      const leg = day.ev.legHi && day.ev.run ? Math.abs(day.ev.legHi.p - day.ev.run.p) : 4;
      const beyond = s * (zone.stopMin - t.stop0) >= -0.05;
      const sane = day.ev.run ? s * (t.stop0 - (day.ev.run.p - s * 0.6 * leg)) >= 0 : true;
      stopOk = t.side === day.dir && beyond && sane;
    }
  }
  if (day.setup === true) {
    row('Decision', placed && t.side === day.dir, 30, placed ? (t.side === day.dir ? `A ${day.dir} setup formed and you took it.` : `The setup was a <b>${day.dir}</b>; you went the other way.`) : `There was a valid <b>${day.dir}</b> setup. Missing one is fine; learn its signature.`);
    row('Entry', entryOk, 20, entryOk ? `Entry in ${zone.label}, in the right half of the leg.` : `The entry belongs at the near edge of the FVG in the ${s > 0 ? 'discount' : 'premium'} half of the displacement leg.`);
    row('Stop', stopOk, 20, stopOk ? 'Stop beyond the FVG\'s first candle (or the swing): per the rules.' : day.stopBeyond != null ? `With two gaps, the stop goes ${s > 0 ? 'below' : 'above'} the second (smaller) gap.` : `Minimum stop: ${s > 0 ? 'below' : 'above'} candle 1 of the FVG; conservative: beyond the liquidity run.`);
  } else if (day.setup === 'partial') {
    const okDir = !placed || t.side === day.dir;
    row('Decision', okDir, 30, !placed ? 'No Judas swing to fade: standing aside is a fine answer here.' : okDir ? 'Trading small FVGs with the move is acceptable on a day like this.' : 'Fading a day that is too heavy to retrace is the wrong side.');
    row('Entry', !placed || entryOk, 20, !placed ? 'No entry needed.' : entryOk ? `Entry in ${zone.label}.` : 'An in-sync entry uses one of the small FVGs.');
    row('Stop', !placed || stopOk, 20, !placed ? 'No stop needed.' : stopOk ? 'Stop beyond the gap: per the rules.' : 'The stop belongs beyond the FVG\'s first candle.');
  } else {
    row('Decision', !placed, 70, !placed ? 'No setup today, and you stood aside: that scores like a win.' : 'There was no valid setup today, so any trade breaks the plan, whatever it made.');
  }
  const score = rows.reduce((a, x) => a + x.pts, 0);
  const R = traded ? Math.round(t.R() * 100) / 100 : 0;
  return { score, R, rows, traded, placed };
}

/** Times for the journal (minutes). */
export function tradeTimes(day, t) {
  const out = { mss: null, mssToFill: null, fillToTarget: null, heatR: null };
  if (day.ev.mss && day.ev.mss.i >= 0) out.mss = clock(day.ev.mss.i * 5 + 5);
  if (t && t.fillAt != null) {
    if (day.ev.mss && day.ev.mss.i >= 0) out.mssToFill = Math.max(0, t.fillAt - (day.ev.mss.i * 5 + 5));
    const firstT = t.exits.find((x) => x.why.startsWith('target'));
    if (firstT) out.fillToTarget = firstT.at - t.fillAt;
    out.heatR = t.risk ? Math.round((t.heat / t.risk) * 100) / 100 : null;
  }
  return out;
}

export const _test = { S, split, idx, modelOk, swapWords };
