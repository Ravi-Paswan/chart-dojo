// Drill generators, sections C (time) and D (bias & narrative) of DRILLS.md. Every chart drill where time
// matters carries NY times for the x-axis. Pure: (seed, args) → question.

import { makeRng, Builder, mirrorCandles, pickInstrument, instrument } from './market.js';
import { start, fin, choiceQ, orderQ, multiQ, numberQ, bullGap, tick, fmtPx } from './drillkit.js';
import { fromMin, nyTo, nyIsDst, offsetMin, zoneLabel, NY, IST } from './time.js';

const M = (mir) => (p) => (mir ? -p : p);
const times15 = (n, t0) => Array.from({ length: n }, (_, i) => fromMin(t0 + i * 15));

/** A sister market drawn as a compare line on the main chart's lows (or highs once mirrored), with a divergence. */
function divergenceScene(r, diverge) {
  const b = new Builder(r, 3);
  b.seg(3, 1);
  b.seg(4, -3);
  const L1 = b.pivot('L');
  b.seg(4, r.range(2, 2.6), 'n', { floor: L1.p + 0.3 });
  b.pivot('H');
  b.seg(4, L1.p - r.range(0.5, 1) - b.p, 'n');
  const L2 = b.pivot('L');
  b.seg(4, r.range(2.4, 3), 'i');
  const raw = b.finish();
  const D = diverge ? L1.p - raw[L2.i].l + r.range(0.55, 0.9) : r.range(-0.15, 0.05);
  const a = L1.i + 2;
  const z = L2.i - 2;
  const ps = raw.map((c, i) => {
    const off = i <= a ? 0 : i >= z ? D : (D * (i - a)) / Math.max(1, z - a);
    return c.l + off + r.gauss() * 0.05;
  });
  // keep the sister's two lows unambiguous
  ps[L1.i] = raw[L1.i].l - 0.05;
  if (diverge) for (let i = L1.i + 1; i < ps.length; i++) ps[i] = Math.max(ps[i], ps[L1.i] + 0.3);
  else ps[L2.i] = Math.min(ps[L2.i], ps[L1.i] - 0.35);
  return { b, raw, L1, L2, ps };
}

