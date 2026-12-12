// Section E (the 2022 model) and section F (management & risk) drills, plus setupTry: the scene builder
// shared by setupMC, modelScene and validSetupMC.

import { makeRng, Builder, fvgs } from './market.js';
import { start, fin, choiceQ, zoneQ, numberQ, orderQ, bullGap, bearGap, fmtNum, money, tick, fmtPx } from './drillkit.js';
import { SPECS, stopRule, sizeFutures, drawdownLedger } from './riskmath.js';

export function setupTry(seed, forceKind, hints) {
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
  // noLiq: the low before the move holds above the old low (a higher low): no liquidity is taken
  b.candle(o, c + 0.15, kind === 'noLiq' ? L1.p + r.range(0.3, 0.5) : L1.p - r.range(0.6, 1.0), c);
  const sweepI = b.i;
  const sweepLow = b.last.l;
  let entry = null;
  let mssI = null;
  let gap = null;
  let mid50 = null;
  let legStart = null;
  const early = kind === 'valid' || kind === 'noLiq';
  if (kind === 'grind') {
    // liquidity run, then a slow overlapping drift through the short-term high: no displacement, no gap
    const d = H1.p - b.p + r.range(1, 1.6);
    legStart = b.i + 1;
    b.seg(r.int(7, 9), d, 'c', { floor: sweepLow + 0.2 });
    if (fvgs(b.c, 0.1).some((f) => f.dir === 'bull' && f.i >= legStart)) return null;
    for (let i = legStart; i < b.c.length; i++) if (b.c[i].c > H1.p) {
      mssI = i;
      break;
    }
    if (mssI == null) return null;
    b.seg(2, -r.range(0.4, 0.7), 'n', { floor: H1.p - 0.4 });
    entry = b.p;
  } else if (early || kind === 'premium') {
    const d = H1.p - b.p + r.range(1.4, 2.2);
    legStart = b.i + 1;
    // where the energy is decides where the gap forms: early → low in the leg (discount), late → high (premium)
    if (early) {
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
    if (early) {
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
  const reveal = [{ t: 'mark', i: sweepI, color: 'violet' }, { t: 'label', i: sweepI, p: mir ? candles[sweepI].h : candles[sweepI].l, text: kind === 'noLiq' ? (mir ? 'lower high: no run' : 'higher low: no run') : 'run', pos: mir ? 'above' : 'below', color: 'violet' }];
  if (gap) {
    reveal.push({ t: 'label', i: mssI, p: M(H1.p), text: 'MSS', pos: mir ? 'below' : 'above', color: 'gold' });
    reveal.push({ t: 'hline', p: M(mid50), label: '50% of the leg', from: legStart, to: decision, color: 'gold' });
    reveal.push({ t: 'box', i1: gap.i - 1, i2: decision, p1: M(gap.lo), p2: M(gap.hi), color: kind === 'valid' ? (mir ? 'bear' : 'bull') : 'muted', label: kind === 'valid' ? 'FVG entry' : kind === 'noLiq' ? 'FVG, but no liquidity run' : `FVG in ${mir ? 'discount' : 'premium'}: no trade` });
  }
  const half = mir ? 'premium (upper)' : 'discount (lower)';
  const why = {
    valid: `Every box is ticked: <b>${mir ? 'buy' : 'sell'}-side liquidity was run</b>, a displacement <b>shifted structure</b> through the short-term ${mir ? 'low' : 'high'}, and price is back in an <b>FVG in the ${half} half of the leg</b>. Stop beyond the run, target the opposite liquidity.`,
    noMSS: `Liquidity was run, but price never <b>closed through the short-term ${mir ? 'low' : 'high'} with displacement</b>. No market structure shift means no setup. Not trading is a position.`,
    noLiq: `Structure shifted and there is an FVG in the right half, but <b>no liquidity was run first</b>: the ${mir ? 'high' : 'low'} before the move held ${mir ? 'below' : 'above'} the old ${mir ? 'high' : 'low'}. No liquidity taken, no setup.`,
    grind: `Liquidity was run, but price <b>drifted</b> through the short-term ${mir ? 'low' : 'high'} with small, overlapping candles. No displacement means no FVG to enter: no trade.`,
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


export const MODEL = {
  // --------------------------------------------------------------------------------------------- E. the model

  /** Put the model's steps in order. */
  checklistOrder(seed) {
    const r = makeRng(seed);
    const all = [
      { id: 'bias', label: 'Bias: weekly expansion and the daily draw' },
      { id: 'map', label: 'Mark the levels: previous days, sessions, equal highs/lows, FVGs' },
      { id: 'cal', label: 'Check the calendar and pick the window' },
      { id: 'run', label: 'Wait for the liquidity run against your bias' },
      { id: 'trig', label: 'Find the nearest short-term swing: the trigger' },
      { id: 'disp', label: 'Displacement through the trigger: the MSS' },
      { id: 'fvg', label: 'Find the FVG inside the displacement leg' },
      { id: 'pd', label: 'Check the FVG is in the right half of the leg' },
      { id: 'entry', label: 'Entry: a limit at the near edge of the FVG' },
      { id: 'stop', label: 'Stop beyond the FVG candle or the swing' },
      { id: 'target', label: 'Target the nearest opposing liquidity' },
    ];
    const n = r.int(5, 7);
    const keep = new Set(r.shuffle(all).slice(0, n).map((x) => x.id));
    return {
      ...orderQ(r, all.filter((x) => keep.has(x.id))),
      orderHint: 'first step at the top',
      concept: 'model',
      prompt: 'Put these steps of the 2022 model <b>in order</b>.',
      reveal: [],
      why: 'Before the session: <b>bias → levels → calendar</b>. In the window: <b>liquidity run → trigger → displacement (MSS) → FVG in the leg → right half</b>. Then the order: <b>entry, stop, target</b>. A missing step means no trade.',
      src: '24@33',
    };
  },

  /** The flagship scene: which order would you place (or none)? */
  modelScene(seed) {
    for (let k = 0; k < 80; k++) {
      const q = setupTry(seed + k * 7919, null, false);
      if (!q) continue;
      const side = q.trade.side;
      const S = side === 'long' ? 'Long' : 'Short';
      const opts = [
        { id: 'a', label: `${S}: limit in the FVG, stop beyond the liquidity run, target the opposite liquidity` },
        { id: 'b', label: `${S} at market on the liquidity run itself` },
        { id: 'c', label: `${S}: limit in the FVG, stop inside the gap` },
        { id: 'd', label: 'No trade' },
      ];
      const r = makeRng(seed + 17);
      const ans = q.setupKind === 'valid' ? 'a' : 'd';
      return {
        ...q,
        ...choiceQ(r, opts, ans),
        prompt: 'A full scene, no hints. <b>Which order do you place?</b>',
        why: q.why + (ans === 'a' ? ' Enter on the retrace into the gap, never on the run itself, and keep the stop beyond the run, not inside the gap.' : ''),
        src: '6@17',
      };
    }
    throw new Error('modelScene: no scene');
  },

  /** Did the setup start from a liquidity run or from an old FVG? */
  twoStrategiesMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const strat = r.chance(0.5) ? 1 : 2;
      const b = new Builder(r, 3);
      let mark;
      if (strat === 1) {
        b.seg(3, -1.5);
        const E = 6;
        b.seg(4, E - b.p, 'n', { ceil: E + 0.08 });
        b.pivot('H');
        b.seg(3, -r.range(1.8, 2.2), 'n', { ceil: E - 0.2 });
        b.pivot('L');
        b.seg(3, E - 0.02 - b.p, 'n', { ceil: E + 0.08 });
        b.pivot('H');
        b.seg(2, -r.range(1, 1.3), 'n', { ceil: E - 0.2 });
        b.pivot('L');
        b.seg(2, E - 0.4 - b.p, 'n', { ceil: E - 0.1 });
        const o = b.p;
        b.candle(o, E + r.range(0.35, 0.6), o - 0.1, E - 0.3);
        mark = { t: 'hline', p: E, label: 'relatively equal highs', color: 'gold' };
      } else {
        b.p = 8;
        b.seg(3, 1);
        const hi = b.p - 0.2;
        const lo = hi - r.range(1.1, 1.5);
        const g = bearGap(b, r, lo, hi);
        b.seg(4, -r.range(2.6, 3.2), 'n', { ceil: lo - 0.2 });
        b.seg(5, r.range(-0.3, 0.3), 'c', { ceil: lo - 0.6 });
        b.seg(4, lo + r.range(0.25, 0.45) * (hi - lo) - b.p, 'n', { ceil: lo + 0.5 * (hi - lo) });
        b.pivot('H');
        mark = { t: 'box', i1: g.i - 1, i2: 'end', p1: lo, p2: hi, color: 'gold', label: 'old FVG' };
      }
      const trig = Math.min(...b.c.slice(-6).map((c) => c.l));
      b.seg(3, trig - r.range(1, 1.5) - b.p, 'i');
      b.seg(2, r.range(0.5, 0.8));
      const raw = b.finish();
      if (strat === 2 && raw.slice(mark.i1 + 3).some((c) => c.h >= mark.p2)) continue;
      const { candles } = fin(b, mir);
      const m = (p) => (mir ? -p : p);
      const markM = mark.t === 'hline' ? { ...mark, p: m(mark.p), label: mir ? 'relatively equal lows' : mark.label } : { ...mark, p1: m(mark.p1), p2: m(mark.p2) };
      const opts = [
        { id: '1', label: `Strategy 1: a run on relatively equal ${mir ? 'lows' : 'highs'}` },
        { id: '2', label: 'Strategy 2: price traded into an old FVG' },
        { id: '3', label: 'Neither: it needs an indicator signal' },
      ];
      return {
        ...choiceQ(r, opts, String(strat), { keepOrder: true }),
        concept: 'model',
        prompt: `A ${mir ? 'bullish' : 'bearish'} setup is forming. <b>How did it start?</b>`,
        candles,
        inst,
        ann: [],
        reveal: [markM],
        why: strat === 1
          ? `Strategy 1: price <b>ran the relatively equal ${mir ? 'lows' : 'highs'}</b>. Then the nearest short-term ${mir ? 'high' : 'low'} breaks with displacement and a new FVG forms.`
          : `Strategy 2: price traded <b>into an older FVG</b> ${mir ? 'below' : 'above'}. It doesn't have to fill it; anywhere inside is enough. Treat the gap like the liquidity level, then wait for the shift.`,
        src: '24@37',
      };
    }
    throw new Error('twoStrategiesMC: no scene');
  },

  /** The bullish entry menu: OTE, turtle soup, FVG in discount, buy stop above the high. */
  entryMenuMC(seed) {
    for (let k = 0; k < 40; k++) {
      const { r, inst } = start(seed + k * 7919);
      const b = new Builder(r, 4);
      b.seg(3, -1.2);
      const L0 = b.pivot('L');
      b.seg(3, r.range(1.2, 1.6), 'n', { floor: L0.p + 0.2 });
      b.pivot('H');
      b.seg(3, L0.p - r.range(0.5, 0.8) - b.p, 'n');
      const L1 = b.pivot('L');
      b.seg(1, 0.5);
      const lo = b.p + 0.25;
      const g = bullGap(b, r, lo, lo + r.range(0.8, 1.1));
      b.seg(4, r.range(2.8, 3.6), 'n', { floor: g.hi + 0.15 });
      const H = b.pivot('H');
      const R = H.p - L1.p;
      b.seg(4, H.p - 0.55 * R - b.p, 'n', { floor: g.hi + 0.1, ceil: H.p - 0.2 });
      const candles = b.finish();
      if (candles.slice(H.i + 1).some((c) => c.h >= H.p)) continue;
      const nums = r.shuffle(['1', '2', '3', '4']);
      const types = ['ote', 'turtle', 'fvg', 'bstop'];
      const num = Object.fromEntries(types.map((t, j) => [t, nums[j]]));
      const names = { ote: 'OTE: the 62–79% retracement', turtle: 'Turtle soup: the raid on the old low', fvg: 'FVG in discount', bstop: 'A buy stop above the swing high (buying strength)' };
      const ann = [
        { t: 'box', i1: H.i, i2: 'end', p1: H.p - 0.79 * R, p2: H.p - 0.62 * R, color: 'gold', op: 0.12, label: num.ote },
        { t: 'label', i: L1.i, p: L1.p, text: num.turtle, pos: 'below', color: 'violet' },
        { t: 'box', i1: g.i - 1, i2: H.i, p1: g.lo, p2: g.hi, color: 'bull', label: num.fvg },
        { t: 'hline', p: H.p + 0.35, from: H.i, label: num.bstop, color: 'blue' },
        { t: 'hline', p: L0.p, from: L0.i, to: L1.i + 2, color: 'muted' },
      ];
      const askType = r.chance(0.5) ? null : r.pick(types);
      const base = { concept: 'entry', candles, inst, ann, levels: [H.p + 0.8], reveal: [] };
      if (!askType) {
        const opts = types.map((t) => ({ id: t, label: `Marker ${num[t]}` })).sort((a, z) => a.label.localeCompare(z.label));
        return {
          ...base,
          ...choiceQ(r, opts, 'bstop', { keepOrder: true }),
          prompt: 'Four bullish entries are marked. Which one did ICT call <b>"not preferred"</b>?',
          why: `Marker ${num.bstop} is the <b>buy stop above the swing high</b> after the gap is tagged: buying strength. He lists it but it is not his preferred entry. The others: ${num.ote} OTE, ${num.turtle} turtle soup, ${num.fvg} FVG in discount.`,
          src: '38@43',
        };
      }
      const opts = types.map((t) => ({ id: t, label: names[t] }));
      return {
        ...base,
        ...choiceQ(r, opts, askType),
        prompt: `Four bullish entries are marked. <b>What is marker ${num[askType]}?</b>`,
        why: `Marker ${num[askType]} is <b>${names[askType]}</b>. The menu (Ep 38): OTE at 62–79% of the leg, turtle soup on the raid of the old low, an FVG in discount, or a buy stop above the swing high (not preferred).`,
        src: '38@43',
      };
    }
    throw new Error('entryMenuMC: no scene');
  },

  /** Where does the stop go: minimum, conservative, or beyond a second gap? */
  stopPlaceMC(seed) {
    for (let k = 0; k < 60; k++) {
      const { r, inst } = start(seed + k * 7919);
      const mir = r.chance(0.5);
      const style = r.chance(0.5) ? 'min' : 'cons';
      const two = r.chance(0.5);
      const b = new Builder(r, 2);
      b.seg(3, 1);
      b.seg(3, -2);
      const SL = b.pivot('L');
      b.seg(2, 0.7, 'n', { floor: SL.p + 0.2 });
      let g1 = null;
      if (two) {
        const lo1 = b.p + 0.25;
        g1 = bullGap(b, r, lo1, lo1 + r.range(0.4, 0.55));
      }
      const lo2 = b.p + 0.15;
      const g2 = bullGap(b, r, lo2, lo2 + r.range(0.9, 1.3));
      b.seg(3, r.range(1.4, 2), 'i');
      b.pivot('H');
      b.seg(3, g2.hi - 0.35 * (g2.hi - g2.lo) - b.p, 'n', { floor: g2.lo + 0.1 });
      const raw = b.finish();
      const minLv = Math.min(raw[g2.i - 1].l, raw[g2.i].l) - 0.15;
      const lv = { inside: (g2.lo + g2.hi) / 2, min: minLv, far: g1 ? g1.lo - 0.15 : null, swing: SL.p - 0.15 };
      const order = ['inside', 'min', 'far', 'swing'].filter((t) => lv[t] != null).map((t) => lv[t]);
      if (order.some((p, j) => j && order[j - 1] - p < 0.4)) continue;
      const { candles } = fin(b, mir);
      const m = (p) => (mir ? -p : p);
      const ans = style === 'cons' ? 'swing' : two ? 'far' : 'min';
      const zones = Object.entries(lv).filter(([, p]) => p != null).map(([tag, p]) => ({ tag, good: tag === ans, p1: m(p) - 0.13, p2: m(p) + 0.13, i1: g2.i - 1, i2: 'end' }));
      const q = zoneQ(r, zones);
      const side = mir ? 'Short' : 'Long';
      const ann = [{ t: 'box', i1: g2.i - 1, i2: 'end', p1: m(g2.lo), p2: m(g2.hi), color: mir ? 'bear' : 'bull', op: 0.1 }];
      if (g1) ann.push({ t: 'box', i1: g1.i - 1, i2: 'end', p1: m(g1.lo), p2: m(g1.hi), color: 'muted', op: 0.1 });
      return {
        ...q,
        concept: 'risk',
        prompt: `${side} from the FVG${two ? ' (the leg left a second, smaller gap)' : ''}. You want the <b>${style === 'min' ? 'minimum' : 'conservative'}</b> stop. <b>Tap where it goes.</b>`,
        candles,
        inst,
        ann: [...ann, ...q.zoneAnn],
        reveal: [],
        why: {
          min: `Minimum stop: one or two ticks <b>beyond the candle that creates the FVG</b> (${mir ? 'above candle 1 or 2\'s high' : 'below candle 1 or 2\'s low'}).`,
          far: `The minimum stop would sit beyond the FVG's candle, but there is a <b>second gap</b> beyond yours. The stop must allow for a stab into it: <b>${mir ? 'above' : 'below'} the second gap</b>.`,
          swing: `Conservative stop: beyond the <b>swing ${mir ? 'high' : 'low'}</b>, the liquidity-run extreme. A wider stop means a smaller size.`,
        }[ans],
        src: ans === 'far' ? '21@22' : '25@43',
      };
    }
    throw new Error('stopPlaceMC: no scene');
  },

  /** Valid setup, or which element is missing? */
  validSetupMC(seed) {
    for (let k = 0; k < 80; k++) {
      const r0 = makeRng(seed + k * 7919 + 3);
      const kind = r0.pick(['valid', 'valid', 'noLiq', 'noMSS', 'grind', 'premium']);
      const q = setupTry(seed + k * 7919, kind, true);
      if (!q) continue;
      const side = q.trade.side;
      const map = { valid: 'valid', noLiq: 'noLiq', noMSS: 'nodisp', grind: 'nodisp', premium: 'pd' };
      const s = side === 'long' ? { hi: 'high' } : { hi: 'low' };
      const opts = [
        { id: 'valid', label: `Valid: ${side} at the FVG` },
        { id: 'noLiq', label: 'Missing: no liquidity was run first' },
        { id: 'nodisp', label: `Missing: no displacement through the short-term ${s.hi} (so no FVG)` },
        { id: 'pd', label: 'Missing: the FVG is in the wrong half of the leg' },
      ];
      return {
        ...q,
        ...choiceQ(r0, opts, map[kind], { keepOrder: true }),
        prompt: 'Check every element: liquidity run, displacement through the short-term swing, an FVG in the right half. <b>Valid, or what is missing?</b>',
        src: '4@1',
      };
    }
    throw new Error('validSetupMC: no scene');
  },

  /** After the morning: what the afternoon allows. */
  sessionPlanMC(seed) {
    const r = makeRng(seed);
    const v = r.pick([
      { q: 'Your one live morning trade <b>was a winner</b>. A setup forms at 13:30. What does the plan allow?', a: 'demo', why: 'If the morning is profitable, the afternoon is <b>demo only</b>: discipline over greed.' },
      { q: 'Your morning trade <b>lost</b>. A clean setup forms at 13:30. What does the plan allow?', a: 'live', why: 'If the morning was lost (or missed), ICT\'s plan for his son allows <b>an afternoon trade</b>. It never allows doubling up to win it back.' },
      { q: 'The morning <b>gave no setup</b>. A clean setup forms at 13:30. What does the plan allow?', a: 'live', why: 'A missed or empty morning means you <b>may trade the afternoon</b>, with normal risk.' },
    ]);
    const opts = [
      { id: 'demo', label: 'Demo only' },
      { id: 'live', label: 'One live trade at normal risk' },
      { id: 'double', label: 'Double size to make up for the morning' },
      { id: 'all', label: 'Trade every window until the close' },
    ];
    return { ...choiceQ(r, opts, v.a), concept: 'model', prompt: v.q, reveal: [], why: v.why, src: '39@67' };
  },

  /** The 5-point starter objective, as arithmetic. */
  starterMathMC(seed) {
    const r = makeRng(seed);
    const spec = r.pick(SPECS.filter((s) => s.sym !== 'YM'));
    const n = r.int(1, 3);
    const pts = r.pick([3, 4, 5, 5, 6, 8, 10]);
    const ans = n * pts * spec.perPoint;
    return {
      ...numberQ({ answer: ans, tol: 0.01, unit: 'USD', placeholder: 'Dollars', hint: 'Contracts × points × dollars per point.', label: money(ans) }),
      concept: 'model',
      prompt: `${n} ${spec.sym} contract${n > 1 ? 's' : ''} (${money(spec.perPoint)} per point) and a <b>${pts}-point</b> objective. What is that worth, before costs?`,
      reveal: [],
      why: `${n} × ${pts} points × ${money(spec.perPoint)} = <b>${money(ans)}</b>. Five ES points is about the minimum a setup should offer: less than that and commissions eat you. This is arithmetic, not a promise of results.`,
      src: '39@53',
    };
  },

  // ---------------------------------------------------------------------------------- F. management & risk

  /** Points (or ticks) × $ per point × contracts. */
  contractMath(seed) {
    const r = makeRng(seed);
    const spec = r.pick(SPECS);
    const n = r.int(1, 4);
    if (r.chance(0.35)) {
      const ans = n * spec.perTick;
      return {
        ...numberQ({ answer: ans, tol: 0.01, unit: 'USD', placeholder: 'Dollars', label: money(ans) }),
        concept: 'futures',
        prompt: `How much is <b>one tick</b> on <b>${n} ${spec.sym}</b> contract${n > 1 ? 's' : ''}?`,
        reveal: [],
        why: `${spec.sym}: tick ${spec.tick}, ${money(spec.perTick)} per tick (${money(spec.perPoint)} per point). ${n} × ${money(spec.perTick)} = <b>${money(ans)}</b>.`,
        src: '2@5',
      };
    }
    const pts = spec.tick === 1 ? r.int(5, 60) : r.int(4, 40) / 4 + r.int(0, 3) * 0.25;
    const ans = Math.round(pts * spec.perPoint * n * 100) / 100;
    return {
      ...numberQ({ answer: ans, tol: 0.01, unit: 'USD', placeholder: 'Dollars', hint: 'Points × dollars per point × contracts.', label: money(ans) }),
      concept: 'futures',
      prompt: `A <b>${fmtNum(pts)}-point</b> move on <b>${n} ${spec.sym}</b> contract${n > 1 ? 's' : ''}. How many dollars is that?`,
      reveal: [],
      why: `${spec.name}: ${money(spec.perPoint)} per point. ${fmtNum(pts)} × ${money(spec.perPoint)} × ${n} = <b>${money(ans)}</b>.`,
      src: '2@5',
    };
  },

  /** Order the targets from nearest to furthest. */
  targetLadderMC(seed) {
    const { r, inst } = start(seed, { names: ['ES', 'NQ'] });
    const mir = r.chance(0.5);
    const b = new Builder(r, 0);
    b.seg(4, 2);
    b.seg(3, -1);
    b.seg(6, 6);
    b.seg(2, 0.6);
    const raw = b.finish();
    const E = raw[raw.length - 1].c;
    const first = r.shuffle(['fvg', 'half']);
    const ids = [...first, 'stl', 'eql', 'dfvg'];
    let p = E;
    const lv = {};
    for (const id of ids) {
      p -= r.range(0.9, 1.4);
      lv[id] = p;
    }
    const candles = mir ? raw.map((x) => ({ o: -x.o, c: -x.c, h: -x.l, l: -x.h })) : raw;
    const m = (x) => (mir ? -x : x);
    const L = mir
      ? { fvg: 'Near edge of the FVG', half: '50% of the range', stl: 'Short-term high (buy stops)', eql: 'Relatively equal highs', dfvg: 'Daily FVG' }
      : { fvg: 'Near edge of the FVG', half: '50% of the range', stl: 'Short-term low (sell stops)', eql: 'Relatively equal lows', dfvg: 'Daily FVG' };
    const items = ids.map((id) => ({ id, label: L[id] }));
    return {
      ...orderQ(r, items),
      orderHint: 'nearest target at the top',
      concept: 'targets',
      prompt: `You are ${mir ? 'long' : 'short'} from the arrow. Order the targets from <b>nearest to furthest</b>.`,
      candles,
      inst,
      levels: [m(lv.dfvg - 0.6)],
      ann: [{ t: 'arrow', p: m(E), label: 'entry', color: 'gold' }, ...ids.map((id) => ({ t: 'hline', p: m(lv[id]), label: L[id], color: id === 'eql' || id === 'dfvg' ? 'violet' : 'blue' }))],
      reveal: [],
      why: 'Scale out along the ladder: <b>internal</b> targets first (the FVG\'s near edge, 50% of the range), then the <b>short-term stops</b>, then the <b>external</b> draw (relatively equal lows or highs, a daily FVG). Take partials on the way.',
      src: '2@48',
    };
  },

  /** Set the exit a little before the level. */
  fluffMC(seed) {
    const r = makeRng(seed);
    const fx = r.chance(0.65);
    const short = r.chance(0.5);
    if (fx) {
      const pair = r.pick(['EURUSD', 'GBPUSD']);
      const T = (pair === 'EURUSD' ? 1.05 : 1.24) + r.int(0, 12) * 0.005;
      const pip = 0.0001;
      const d = short ? 1 : -1;
      const f = (x) => x.toFixed(4);
      const opts = [
        { id: 'a', label: f(T + d * 4 * pip) },
        { id: 'b', label: f(T) },
        { id: 'c', label: f(T - d * 4 * pip) },
        { id: 'd', label: f(T + d * 25 * pip) },
      ];
      return {
        ...choiceQ(r, opts, 'a'),
        concept: 'targets',
        prompt: `You are <b>${short ? 'short' : 'long'} ${pair}</b>, expecting price to reach <b>${f(T)}</b>. Where is a sensible take-profit?`,
        reveal: [],
        why: `Fluff the exit: set it <b>3–5 pips before the level</b> (10 if you're new), because spreads can widen. ${f(T + d * 4 * pip)} fills on a shallow run; the exact level, or beyond it, may never fill.`,
        src: '17@21',
      };
    }
    const T = tick(r.range(5150, 5450));
    const d = short ? 1 : -1;
    const opts = [
      { id: 'a', label: fmtPx(T + d * 1) },
      { id: 'b', label: fmtPx(T) },
      { id: 'c', label: fmtPx(T - d * 1) },
      { id: 'd', label: fmtPx(T + d * 12) },
    ];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'targets',
      prompt: `You are <b>${short ? 'short' : 'long'} ES</b>, expecting price to reach <b>${fmtPx(T)}</b>. Where is a sensible exit?`,
      reveal: [],
      why: `In futures, exit <b>a little before</b> the level: just ${short ? 'above a downside' : 'below an upside'} target, so a shallow run still fills you. A perfect limit that doesn't fill is worth nothing.`,
      src: '17@21',
    };
  },

  /** Standard-deviation projection of a body-anchored swing. */
  projectionMC(seed) {
    const r = makeRng(seed);
    const L = tick(r.range(5150, 5400));
    const R = tick(r.range(15, 40));
    const H = L + R;
    const k = r.pick([1, 1.5, 2, 2.5]);
    const down = r.chance(0.5);
    const ans = down ? L - k * R : H + k * R;
    return {
      ...numberQ({ answer: ans, tol: 0.25, placeholder: 'Price', hint: down ? 'level = low − k × (high − low)' : 'level = high + k × (high − low)', label: fmtPx(ans) }),
      concept: 'targets',
      prompt: `Body-anchored swing on ES: high <b>${fmtPx(H)}</b>, low <b>${fmtPx(L)}</b>. Where is the <b>−${k} standard deviation</b> projection ${down ? 'below the low' : 'above the high'}?`,
      reveal: [],
      why: `Range = ${fmtPx(R)} points. ${down ? `${fmtPx(L)} − ${k} × ${fmtPx(R)}` : `${fmtPx(H)} + ${k} × ${fmtPx(R)}`} = <b>${fmtPx(ans)}</b>. Projections are generic targets; they only matter where they line up with liquidity and a PD array.`,
      src: '16@10',
    };
  },

  /** Partials: when, and what to do with the stop. */
  partialsMC(seed) {
    const r = makeRng(seed);
    const v = r.pick([
      { q: 'When do you take the <b>partial</b>?', o: ['At the first objective (the internal target)', 'Only at the final target', 'Immediately after the fill', 'Never: all or nothing'], why: 'Take part off at the <b>first objective</b>. It funds the trade so you can reduce risk on the rest.', src: '16@23' },
      { q: 'You took the partial at the first objective. <b>What do you do with the stop?</b>', o: ['Move it to around breakeven and let the rest work', 'Widen it to give the trade room', 'Remove it: the trade is paid for', 'Tighten it to one tick behind price'], why: 'The partial <b>funds the position</b>: move the stop to around breakeven and see what the range yields, without choking the trade.', src: '16@23' },
      { q: 'Order flow breaks against you <b>before your stop is hit</b>. Taking some off now is…', o: ["Fine: that's management, not panic", 'Never allowed: only the stop may close it', 'A reason to add to the position', 'A reason to remove the stop'], why: 'If the trade starts to fail, taking some off before the stop is hit is <b>management</b>. The stop is still there to do its job.', src: '39@64' },
    ]);
    const opts = v.o.map((label, j) => ({ id: String(j), label }));
    return { ...choiceQ(r, opts, '0'), concept: 'management', prompt: v.q, reveal: [], why: v.why, src: v.src };
  },

  /** The 50% / 75% stop rule, computed. */
  stopRuleCalc(seed) {
    const r = makeRng(seed);
    for (let k = 0; k < 20; k++) {
      const side = r.chance(0.5) ? 'long' : 'short';
      const dir = side === 'long' ? 1 : -1;
      const entry = tick(r.range(5150, 5450));
      const risk = tick(r.range(4, 12));
      const reward = tick(r.range(risk * 1.5, risk * 3.5));
      const stop = entry - dir * risk;
      const target = entry + dir * reward;
      const prog = r.pick([0.3, 0.6, 0.65, 0.85, 0.9]);
      const price = tick(entry + dir * prog * reward);
      const res = stopRule({ side, entry, stop, target, price });
      if (Math.abs(res.progress - 0.5) < 0.04 || Math.abs(res.progress - 0.75) < 0.04) continue;
      const ans = res.newStop;
      return {
        ...numberQ({ answer: ans, tol: 0.13, placeholder: 'New stop', hint: 'At 50% of the way to the target: trim the stop by 25% of its distance. At 75%: breakeven.', label: fmtPx(ans) }),
        concept: 'management',
        prompt: `<b>${side === 'long' ? 'Long' : 'Short'} ES.</b> Entry ${fmtPx(entry)}, stop ${fmtPx(stop)}, target ${fmtPx(target)}. Price is now <b>${fmtPx(price)}</b>. Where does the stop go?`,
        reveal: [],
        why: `Price has covered <b>${Math.round(res.progress * 100)}%</b> of the way to the target. ${res.stage === 'entry' ? `75% or more: the stop goes to <b>breakeven, ${fmtPx(entry)}</b>.` : res.stage === 'tighten' ? `50% or more: trim the ${fmtPx(risk)}-point stop by 25% (${fmtNum(risk * 0.25)}): <b>${fmtPx(ans)}</b>.` : `Less than 50%: the stop <b>stays at ${fmtPx(stop)}</b>. No jamming it to breakeven early.`}`,
        src: '41@46',
      };
    }
    throw new Error('stopRuleCalc: no scene');
  },

  /** Stable pyramid: biggest first. */
  pyramidMC(seed) {
    const r = makeRng(seed);
    const s = r.pick([[3, 2, 1], [4, 2, 1], [5, 3, 1], [6, 4, 2]]);
    const opts = [
      { id: 'a', label: s.join(', then ') },
      { id: 'b', label: s.slice().reverse().join(', then ') },
      { id: 'c', label: '1, then 2, then 4, then 8' },
      { id: 'd', label: `${s[1]}, then ${s[1]}, then ${s[1]}` },
    ];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'management',
      prompt: 'You will scale into a trade in three valid entries. Which sequence is a <b>stable pyramid</b>?',
      reveal: [],
      why: 'Put the <b>largest size on first</b>, at the best entry, and add smaller amounts on later valid setups. Adding bigger and bigger balances the whole trade on its newest, worst-priced entries.',
      src: '13@33',
    };
  },

  /** Contracts from equity, risk % and the stop. */
  sizingCalc(seed) {
    const r = makeRng(seed);
    const sym = r.pick(['ES', 'NQ']);
    const equity = r.int(4, 200) * 500;
    const riskPct = r.pick([0.25, 0.5, 1]);
    const stopPts = r.int(3, 20);
    const res = sizeFutures({ equity, riskPct, stopPts, sym });
    const micro = 'M' + sym;
    const n = res.contracts > 0 ? res.contracts : res.alt ? res.alt.contracts : 0;
    const unitSym = res.contracts > 0 ? sym : micro;
    const perPt = res.riskUsd / stopPts;
    return {
      ...numberQ({ answer: n, tol: 0, unit: 'contracts', placeholder: 'How many', hint: `If not even one ${sym} fits, answer in ${micro} micros.`, label: `${n} ${unitSym}` }),
      concept: 'risk',
      prompt: `$${equity.toLocaleString('en-US')} account, <b>${riskPct}%</b> risk, <b>${stopPts}-point</b> stop on ${sym}. How many contracts?`,
      reveal: [],
      why: `Risk = $${equity.toLocaleString('en-US')} × ${riskPct}% = ${money(res.riskUsd)}. ÷ ${stopPts} points = ${money(Math.round(perPt * 100) / 100)} per point. ${sym} is ${money(res.spec.perPoint)}/pt${res.contracts > 0 ? `: <b>${res.contracts} ${sym}</b>.` : `, which doesn't fit; ${micro} is ${money(res.spec.perPoint / 10)}/pt: <b>${n} ${micro}</b>${n === 0 ? ' (not even one micro fits: skip it or tighten nothing, just pass)' : ''}.`}`,
      src: '41@25',
    };
  },

  /** The drawdown protocol: what is the next trade's risk? */
  drawdownSim(seed) {
    const r = makeRng(seed);
    const n = r.int(1, 4);
    const trades = Array.from({ length: n }, () => ({ r: r.pick([-1, -1, -1, 1, 2, 3]) }));
    const led = drawdownLedger({ start: 10000, base: 1, trades });
    const pct = (x) => `${x}%`;
    const opts = [
      { id: '1', label: pct(1) },
      { id: '0.5', label: pct(0.5) },
      { id: '0.25', label: pct(0.25) },
      { id: '2', label: pct(2) },
    ];
    const seq = trades.map((t) => `${t.r > 0 ? '+' : '−'}${Math.abs(t.r)}R`).join(', ');
    return {
      ...choiceQ(r, opts, String(led.nextRisk), { keepOrder: true }),
      concept: 'risk',
      prompt: `You start at <b>1% risk</b>. Your results so far: <b>${seq}</b> (each R is the risk used on that trade). <b>What do you risk on the next trade?</b>`,
      reveal: [],
      why: `The protocol: after a loss, <b>half</b> the risk; after another, a <b>quarter</b> (the floor). Back to full only after recovering <b>half of the drawdown</b>. Here the ledger says ${led.rows.map((x) => `${pct(x.riskPct)} → ${x.r > 0 ? '+' : '−'}${Math.abs(x.r)}R`).join(', ')}, so the next trade risks <b>${pct(led.nextRisk)}</b>. Doubling up is never on the menu.`,
      src: '41@32',
    };
  },

  /** Compounding arithmetic. */
  compoundCalc(seed) {
    const r = makeRng(seed);
    const rate = r.pick([0.5, 1, 2]);
    const n = r.pick([5, 10, 20]);
    const ans = Math.round(((1 + rate / 100) ** n - 1) * 10000) / 100;
    return {
      ...numberQ({ answer: ans, tol: 0.5, unit: '%', placeholder: 'Percent', hint: '(1 + r)ⁿ − 1', label: `${fmtNum(ans)}%` }),
      concept: 'psych',
      prompt: `Arithmetic check, not a target: <b>+${rate}%</b> compounded over <b>${n}</b> trading days is a total of how many percent?`,
      reveal: [],
      why: `(1 + ${rate / 100})<sup>${n}</sup> − 1 = <b>${fmtNum(ans)}%</b>. Compounding adds up, which is exactly why daily quotas are a trap: professionals call 12–15% a year stellar. Think in averages, and start with small, concrete goals.`,
      src: '41@27',
    };
  },

  /** Discipline after a win. */
  disciplineMC(seed) {
    const r = makeRng(seed);
    const v = r.pick([
      { q: 'You hit a strong winner this morning. A tempting setup forms at 13:30. <b>What do you do?</b>', o: ['Take it on demo only', 'Take it live with bigger size: you are hot', 'Take it live: a setup is a setup', 'Trade every window until the close'], why: 'If you win in the morning, the afternoon is for <b>demo</b>. Pushing your edge after a win is how profits are given back.', src: '5@45' },
      { q: 'You reached your <b>weekly goal on Tuesday</b>. <b>What now?</b>', o: ['Stop for the week; the market will be there next week', 'Keep trading to double it', 'Raise your risk for the rest of the week', 'Trade only the news days'], why: 'Hit the weekly goal, <b>stop</b>. Choosing not to take a setup builds the confidence that the market will be there tomorrow.', src: '11@21' },
      { q: 'Right after a big win you feel the urge to jump straight back in. <b>The professional response?</b>', o: ['Step away: contentment is a skill', 'Jump in while the feeling lasts', 'Trade a different market to stay busy', 'Double the size: the market owes you'], why: 'That urge is the dopamine talking. <b>Step away</b>; seeing a setup and passing on it because your plan says you\'re done is how you stop fearing missed moves.', src: '11@23' },
    ]);
    const opts = v.o.map((label, j) => ({ id: String(j), label }));
    return { ...choiceQ(r, opts, '0'), concept: 'psych', prompt: v.q, reveal: [], why: v.why, src: v.src };
  },

  /** Writing journal notes the way the course teaches. */
  journalTemplate(seed) {
    const r = makeRng(seed);
    if (r.chance(0.5)) {
      const opts = [
        { id: 'a', label: '"I expected the run above the equal highs at 8:30, then the displacement and the retrace into the gap. 22 minutes to the target, 3 points of heat."' },
        { id: 'b', label: '"Chased again. I\'m hopeless at this."' },
        { id: 'c', label: '"+$250."' },
        { id: 'd', label: '"Good trade."' },
      ];
      return {
        ...choiceQ(r, opts, 'a'),
        concept: 'practice',
        prompt: 'Which journal note follows the method?',
        reveal: [],
        why: 'Write it <b>in the first person, positively, as if you saw it coming</b>, with the specifics: the run, the shift, the gap, the time to target and the heat. That self-talk builds pseudo-experience. Never insult yourself in the journal.',
        src: '16@41',
      };
    }
    const opts = [
      { id: 'a', label: 'Time to retrace, time to target and the heat taken' },
      { id: 'b', label: 'Only the profit or loss' },
      { id: 'c', label: 'Only the date' },
      { id: 'd', label: 'Which indicator agreed' },
    ];
    return {
      ...choiceQ(r, opts, 'a'),
      concept: 'practice',
      prompt: 'Besides bias, window, run, MSS, FVG and the order, what does the course ask you to log for <b>every example</b>?',
      reveal: [],
      why: 'Log <b>how long from the MSS to the retrace</b>, <b>how long from entry to target</b>, and the <b>maximum heat</b> (drawdown) you would have had to sit through.',
      src: '4@5',
    };
  },
};
