// Market replay on real prices. Candles come from Binance's public market-data API (no key, CORS-open), loaded
// straight into the browser. A 1-minute feed reveals one bar at a time and builds every higher timeframe from the
// bars already revealed, so no candle ever shows data from after the replay clock. A one-position broker fills
// orders on those 1-minute bars and scores every trade in R.

import { offsetMin, zonedInstant, NY } from './time.js';

export const SYMBOLS = [
  { id: 'BTCUSDT', name: 'Bitcoin', short: 'BTC', dp: 2, from: '2020-01-01' },
  { id: 'ETHUSDT', name: 'Ether', short: 'ETH', dp: 2, from: '2020-01-01' },
  { id: 'SOLUSDT', name: 'Solana', short: 'SOL', dp: 3, from: '2020-09-01' },
  { id: 'BNBUSDT', name: 'BNB', short: 'BNB', dp: 2, from: '2020-01-01' },
  { id: 'XRPUSDT', name: 'XRP', short: 'XRP', dp: 4, from: '2020-01-01' },
];
export const symbolById = (id) => SYMBOLS.find((s) => s.id === id);

export const TFS = [
  ['1m', 1],
  ['5m', 5],
  ['15m', 15],
  ['1h', 60],
  ['4h', 240],
  ['1d', 1440],
];
export const tfMin = (tf) => (TFS.find((x) => x[0] === tf) || TFS[1])[1];
const MIN = 60000;
const DAY = 86400000;

// ----------------------------------------------------------------------------------------------- data

const HOSTS = ['https://data-api.binance.vision', 'https://api.binance.com'];
const CACHE = 'dojo-market-v1';
export const net = { hosts: HOSTS, requests: 0 };

const parse = (rows) => rows.map((r) => ({ t: r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5], ct: r[6] }));