export const TIMEDRILLS = {
  // ------------------------------------------------------------------------------------------- C. time

  /** NY time → your local time, on a date either side of US daylight saving. */
  tzConvert(seed, { zone } = {}) {
    const r = makeRng(seed);
    const tz = zone && zone !== NY && zone !== 'UTC' ? zone : IST;
    const year = r.pick([2026, 2027]);
    const md = r.pick(['01-15', '02-10', '03-05', '03-12', '03-20', '04-14', '06-15', '07-15', '09-10', '10-28', '11-03', '11-10', '12-08']);
    const ymd = `${year}-${md}`;
    const time = r.pick(['02:00', '07:00', '08:30', '09:30', '12:00', '13:30', '15:00', '00:00', '18:00']);
    const conv = nyTo(ymd, time, tz);
    const [h, m] = conv.hm.split(':').map(Number);
    const base = h * 60 + m;
    const lab = (min, shift) => {
      let s = shift;
      let x = min;
      while (x < 0) (x += 1440), s--;
      while (x >= 1440) (x -= 1440), s++;
      return `${fromMin(x)}${s > 0 ? ' (next day)' : s < 0 ? ' (previous day)' : ''}`;
    };
    const ans = lab(base, conv.dayShift);
    const half = offsetMin(conv.at, tz) % 60 !== 0;
    const cands = [lab(base - 60, conv.dayShift), lab(base + 60, conv.dayShift), half ? lab(base - 30, conv.dayShift) : lab(base + 120, conv.dayShift), time, lab(base + 90, conv.dayShift)];
    const labels = [ans];
    for (const c of cands) if (labels.length < 4 && !labels.includes(c)) labels.push(c);
    const opts = labels.map((label, k) => ({ id: String(k), label }));
    const [y, mo, d] = ymd.split('-').map(Number);
    const dateLabel = new Date(Date.UTC(y, mo - 1, d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    const city = tz.split('/').pop().replace(/_/g, ' ');
    const zl = zoneLabel(tz, conv.at);
    const dst = nyIsDst(ymd);
    return {
      ...choiceQ(r, opts, '0'),
      concept: 'time',
      prompt: `It is <b>${time} in New York</b> on <b>${dateLabel}</b>. What time is that in <b>${city}</b> (${zl})?`,
      reveal: [],
      why: `On ${dateLabel} New York is on <b>${dst ? 'daylight time (EDT, UTC−4)' : 'standard time (EST, UTC−5)'}</b>, so ${time} New York is <b>${ans}</b> in ${city}. Always convert with the date: US daylight saving moves the answer by an hour twice a year.`,
    };
  },

  /** Put the index trading day in order. */
  sessionClock(seed) {
    const r = makeRng(seed);
    const all = [
      { id: 'lon', t: '02:00', label: 'London open killzone begins' },
      { id: 'o830', t: '08:30', label: 'The 8:30 open: US news, the AM session starts' },
      { id: 'eq', t: '09:30', label: 'Equities open' },
      { id: 'lunch', t: '12:00', label: 'NY lunch begins: no new trades' },
      { id: 'pm', t: '13:30', label: 'PM session starts' },
      { id: 'last', t: '15:00', label: 'The last hour (market-on-close)' },
    ];
    const n = r.int(5, 6);
    const keep = new Set(r.shuffle(all).slice(0, n).map((x) => x.id));
    const items = all.filter((x) => keep.has(x.id));
    return {
      ...orderQ(r, items),
      orderHint: 'earliest at the top',
      concept: 'session',
      prompt: 'Put the New York trading day <b>in order</b>.',
      reveal: [],
      why: `In New York time: ${items.map((x) => `<b>${x.t}</b> ${x.label.toLowerCase()}`).join(' · ')}.`,
      src: '5@10',
    };
  },

  /** Midnight vs 8:30 opening price: which one matters, and what the market is telling you. */
  openingPriceMC(seed) {
    const { r } = start(seed);
    const inst = pickInstrument(r, { names: ['ES', 'NQ'], tfs: ['15m'] });
    const v = r.pick(['bullWhich', 'bearWhich', 'heavy', 'deep']);
    const b = new Builder(r, 0);
    const O = 0;
    if (v === 'bullWhich' || v === 'bearWhich') {
      b.seg(8, -r.range(1.2, 2));
      b.seg(10, r.range(3, 4));
      b.seg(16, r.range(-0.6, 0.8), 'n', { floor: O + 0.5 });
      b.seg(6, r.range(-0.8, 0.8), 'n', { floor: O + 0.5 });
    } else if (v === 'heavy') {
      b.seg(8, -r.range(1, 1.8), 'n', { ceil: O - 0.15 });
      b.seg(26, -r.range(1.5, 2.5), 'n', { ceil: O - 0.15 });
      const o830 = b.p;
      b.seg(6, -r.range(1, 2), 'n', { ceil: Math.min(O, o830) - 0.12 });
    } else {
      b.seg(10, r.range(-0.4, 0.8));
      b.seg(24, r.range(-0.5, 0.5));
      const o830 = b.p;
      b.seg(6, Math.min(O, o830) - r.range(0.9, 1.4) - b.p);
    }
    const mir = v === 'bearWhich';
    const raw = b.finish();
    const candles = mir ? mirrorCandles(raw) : raw;
    const m0 = candles[0].o;
    const o830 = candles[34].o;
    const which = [
      { id: 'a', label: 'The 8:30 open' },
      { id: 'b', label: 'The midnight open' },
      { id: 'c', label: "Neither: opening prices don't matter" },
    ];
    const V = {
      bullWhich: { opts: which, a: 'a', q: 'Bias is <b>bullish</b>. Price has been above the midnight open since London. <b>Which opening price frames the New York session now?</b>', why: 'If price is already <b>above the midnight open</b> by 8:30, midnight isn\'t a factor: use the <b>8:30 open</b>. The dip below it is the session\'s Judas swing.', src: '19@97' },
      bearWhich: { opts: which, a: 'a', q: 'Bias is <b>bearish</b>. Price has been below the midnight open since London. <b>Which opening price frames the New York session now?</b>', why: 'Price is already <b>below the midnight open</b> by 8:30, so midnight isn\'t a factor: use the <b>8:30 open</b>. The rally above it is the session\'s Judas swing.', src: '19@97' },
      heavy: {
        opts: [
          { id: 'a', label: "Extremely heavy: don't wait for a Judas rally" },
          { id: 'b', label: 'The bias is wrong: go long' },
          { id: 'c', label: 'The day will be flat' },
          { id: 'd', label: 'Wait for a rally above midnight before selling' },
        ],
        a: 'a',
        q: 'Bias is <b>bearish</b>. Price has not rallied above <b>either</b> opening price all day. What is the market telling you?',
        why: 'When price <b>cannot even rally to the midnight or 8:30 open</b>, the market is extremely heavy. There will be no nice Judas to sell: enter on small FVGs in sync with the move, or miss it.',
        src: '21@17',
      },
      deep: {
        opts: [
          { id: 'a', label: 'A deep discount for the day: attractive for longs' },
          { id: 'b', label: 'Premium: look for shorts' },
          { id: 'c', label: "Too late: the day's move is over" },
        ],
        a: 'a',
        q: 'Bias is <b>bullish</b>. Price is now <b>below both</b> opening prices. How do you read that?',
        why: 'Below both the midnight and the 8:30 open, price is in a <b>deep discount for the day</b>: a very attractive area for longs, if the bullish narrative still holds.',
        src: '19@97',
      },
    }[v];
    return {
      ...choiceQ(r, V.opts, V.a),
      concept: 'open',
      prompt: V.q,
      candles,
      inst,
      times: times15(40, 0),
      ann: [{ t: 'hline', p: m0, label: 'midnight open', from: 0, color: 'muted' }, { t: 'hline', p: o830, label: '8:30 open', from: 34, color: 'blue' }],
      reveal: [],
      why: V.why,
      src: V.src,
    };
  },

  /** Consolidation vs retracement into lunch. */
  lunchMC(seed) {
    const { r } = start(seed);
    const inst = pickInstrument(r, { names: ['ES', 'NQ'], tfs: ['15m'] });
    const mir = r.chance(0.5);
    const cons = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(6, r.range(3.5, 4.5), r.pick(['i', 'n']));
    b.seg(4, r.range(0.6, 1.2));
    if (cons) {
      const c = b.p;
      b.seg(8, r.range(-0.3, 0.3), 'c', { floor: c - 0.7, ceil: c + 0.7 });
    } else {
      b.seg(8, -r.range(2, 2.6), 'n');
    }
    const { candles } = fin(b, mir);
    const s = { lows: mir ? 'highs' : 'lows', higher: mir ? 'lower' : 'higher', low: mir ? 'high' : 'low' };
    const opts = [
      { id: 'cons', label: `A raid on the lunch ${s.lows}, then continuation ${s.higher}` },
      { id: 'retr', label: `A fast market: the ${s.low} can form during lunch` },
      { id: 'flat', label: 'Price stays flat into the close' },
      { id: 'gap', label: `A gap ${mir ? 'up' : 'down'} at 13:00` },
    ];
    return {
      ...choiceQ(r, opts, cons ? 'cons' : 'retr'),
      concept: 'session',
      prompt: `${mir ? 'Bearish' : 'Bullish'} morning. Read what price is doing <b>into lunch</b>. What do you expect?`,
      candles,
      inst,
      times: times15(candles.length, 8 * 60 + 30),
      ann: [{ t: 'region', i1: 14, i2: candles.length - 1, color: 'bear', op: 0.07, label: 'lunch' }],
      reveal: [],
      why: cons
        ? `Price is <b>consolidating</b> into lunch. After lunch, expect a raid on the lunch ${s.lows} first, then the afternoon continuation ${s.higher}.`
        : `Price is <b>retracing</b>, not consolidating, into lunch: a fast market where the algorithm works through lunch. The ${s.low} can form during lunch itself.`,
      src: cons ? '30@1' : '38@22',
    };
  },

  /** Consolidation day: what 3–4 PM often does. */
  consolidationDayMC(seed) {
    const { r } = start(seed);
    const inst = pickInstrument(r, { names: ['ES', 'NQ'], tfs: ['15m'] });
    const b = new Builder(r, 0);
    b.seg(6, (r.chance(0.5) ? 1 : -1) * r.range(2.5, 3.5));
    const c = b.p;
    b.seg(16, r.range(-0.4, 0.4), 'c', { floor: c - 1.3, ceil: c + 1.3 });
    const candles = b.finish();
    const rh = Math.max(...candles.slice(6).map((x) => x.h));
    const rl = Math.min(...candles.slice(6).map((x) => x.l));
    const dh = Math.max(...candles.map((x) => x.h));
    const dl = Math.min(...candles.map((x) => x.l));
    const opts = [
      { id: 'a', label: 'A run on one side\'s liquidity, then back toward the middle of the range' },
      { id: 'b', label: 'Nothing until tomorrow' },
      { id: 'c', label: 'A guaranteed trend continuation' },
      { id: 'd', label: 'A gap at exactly 15:00' },
    ];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'session',
      prompt: 'The day\'s range was built by 11:00 and price has stayed inside it. It is almost 15:00. <b>What often happens between 15:00 and 16:00?</b>',
      candles,
      inst,
      times: times15(candles.length, 9 * 60 + 30),
      ann: [{ t: 'hline', p: rh, label: 'range high', from: 6, color: 'muted' }, { t: 'hline', p: rl, label: 'range low', from: 6, color: 'muted' }],
      reveal: [{ t: 'hline', p: (dh + dl) / 2, label: "middle of the day's range", color: 'gold', dash: false }],
      why: 'On a <b>consolidation day</b> price stays in the range until 15:00. In the market-on-close hour the algorithm often <b>runs one side</b> (for example the buy stops above equal highs) and then returns toward the <b>middle of the day\'s range</b>.',
      src: '32@17',
    };
  },

  /** The economic calendar: what to do around the event. */
  newsDayMC(seed) {
    const r = makeRng(seed);
    const card = (t, imp, ev) => `<div class="cal"><span class="cal-t">${t}</span><span class="imp imp-${imp}">${{ red: 'High', orange: 'Medium', yellow: 'Low' }[imp]}</span><span>${ev}</span></div>`;
    const learn = [
      { id: 'a', label: "No: study it, don't trade it" },
      { id: 'b', label: 'Yes, with bigger size: the move is larger' },
      { id: 'c', label: 'Yes, and hold it overnight' },
      { id: 'd', label: 'Only the first candle after the release' },
    ];
    const v = r.pick([
      { c: card('14:00', 'red', 'USD · FOMC statement'), q: 'You are still learning. <b>Do you trade it?</b>', o: learn, a: 'a', why: 'FOMC often goes initial leg, another leg, a fake-out, then the real setup (often around 14:30). <b>As a learner, study it; don\'t trade it.</b>', src: '37@2' },
      { c: card('08:30', 'red', 'USD · Non-farm payrolls (Friday)'), q: 'You are still learning. <b>Do you trade it?</b>', o: learn, a: 'a', why: 'NFP can be wild or a dud. <b>While learning, don\'t trade it:</b> watch it and study what it did.', src: '37@2' },
      {
        c: card('08:30', 'red', 'USD · high-impact release, inside your window'),
        q: 'Your bias is clear. <b>Which approach fits the model?</b>',
        o: [
          { id: 'a', label: 'Wait for the release, then displacement, MSS and an FVG' },
          { id: 'b', label: 'Trade the drift before the release' },
          { id: 'c', label: 'Enter just before 08:30 to catch the spike' },
          { id: 'd', label: 'Ignore the calendar' },
        ],
        a: 'a',
        why: 'Price often builds into a premium (or drops into a discount) <b>before</b> the release, then uses the news for the real move. The conservative entry: wait for the release, then the displacement, MSS and FVG.',
        src: '10@1',
      },
      {
        c: card('10:00', 'yellow', 'USD · low-impact data only'),
        q: 'Nothing else on the calendar for your market. <b>How do you treat the day?</b>',
        o: [
          { id: 'a', label: 'Practice or reduced risk' },
          { id: 'b', label: 'Maximum size: low impact means low risk' },
          { id: 'c', label: 'Exactly like a high-impact day' },
          { id: 'd', label: 'Hold trades overnight instead' },
        ],
        a: 'a',
        why: 'The best setups form around <b>high or medium impact</b> events for your market, inside the killzone. Low-impact days are for <b>practice or reduced risk</b>.',
        src: '40@8',
      },
      {
        c: card('Tomorrow', 'red', 'USD · Fed chair speaks'),
        q: 'It is the <b>day before</b> the speech. What kind of day is likely?',
        o: [
          { id: 'a', label: 'Quiet, a small range' },
          { id: 'b', label: 'The most volatile day of the month' },
          { id: 'c', label: 'Always bullish' },
          { id: 'd', label: 'A gap at the open' },
        ],
        a: 'a',
        why: 'Ahead of a Fed chair speech, ICT expects it to be <b>very quiet: a small range day</b>.',
        src: '29@3',
      },
    ]);
    return { ...choiceQ(r, v.o, v.a), concept: 'news', prompt: v.q, context: v.c, reveal: [], why: v.why, src: v.src };
  },

  /** The Sunday opening gap: support above it, resistance below. */
  sundayGapMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r } = start(seed + k * 7919);
      const inst = pickInstrument(r, { names: ['ES', 'NQ'], tfs: ['1H'] });
      const above = r.chance(0.5);
      const b = new Builder(r, 0);
      b.seg(8, r.range(-1, 1));
      const fc = b.p;
      const so = fc + (r.chance(0.5) ? 1 : -1) * r.range(0.9, 1.4);
      const gt = Math.max(fc, so);
      const gb = Math.min(fc, so);
      b.p = so;
      if (above) {
        b.seg(6, gt + r.range(1.5, 2.5) - b.p, 'n', { floor: gt + 0.15 });
        b.seg(6, gt + r.range(0.3, 0.6) - b.p, 'n', { floor: gt + 0.15 });
        b.seg(3, r.range(0.6, 1), 'n', { floor: gt + 0.15 });
      } else {
        b.seg(6, gb - r.range(1.5, 2.5) - b.p, 'n', { ceil: gb - 0.15 });
        b.seg(6, gb - r.range(0.3, 0.6) - b.p, 'n', { ceil: gb - 0.15 });
        b.seg(3, -r.range(0.6, 1), 'n', { ceil: gb - 0.15 });
      }
      const candles = b.finish();
      const after = candles.slice(9);
      if (above ? after.some((c) => c.l <= gt) : after.some((c) => c.h >= gb)) continue;
      const opts = [
        { id: 'sup', label: 'Support' },
        { id: 'res', label: 'Resistance' },
        { id: 'none', label: 'Nothing: it only matters on Sunday night' },
        { id: 'fill', label: 'A gap that must be filled before anything else' },
      ];
      return {
        ...choiceQ(r, opts, above ? 'sup' : 'res'),
        concept: 'open',
        prompt: `Price is trading <b>${above ? 'above' : 'below'}</b> the Sunday opening gap. During the week, the gap tends to act as…`,
        candles,
        inst,
        ann: [{ t: 'box', i1: 8, i2: 'end', p1: gb, p2: gt, color: 'gold', op: 0.14, label: 'Sunday opening gap' }, { t: 'vline', i: 8, label: 'Sun 18:00', color: 'muted' }],
        reveal: [],
        why: 'Index futures reopen <b>Sunday 18:00 New York</b>. Plot the gap between Friday\'s close and Sunday\'s open all week: <b>above it, it tends to act as support; below it, as resistance</b>, especially in consolidating weeks.',
        src: '34@9',
      };
    }
    throw new Error('sundayGapMC: no scene');
  },

  /** Planning the week (done by Wednesday, NFP weeks, Fridays). */
  weekPlanMC(seed) {
    const r = makeRng(seed);
    const v = r.pick([
      {
        q: '<b>NFP week.</b> You caught your trade on Tuesday. A setup appears on Thursday. <b>Do you take it?</b>',
        o: [{ id: 'a', label: "No: you're done for the week" }, { id: 'b', label: 'Yes: a setup is a setup' }, { id: 'c', label: 'Yes, with double size' }, { id: 'd', label: 'Only if Wednesday was a loss' }],
        why: 'ICT trains students to be <b>done by Wednesday\'s NY session</b>, especially in NFP weeks. You already have the week\'s trade: sit on your hands.',
        src: '37@11',
      },
      {
        q: '<b>NFP week.</b> Nothing from Sunday\'s open to Wednesday\'s NY session. <b>Do you trade Thursday or Friday?</b>',
        o: [{ id: 'a', label: "No: don't force it; precision drops late in NFP weeks" }, { id: 'b', label: 'Yes: you need a trade this week' }, { id: 'c', label: 'Yes: trade the NFP release itself' }, { id: 'd', label: 'Only Friday afternoon' }],
        why: 'If you haven\'t bagged anything by Wednesday\'s NY session, <b>don\'t force it</b>. Thursday and Friday of NFP weeks tend to lose precision.',
        src: '37@11',
      },
      {
        q: 'It is <b>Friday</b> after a strong bullish week. What do you expect?',
        o: [{ id: 'a', label: 'Position squaring: a retracement is common' }, { id: 'b', label: 'A new high every hour' }, { id: 'c', label: 'Nothing: markets close on Fridays' }, { id: 'd', label: 'A crash' }],
        why: 'On <b>Fridays after a strong week</b>, expect position squaring and a retracement (short covering into a premium, or profit-taking).',
        src: '16@31',
      },
    ]);
    return { ...choiceQ(r, v.o, 'a'), concept: 'time', prompt: v.q, reveal: [], why: v.why, src: v.src };
  },

  /** London often makes the day's low (bullish) or high (bearish). */
  londonMC(seed) {
    const { r } = start(seed);
    const inst = pickInstrument(r, { names: ['ES', 'NQ', 'EURUSD', 'GBPUSD'], tfs: ['15m'] });
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(8, r.range(-0.4, 0.4), 'c');
    b.seg(4, -r.range(1.8, 2.4));
    const lowP = b.p;
    b.seg(8, r.range(2.6, 3.4), 'n', { floor: lowP + 0.1 });
    b.seg(14, r.range(0.6, 1.2), 'n', { floor: lowP + 1 });
    b.seg(5, -r.range(0.8, 1.3), 'n', { floor: lowP + 1 });
    const { candles } = fin(b, mir);
    const s = mir ? 'high' : 'low';
    const opts = [
      { id: 'lon', label: 'In London (02:00–05:00 New York)' },
      { id: 'eq', label: 'It will form at the 9:30 equities open' },
      { id: 'pm', label: 'It will form in the afternoon' },
      { id: 'asia', label: 'In Asia (19:00–21:00 New York)' },
    ];
    return {
      ...choiceQ(r, opts, 'lon'),
      concept: 'session',
      prompt: `Your bias is <b>${mir ? 'bearish' : 'bullish'}</b> and it is right so far. New York is retracing. <b>Where is the ${s} of the day most likely already in?</b>`,
      candles,
      inst,
      times: times15(candles.length, 0),
      ann: [],
      reveal: [{ t: 'region', i1: 8, i2: 20, color: 'blue', op: 0.08, label: 'London' }],
      why: `With the right directional bias, the <b>London session forms the ${s} of the day</b> most of the time (ICT says about 70%). New York then retraces into an OB or FVG and continues.`,
      src: '40@35',
    };
  },

  // --------------------------------------------------------------------------------------- D. bias & narrative

  /** Which way is the weekly candle more likely to expand? */
  weeklyDrawMC(seed) {
    const { r } = start(seed);
    const inst = instrument(r.pick(['ES', 'NQ']), 'Weekly');
    const v = r.pick(['lower', 'higher', 'flat']);
    const b = new Builder(r, 0);
    b.seg(5, r.range(-2, 2));
    b.seg(5, r.range(-2, 2));
    b.seg(4, r.range(-1.5, 1.5));
    const candles = b.finish();
    const hi = Math.max(...candles.map((c) => c.h));
    const lo = Math.min(...candles.map((c) => c.l));
    const ctx = {
      lower: 'Late April into May (a weak season for indices), the Fed is expected to raise rates, it is earnings season and the daily chart\'s tone is heavy. An old low sits below.',
      higher: 'The daily chart\'s tone is strong, price just bounced from a weekly discount, and an old high with buy stops sits above, untouched.',
      flat: 'No meaningful news this week, and nothing on the weekly or daily chart stands out.',
    }[v];
    const opts = [
      { id: 'higher', label: 'Higher' },
      { id: 'lower', label: 'Lower' },
      { id: 'flat', label: 'No strong expectation: possibly a lackluster week' },
      { id: 'close', label: 'First predict the weekly close' },
    ];
    return {
      ...choiceQ(r, opts, v, { keepOrder: true }),
      concept: 'bias',
      prompt: 'Before the week opens: is the next weekly candle more likely to <b>expand higher or lower</b>?',
      context: ctx,
      candles,
      inst,
      ann: [{ t: 'hline', p: hi, label: 'old high', color: 'muted' }, { t: 'hline', p: lo, label: 'old low', color: 'muted' }],
      reveal: [],
      why: {
        lower: 'Seasonal weakness, expected rate hikes, earnings season and a heavy daily tone, with an old low to draw to: the case is for the weekly range to <b>expand lower</b>.',
        higher: 'A strong daily tone, a bounce from discount and untouched buy stops above: the case is for the weekly range to <b>expand higher</b>.',
        flat: 'With no news and nothing that stands out, it may be a <b>lackluster week</b>. You don\'t need an opinion every week, and you never need the weekly close.',
      }[v],
      src: '2@13',
    };
  },

  /** Opening-range projection: open ± (open → Judas extreme). */
  openingRangeMC(seed) {
    const r = makeRng(seed);
    const nq = r.chance(0.4);
    const sym = nq ? 'NQ' : 'ES';
    const O = tick(nq ? r.range(18400, 19200) : r.range(5150, 5450));
    const d = tick(nq ? r.range(15, 60) : r.range(4, 16));
    const bear = r.chance(0.5);
    const J = bear ? O + d : O - d;
    const ans = bear ? O - d : O + d;
    return {
      ...numberQ({ answer: ans, tol: 0.25, placeholder: 'Price', hint: 'Project the open-to-Judas distance to the other side of the open.', label: fmtPx(ans) }),
      concept: 'po3',
      prompt: `<b>${bear ? 'Bearish' : 'Bullish'}</b> day on ${sym}. Open <b>${fmtPx(O)}</b>, Judas ${bear ? 'high' : 'low'} <b>${fmtPx(J)}</b>. The opening-range band for ${bear ? 'short' : 'long'} setups extends ${bear ? 'down' : 'up'} to…`,
      reveal: [],
      why: `Open to Judas ${bear ? 'high' : 'low'} is ${fmtPx(d)} points. Project it ${bear ? 'below' : 'above'} the open: ${fmtPx(O)} ${bear ? '−' : '+'} ${fmtPx(d)} = <b>${fmtPx(ans)}</b>. Setups tend to form inside that band; if price leaves it, don't chase.`,
      src: '10@14',
    };
  },

  /** Holding a daily bias until the draw is reached. */
  dailyBiasMC(seed) {
    const r = makeRng(seed);
    const v = r.pick([
      {
        q: 'Daily chart: a market structure shift lower and a retrace into a daily FVG. The draw is an <b>old low below, not reached yet</b>. Today closed <b>up</b>. What now?',
        o: [{ id: 'a', label: 'Keep the bearish bias until the draw is reached' }, { id: 'b', label: 'Flip to bullish' }, { id: 'c', label: 'Neutral for the rest of the month' }, { id: 'd', label: 'Stop trading until two down days in a row' }],
        why: 'Hold the bias <b>until the draw is reached</b> (or clearly invalidated). In a bearish delivery you will see the odd up-close day; don\'t let one day throw you out.',
        src: '7@7',
      },
      {
        q: 'Yesterday the daily draw, an old low, was <b>finally taken</b>, and price closed back inside the range. What is your daily bias today?',
        o: [{ id: 'a', label: 'Neutral: wait for new structure' }, { id: 'b', label: 'Still bearish: keep selling' }, { id: 'c', label: 'Bullish: buy the open' }, { id: 'd', label: 'Bearish with double size' }],
        why: 'Once the target is reached the daily is <b>neutral</b> until a new structure forms. "I don\'t know" is an honest, professional answer.',
        src: '12@61',
      },
      {
        q: 'In a bullish daily swing, price has retraced to about <b>50% of the swing from its low to its high</b>. A likely expectation?',
        o: [{ id: 'a', label: 'Bullish days ahead, until the draw is reached' }, { id: 'b', label: 'A crash' }, { id: 'c', label: 'Nothing at all' }, { id: 'd', label: 'Bearish until the swing low is taken' }],
        why: 'Back at equilibrium, a short-term discount, the next days are <b>likely bullish until the draw is reached</b>.',
        src: '19@79',
      },
    ]);
    return { ...choiceQ(r, v.o, 'a'), concept: 'bias', prompt: v.q, reveal: [], why: v.why, src: v.src };
  },

  /** Select every situation where you stand aside. */
  standAsideMC(seed) {
    const r = makeRng(seed);
    const aside = [
      'The daily chart is chopping around equilibrium with no clear draw',
      'The daily target was just reached and price is back inside the range',
      'Index futures ran hard overnight and you want to buy the New York open',
      'It is FOMC afternoon and you are still learning',
      'You can argue the idea just as easily in both directions',
      'The market is back-and-forth, choppy and sloppy',
    ];
    const ok = [
      'Clear bearish draw; buy stops run at 08:45, then displacement and an FVG in premium',
      'Daily in discount with an old high as the draw; in the AM window sell stops are run and a bullish FVG forms in discount',
      'Bias is clear, high-impact news came out at 08:30 and the setup forms in your window afterwards',
    ];
    const nA = r.int(2, 3);
    const opts = [
      ...r.shuffle(aside).slice(0, nA).map((label, k) => ({ id: `a${k}`, label, good: true })),
      ...r.shuffle(ok).slice(0, 5 - nA).map((label, k) => ({ id: `o${k}`, label, good: false })),
    ];
    return {
      ...multiQ(r, opts),
      concept: 'bias',
      prompt: 'Select every situation where you <b>stand aside</b>.',
      reveal: [],
      why: 'Stand aside when there is <b>no clear draw</b>, right after the <b>target was hit</b>, after a <b>big overnight run</b> (wait for the afternoon), on <b>FOMC/NFP while learning</b>, in <b>choppy</b> markets, and when the idea is <b>easy to argue both ways</b>. A clean setup in your window, in line with a clear bias, is the trade.',
      src: '12@61',
    };
  },

  /** The morning plan failed and structure flipped: what's the new narrative? */
  changeGearsMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r } = start(seed + k * 7919);
      const inst = pickInstrument(r, { names: ['ES', 'NQ'], tfs: ['15m'] });
      const mir = r.chance(0.5);
      const b = new Builder(r, 5);
      b.seg(3, -1);
      let top = b.p;
      for (let j = 0; j < 3; j++) {
        b.seg(2, -r.range(0.6, 0.9));
        b.pivot('L');
        b.seg(2, r.range(0.35, 0.55));
        top = Math.max(top, b.p);
        b.pivot('H');
      }
      b.seg(1, -0.4);
      const lo = b.p + 0.3;
      const g = bullGap(b, r, lo, lo + r.range(0.8, 1.2));
      b.seg(2, r.range(0.8, 1.2), 'i');
      b.seg(2, (g.lo + g.hi) / 2 - b.p, 'n', { floor: g.lo + 0.05 });
      const o = b.p;
      b.candle(o, o + 0.6, o - 0.1, o + 0.5);
      const raw = b.finish();
      if (Math.max(...raw.slice(g.i).map((c) => c.c)) <= top) continue;
      const { candles } = fin(b, mir);
      const s = mir ? { exp: 'higher', side: 'long', new: 'lower', pd: 'low', buy: 'Buy' } : { exp: 'lower', side: 'short', new: 'higher', pd: 'high', buy: 'Sell' };
      const opts = [
        { id: 'a', label: `An afternoon run ${s.new}, toward the previous day's ${s.pd}` },
        { id: 'b', label: `The original ${s.side} is still valid: add more` },
        { id: 'c', label: 'No information: ignore it' },
        { id: 'd', label: `${s.buy} the new FVG` },
      ];
      return {
        ...choiceQ(r, opts, 'a'),
        concept: 'bias',
        prompt: `You expected a run <b>${s.exp}</b>. Several ${mir ? 'highs' : 'lows'} were taken with no ${s.side} entry, then the 15m <b>shifted ${s.new}</b> and the retrace into its FVG is holding. What is the new narrative?`,
        candles,
        inst,
        ann: [{ t: 'box', i1: g.i - 1, i2: 'end', p1: M(mir)(g.lo), p2: M(mir)(g.hi), color: mir ? 'bear' : 'bull', label: 'new FVG' }],
        reveal: [],
        why: `Structure and FVG behaviour change the narrative. Lows taken with no ${s.side} opportunity, then a shift ${s.new} that holds in its gap: the market is now telling you <b>an afternoon run ${s.new}</b> (for example to the previous day's ${s.pd}). No setup earlier means no loss.`,
        src: '38@28',
      };
    }
    throw new Error('changeGearsMC: no scene');
  },

  /** ES and NQ move together: use one for the other's timing. */
  tandemMC(seed) {
    const { r } = start(seed);
    const lag = r.chance(0.5);
    const b = new Builder(r, 3);
    b.seg(3, 1);
    b.seg(4, -3);
    b.pivot('L');
    b.seg(2, 0.6);
    const lo = b.p + 0.25;
    const g = bullGap(b, r, lo, lo + r.range(0.8, 1.1));
    b.seg(4, r.range(1.6, 2.2), 'n');
    const candles = b.finish();
    const turn = g.i - 2;
    const ps = candles.map((c, i) => {
      const base = (c.o + c.c) / 2;
      if (!lag || i <= turn) return base + r.gauss() * 0.08;
      return candles[turn].c + (base - candles[turn].c) * 0.45 + r.gauss() * 0.08;
    });
    const inst = instrument('ES', '1m');
    const opts = lag
      ? [
          { id: 'a', label: 'It tends to be pulled along in sympathy' },
          { id: 'b', label: 'It must fall: the two are opposites' },
          { id: 'c', label: 'Nothing: the indices are unrelated' },
          { id: 'd', label: 'It will gap down' },
        ]
      : [
          { id: 'a', label: "Use ES's timing to enter NQ" },
          { id: 'b', label: 'Skip NQ for good: no FVG, no trade' },
          { id: 'c', label: 'Short NQ' },
          { id: 'd', label: 'Wait for NQ to make a new low first' },
        ];
    const all = [...ps, ...candles.flatMap((c) => [c.h, c.l])];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'intermarket',
      prompt: lag
        ? 'ES (candles) is rallying hard; NQ (the line) is <b>lagging</b> behind. What tends to happen to NQ?'
        : 'ES (candles) shows a clean MSS and FVG. NQ (the line) turned at the same time but <b>left no FVG</b>. What did ICT do?',
      candles,
      inst,
      levels: [Math.min(...all), Math.max(...all)],
      ann: [{ t: 'series', ps, color: 'violet', label: 'NQ (compare)', below: true }, { t: 'box', i1: g.i - 1, i2: 'end', p1: g.lo, p2: g.hi, color: 'bull' }],
      reveal: [],
      why: lag
        ? 'ES, NQ and YM usually move together. When one is strong and its sister lags, the laggard tends to be <b>pulled along in sympathy</b>.'
        : 'The indices move in tandem. ICT used the <b>S&P setup as the "indicator" for timing the Nasdaq entry</b>: related markets are the only indicators you need.',
      src: '7@21',
    };
  },

  /** SMT divergence: confirmation with a bias, nothing without one. */
  smtMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r } = start(seed + k * 7919);
      const v = r.pick(['bull', 'bear', 'nobias', 'none']);
      const mir = v === 'bear' || (v !== 'bull' && r.chance(0.5));
      const { b, raw, L1, L2, ps } = divergenceScene(r, v !== 'none');
      if (raw[L2.i].l >= L1.p - 0.2) continue;
      const main = r.pick(['ES', 'NQ']);
      const sister = main === 'ES' ? 'NQ' : 'ES';
      const candles = mir ? mirrorCandles(raw) : raw;
      const line = mir ? ps.map((p) => -p) : ps;
      const inst = instrument(main, '5m');
      const ans = v === 'none' ? 'nosmt' : v === 'nobias' ? 'nothing' : mir ? 'bearsmt' : 'bullsmt';
      const opts = [
        { id: 'bullsmt', label: 'Bullish SMT: it confirms the long idea' },
        { id: 'bearsmt', label: 'Bearish SMT: it confirms the short idea' },
        { id: 'nothing', label: 'On its own it means nothing' },
        { id: 'nosmt', label: `No SMT: both made a ${mir ? 'higher high' : 'lower low'}` },
      ];
      const bias = v === 'nobias' ? 'You have <b>no bias</b> today.' : `Your bias is <b>${mir ? 'bearish' : 'bullish'}</b>.`;
      const all = [...line, ...candles.flatMap((c) => [c.h, c.l])];
      return {
        ...choiceQ(r, opts, ans),
        concept: 'smt',
        prompt: `${bias} ${main} is the candles, ${sister} the line (its ${mir ? 'highs' : 'lows'}). What do the two ${mir ? 'highs' : 'lows'} tell you?`,
        candles,
        inst,
        levels: [Math.min(...all), Math.max(...all)],
        ann: [{ t: 'series', ps: line, color: 'violet', label: `${sister} ${mir ? 'highs' : 'lows'}`, below: !mir }],
        reveal: [L1.i, L2.i].map((i) => ({ t: 'mark', i, color: 'gold' })),
        why: {
          bullsmt: `${main} made a lower low but ${sister} made a <b>higher low</b>: the one that refused to go lower shows real accumulation. With a bullish bias, that <b>confirms</b> the long idea.`,
          bearsmt: `${main} made a higher high but ${sister} made a <b>lower high</b>: distribution. With a bearish bias, that <b>confirms</b> the short idea.`,
          nothing: 'There is a divergence, but <b>without a bias it means nothing</b>. SMT confirms an idea you already had; ICT blew accounts in the \'90s trading divergences alone.',
          nosmt: `Both markets made a ${mir ? 'higher high' : 'lower low'}: they agree, so <b>there is no SMT</b> here.`,
        }[ans],
        src: ans === 'nothing' ? '7@26' : '35@8',
      };
    }
    throw new Error('smtMC: no scene');
  },

  /** The dollar frames everything: risk-on, risk-off. */
  riskOnMC(seed) {
    const { r } = start(seed);
    const v = r.pick(['up', 'down', 'cad']);
    const inst = instrument(v === 'cad' ? 'USDCAD' : 'DXY', '15m');
    const d = v === 'up' ? 1 : -1;
    const b = new Builder(r, 0);
    b.seg(6, d * r.range(2.5, 3.2));
    b.seg(3, -d * r.range(0.8, 1.2));
    b.seg(6, d * r.range(2.5, 3.2), v === 'cad' ? 'i' : 'n');
    const candles = b.finish();
    const opts = [
      { id: 'off', label: 'Risk-off: indices tend to fall' },
      { id: 'on', label: 'Risk-on: indices find it easier to rally' },
      { id: 'none', label: 'No effect: they are unrelated' },
    ];
    return {
      ...choiceQ(r, opts, v === 'up' ? 'off' : 'on', { keepOrder: true }),
      concept: 'intermarket',
      prompt: v === 'cad' ? 'USDCAD drops on a <b>high-impact Canadian release</b>. What does that suggest for ES this morning?' : `The dollar index is ${v === 'up' ? 'rallying' : 'falling'} strongly. Typical effect on stock indices?`,
      candles,
      inst,
      ann: [],
      reveal: [],
      why: v === 'up'
        ? '<b>Dollar up = risk-off</b>: money flows to safety, and stock indices and foreign currencies tend to fall.'
        : v === 'down'
          ? '<b>Dollar down = risk-on</b>: stock indices and foreign currencies find it easier to rally.'
          : 'Use the market with the news to frame the others: USDCAD falling means a <b>weaker dollar, risk-on</b>, so it is easier for the S&P to go higher.',
      src: v === 'cad' ? '40@41' : '21@2',
    };
  },

  /** Pick the pair that showed relative strength. */
  pairPickMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r } = start(seed + k * 7919);
      const { raw, L1, L2, ps } = divergenceScene(r, true);
      if (raw[L2.i].l >= L1.p - 0.2) continue;
      const main = r.pick(['EURUSD', 'GBPUSD']);
      const sister = main === 'EURUSD' ? 'GBPUSD' : 'EURUSD';
      const inst = instrument(main, '5m');
      const opts = [
        { id: 'sis', label: `${sister}: it refused the lower low` },
        { id: 'main', label: `${main}: it made the lower low` },
        { id: 'none', label: 'Neither: wait until both make new lows' },
      ];
      const all = [...ps, ...raw.flatMap((c) => [c.h, c.l])];
      return {
        ...choiceQ(r, opts, 'sis'),
        concept: 'intermarket',
        prompt: `Risk-on morning (the dollar is weak). ${main} is the candles, ${sister} the line (its lows). <b>Which is the better buy?</b>`,
        candles: raw,
        inst,
        levels: [Math.min(...all), Math.max(...all)],
        ann: [{ t: 'series', ps, color: 'violet', label: `${sister} lows`, below: true }],
        reveal: [L1.i, L2.i].map((i) => ({ t: 'mark', i, color: 'gold' })),
        why: `In a risk-on move, the pair that <b>fails to make the lower low</b> is the relative-strength leader: <b>${sister}</b> held while ${main} ran its stops.`,
        src: '40@45',
      };
    }
    throw new Error('pairPickMC: no scene');
  },
};