/** Klines for one symbol and interval. Only finished candles come back. Old, complete pages are cached on the device. */
export async function klines(symbol, interval, { startTime, endTime, limit = 1000 } = {}) {
  const q = new URLSearchParams({ symbol, interval, limit: String(limit) });
  if (startTime != null) q.set('startTime', String(Math.floor(startTime)));
  if (endTime != null) q.set('endTime', String(Math.floor(endTime)));
  const path = `/api/v3/klines?${q}`;
  const cache = typeof caches !== 'undefined' ? await caches.open(CACHE).catch(() => null) : null;
  const key = `https://market.cache/${path}`;
  if (cache) {
    const hit = await cache.match(key).catch(() => null);
    if (hit) return parse(await hit.json());
  }
  let lastErr;
  for (const host of net.hosts) {
    try {
      net.requests++;
      const res = await fetch(host + path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      const now = Date.now();
      const done = rows.filter((r) => r[6] < now);
      // a page is final once its window is fully in the past and it came back complete
      if (cache && done.length === rows.length && (rows.length === limit || (endTime != null && endTime < now - DAY))) {
        cache.put(key, new Response(JSON.stringify(done), { headers: { 'content-type': 'application/json' } })).catch(() => {});
      }
      return parse(done);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('No market data');
}

// ------------------------------------------------------------------------------------------- NY time

const offCache = new Map();
/** New York's offset from UTC in minutes at instant t (cached per UTC hour; DST switches on the hour). */
export function nyOff(t) {
  const k = Math.floor(t / 3600000);
  let o = offCache.get(k);
  if (o == null) {
    o = offsetMin(new Date(k * 3600000), NY);
    offCache.set(k, o);
  }
  return o;
}
/** Minute of the New York day (0–1439). */
export const nyMinute = (t) => Math.floor((((t + nyOff(t) * MIN) % DAY) + DAY) % DAY / MIN);
/** A day number for the New York calendar date (changes at NY midnight). */
export const nyDay = (t) => Math.floor((t + nyOff(t) * MIN) / DAY);
/** 'YYYY-MM-DD' of the New York date. */
export const nyYmd = (t) => new Date(nyDay(t) * DAY).toISOString().slice(0, 10);
/** 'HH:MM' New York. */
export const nyHm = (t) => {
  const m = nyMinute(t);
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
export const nyAt = (ymd, hm) => zonedInstant(ymd, hm, NY).getTime();

/** The ICT windows used to shade the chart, in New York minutes. */
export const SESSIONS = [
  { id: 'asia', name: 'Asia', a: 20 * 60, b: 24 * 60 },
  { id: 'london', name: 'London', a: 2 * 60, b: 5 * 60 },
  { id: 'nyam', name: 'NY AM', a: 8 * 60 + 30, b: 11 * 60 },
  { id: 'nypm', name: 'NY PM', a: 13 * 60 + 30, b: 16 * 60 },
];
export function sessionAt(t) {
  const m = nyMinute(t);
  return SESSIONS.find((s) => m >= s.a && m < s.b) || null;
}

/** A random weekday, as 'YYYY-MM-DD', between the symbol's first date and two days ago. */
export function randomDate(sym, rnd = Math.random) {
  const lo = Date.parse(sym.from);
  const hi = Date.now() - 2 * DAY;
  for (let k = 0; k < 50; k++) {
    const d = new Date(lo + Math.floor(rnd() * ((hi - lo) / DAY)) * DAY);
    const dow = d.getUTCDay();
    if (dow >= 1 && dow <= 5) return d.toISOString().slice(0, 10);
  }
  return new Date(hi).toISOString().slice(0, 10);
}

// ---------------------------------------------------------------------------------------------- feed

const bucket = (t, ms) => Math.floor(t / ms) * ms;

export class Feed {
  /** symbol: 'BTCUSDT'; start: the replay clock in ms (bars that close at or before it are visible). */
  constructor(symbol, start) {
    this.symbol = symbol;
    this.start = Math.floor(start / MIN) * MIN;
    this.m1 = [];
    this.cursor = -1;
    this.series = {};
    this.used = {};
    this.done = false;
    this._more = null;
  }

  async load() {
    const dayStart = bucket(this.start, DAY);
    this.dayStart = dayStart;
    const hist = await Promise.all(TFS.map(([tf]) => klines(this.symbol, tf, { endTime: dayStart - 1, limit: tf === '1m' ? 600 : 400 })));
    TFS.forEach(([tf], k) => {
      this.series[tf] = hist[k].filter((b) => b.t < dayStart).map(({ t, o, h, l, c, v }) => ({ t, o, h, l, c, v }));
      this.used[tf] = 0;
    });
    // the day so far (needed for the forming daily and 4h candles), then a buffer of what comes next
    let from = dayStart;
    while (from <= this.start + 600 * MIN) {
      const page = await klines(this.symbol, '1m', { startTime: from, limit: 1000 });
      if (!page.length) {
        this.done = true;
        break;
      }
      this.m1.push(...page.map(({ t, o, h, l, c, v }) => ({ t, o, h, l, c, v })));
      from = page[page.length - 1].t + MIN;
      if (page.length < 1000) {
        this.done = true;
        break;
      }
    }
    this.cursor = this.m1.findLastIndex((b) => b.t + MIN <= this.start);
    if (this.cursor < 0 && !this.m1.length && !this.series['1m'].length) throw new Error('No data for that date');
    this.sync();
    return this;
  }

  /** The replay clock: the close time of the last revealed 1-minute bar. */
  get time() {
    return this.cursor >= 0 ? this.m1[this.cursor].t + MIN : this.start;
  }
  get bar() {
    return this.cursor >= 0 ? this.m1[this.cursor] : this.series['1m'][this.series['1m'].length - 1];
  }
  get price() {
    return this.bar ? this.bar.c : NaN;
  }
  get ended() {
    return this.done && this.cursor >= this.m1.length - 1;
  }

  /** Fold newly revealed 1-minute bars into every timeframe. */
  sync() {
    for (const [tf, mins] of TFS) {
      const s = this.series[tf];
      const ms = mins * MIN;
      for (let k = this.used[tf]; k <= this.cursor; k++) {
        const b = this.m1[k];
        const t = bucket(b.t, ms);
        const last = s[s.length - 1];
        if (last && last.t === t) {
          if (b.h > last.h) last.h = b.h;
          if (b.l < last.l) last.l = b.l;
          last.c = b.c;
          last.v += b.v;
        } else if (!last || t > last.t) s.push({ t, o: b.o, h: b.h, l: b.l, c: b.c, v: b.v });
      }
      this.used[tf] = this.cursor + 1;
    }
  }

  bars(tf) {
    return this.series[tf];
  }

  more() {
    if (this.done) return Promise.resolve(false);
    if (this._more) return this._more;
    const from = this.m1.length ? this.m1[this.m1.length - 1].t + MIN : this.start;
    this._more = klines(this.symbol, '1m', { startTime: from, limit: 1000 })
      .then((page) => {
        if (page.length) this.m1.push(...page.map(({ t, o, h, l, c, v }) => ({ t, o, h, l, c, v })));
        if (page.length < 1000) this.done = true;
        return page.length > 0;
      })
      .finally(() => {
        this._more = null;
      });
    return this._more;
  }

  /** Reveal up to n 1-minute bars; onBar(b) runs for each (the broker). Returns how many were revealed. */
  async step(n = 1, onBar) {
    let k = 0;
    while (k < n) {
      if (this.cursor >= this.m1.length - 1) {
        if (!(await this.more())) break;
      }
      this.cursor++;
      k++;
      onBar?.(this.m1[this.cursor]);
    }
    if (this.m1.length - this.cursor < 400 && !this.done) this.more().catch(() => {});
    this.sync();
    return k;
  }

  /** Reveal bars until the replay clock reaches `until` (ms). */
  async stepTo(until, onBar, cap = 3 * 1440) {
    let n = 0;
    while (this.time < until && n < cap) {
      const got = await this.step(Math.min(240, Math.ceil((until - this.time) / MIN)), onBar);
      if (!got) break;
      n += got;
    }
    return n;
  }

  /** Reveal one full candle of the given timeframe. */
  stepBar(tf, onBar) {
    const ms = tfMin(tf) * MIN;
    return this.stepTo(bucket(this.time, ms) + ms, onBar);
  }

  /** Bars after the clock, without revealing them (used to judge a bias call). */
  async peek(until) {
    while (!this.done && (!this.m1.length || this.m1[this.m1.length - 1].t + MIN < until)) if (!(await this.more())) break;
    return this.m1.filter((b) => b.t >= this.time && b.t + MIN <= until);
  }
}

// ---------------------------------------------------------------------------------------------- levels

/** Midnight open, previous NY day high/low and the Asia range at the replay clock (from the 15m series). */
export function keyLevels(feed) {
  const s = feed.bars('15m');
  if (!s.length) return [];
  const now = feed.time;
  const today = nyDay(now - 1);
  const days = new Map();
  let mo = null;
  let asia = null;
  for (let k = Math.max(0, s.length - 4 * 24 * 6); k < s.length; k++) {
    const b = s[k];
    const d = nyDay(b.t);
    const e = days.get(d) || { h: -Infinity, l: Infinity };
    e.h = Math.max(e.h, b.h);
    e.l = Math.min(e.l, b.l);
    days.set(d, e);
    const m = nyMinute(b.t);
    if (d === today && m === 0) mo = b.o;
    // Asia: 20:00–24:00 of the previous NY day, for today's session
    if (d === today - 1 && m >= 20 * 60) asia = asia ? { h: Math.max(asia.h, b.h), l: Math.min(asia.l, b.l) } : { h: b.h, l: b.l };
  }
  const out = [];
  const prev = days.get(today - 1);
  if (prev) out.push({ kind: 'level', p: prev.h, label: 'PDH', color: 'muted' }, { kind: 'level', p: prev.l, label: 'PDL', color: 'muted' });
  if (mo != null) out.push({ kind: 'level', p: mo, label: 'Midnight open', color: 'gold' });
  if (asia && nyMinute(now - 1) < 20 * 60) out.push({ kind: 'level', p: asia.h, label: 'Asia high', color: 'violet' }, { kind: 'level', p: asia.l, label: 'Asia low', color: 'violet' });
  return out;
}

// --------------------------------------------------------------------------------------------- broker

const round2 = (x) => Math.round(x * 100) / 100;

/** One position or one pending order at a time; every trade is scored in R against its original stop. */
export class Broker {
  constructor(state) {
    this.order = state?.order || null;
    this.pos = state?.pos || null;
    this.trades = state?.trades || [];
  }
  toJSON() {
    return { order: this.order, pos: this.pos, trades: this.trades };
  }

  /** Why the bracket is invalid, or '' when fine. */
  static check({ side, entry, sl, tp }) {
    if (!Number.isFinite(entry) || !Number.isFinite(sl)) return 'Set an entry and a stop.';
    const d = side === 'long' ? 1 : -1;
    if ((entry - sl) * d <= 0) return side === 'long' ? 'A long needs its stop below the entry.' : 'A short needs its stop above the entry.';
    if (tp != null && Number.isFinite(tp) && (tp - entry) * d <= 0) return side === 'long' ? 'A long needs its target above the entry.' : 'A short needs its target below the entry.';
    return '';
  }

  /** Market: fills at the last price now. Limit: rests until a bar trades through its price. */
  place({ side, type = 'market', price, sl, tp }, now, last) {
    if (this.pos || this.order) return 'Close or cancel the open order first.';
    const entry = type === 'market' ? last : price;
    const err = Broker.check({ side, entry, sl, tp });
    if (err) return err;
    const marketable = type === 'limit' && (side === 'long' ? price >= last : price <= last);
    if (type === 'market' || marketable) this.open(side, last, sl, tp, now);
    else this.order = { side, type: 'limit', price, sl, tp: Number.isFinite(tp) ? tp : null, placedT: now };
    return '';
  }

  open(side, entry, sl, tp, t) {
    this.pos = { side, entry, sl, sl0: sl, tp: Number.isFinite(tp) ? tp : null, t, mae: 0, mfe: 0 };
  }

  cancel() {
    this.order = null;
  }

  /** Move the stop or target of the open position (or pending order). */
  modify({ sl, tp }, last) {
    const o = this.pos || this.order;
    if (!o) return 'Nothing to modify.';
    const d = o.side === 'long' ? 1 : -1;
    const ref = this.pos ? last : o.price;
    if (sl != null) {
      if ((ref - sl) * d <= 0) return this.pos ? 'That stop is already through the price.' : 'The stop must sit beyond the entry.';
      o.sl = sl;
      if (!this.pos) o.sl0 = sl;
    }
    if (tp !== undefined) {
      if (tp != null && (tp - ref) * d <= 0) return 'The target must be beyond the price.';
      o.tp = tp;
    }
    return '';
  }

  /** Run one revealed 1-minute bar through the book. Returns the trade it closed, if any. */
  onBar(b) {
    if (this.order) {
      const o = this.order;
      const hit = o.side === 'long' ? b.l <= o.price : b.h >= o.price;
      if (hit) {
        const fill = o.side === 'long' ? Math.min(b.o, o.price) : Math.max(b.o, o.price);
        this.order = null;
        this.open(o.side, fill, o.sl, o.tp, b.t);
        // the fill bar can also stop the trade out; a target needs a later bar (we can't know the order inside it)
        return this.exitCheck(b, false);
      }
      return null;
    }
    return this.pos ? this.exitCheck(b, true) : null;
  }

  exitCheck(b, allowTarget) {
    const p = this.pos;
    if (!p) return null;
    const d = p.side === 'long' ? 1 : -1;
    const risk = Math.abs(p.entry - p.sl0);
    const adverse = d > 0 ? b.l : b.h;
    const fav = d > 0 ? b.h : b.l;
    p.mae = Math.max(p.mae, ((p.entry - adverse) * d) / risk);
    p.mfe = Math.max(p.mfe, ((fav - p.entry) * d) / risk);
    const hitSl = d > 0 ? b.l <= p.sl : b.h >= p.sl;
    const hitTp = allowTarget && p.tp != null && (d > 0 ? b.h >= p.tp : b.l <= p.tp);
    // both inside one minute: assume the stop came first
    if (hitSl) return this.close(d > 0 ? Math.min(b.o, p.sl) : Math.max(b.o, p.sl), b.t + MIN, p.sl === p.entry ? 'breakeven' : 'stop');
    if (hitTp) return this.close(d > 0 ? Math.max(b.o, p.tp) : Math.min(b.o, p.tp), b.t + MIN, 'target');
    return null;
  }

  /** Open R of the position at a price. */
  openR(price) {
    const p = this.pos;
    if (!p) return 0;
    return round2(((price - p.entry) * (p.side === 'long' ? 1 : -1)) / Math.abs(p.entry - p.sl0));
  }

  close(price, t, why = 'manual') {
    const p = this.pos;
    if (!p) return null;
    const tr = { side: p.side, entry: p.entry, sl: p.sl0, tp: p.tp, exit: price, openT: p.t, closeT: t, why, r: this.openR(price), mae: round2(p.mae), mfe: round2(p.mfe) };
    this.trades.push(tr);
    this.pos = null;
    return tr;
  }

  stats() {
    const rs = this.trades.map((t) => t.r);
    const eq = [0];
    for (const r of rs) eq.push(round2(eq[eq.length - 1] + r));
    const wins = rs.filter((r) => r > 0).length;
    return {
      n: rs.length,
      wins,
      losses: rs.filter((r) => r < 0).length,
      totalR: round2(rs.reduce((a, b) => a + b, 0)),
      winRate: rs.length ? wins / rs.length : null,
      avgR: rs.length ? round2(rs.reduce((a, b) => a + b, 0) / rs.length) : null,
      best: rs.length ? Math.max(...rs) : null,
      worst: rs.length ? Math.min(...rs) : null,
      equity: eq,
    };
  }
}

/** Where a default stop goes: just beyond the extreme of the last n bars. */
export function defaultStop(bars, side, n = 12) {
  const recent = bars.slice(-n);
  if (!recent.length) return NaN;
  const lo = Math.min(...recent.map((b) => b.l));
  const hi = Math.max(...recent.map((b) => b.h));
  const pad = (hi - lo) * 0.05;
  return side === 'long' ? lo - pad : hi + pad;
}

/** How the NY day really went from 00:00 to 16:00: 'bullish' | 'bearish' | 'neutral'. */
export function dayVerdict(bars) {
  if (!bars.length) return null;
  const o = bars[0].o;
  const c = bars[bars.length - 1].c;
  const hi = Math.max(...bars.map((b) => b.h));
  const lo = Math.min(...bars.map((b) => b.l));
  if (hi === lo || Math.abs(c - o) < 0.25 * (hi - lo)) return 'neutral';
  return c > o ? 'bullish' : 'bearish';
}

/** Guided replays: a time window plus the playlist checklist to follow while it plays. */
export const MISSIONS = [
  {
    id: 'nyam', title: 'NY AM session', icon: 'target', from: '07:00', to: '11:00',
    desc: 'Mark the levels before the open, then trade only 08:30–11:00, after a run on liquidity.',
    checklist: ['Mark midnight open, PDH and PDL', 'Decide where the draw on liquidity is', 'Wait for 08:30', 'See a run on stops', 'Displacement through a short-term swing (MSS)', 'Enter on the FVG retrace, stop beyond the swing'],
  },
  {
    id: 'london', title: 'London open', icon: 'clock', from: '00:00', to: '05:00',
    desc: 'Asia builds a range; London usually raids one side of it first. Trade the shift after the raid.',
    checklist: ['Mark the Asia high and low', 'Note the midnight open', 'Watch London (02:00) take one side', 'Wait for displacement and an FVG back the other way', 'Target the opposite side of the range'],
  },
  {
    id: 'bias', title: 'Daily bias call', icon: 'trend', from: '00:00', to: '16:00', askBias: true,
    desc: 'Read the higher timeframes, commit to a bias before the day prints, then play it out to 16:00.',
    checklist: ['Read the daily and 4h charts', 'Find the nearest draw: PDH, PDL, an old high or low', 'Call the bias before pressing play', 'Play the day and judge the call at 16:00'],
  },
  {
    id: 'one', title: 'One good trade', icon: 'shield', from: '07:00', to: '16:00', maxTrades: 1,
    desc: 'A whole NY day with one bullet. Wait for the full model or take nothing. Patience is the skill.',
    checklist: ['Bias and draw before 08:30', 'Run on liquidity', 'Displacement and MSS', 'FVG entry in the right half of the leg', 'Taking no trade is a valid result'],
  },
];
export const missionById = (id) => MISSIONS.find((m) => m.id === id);
