// Risk maths shared by the Tools screen and the drills: position size, the 50% / 75% stop rule and the
// drawdown protocol (Ep 41). Pure functions; contract specs come from content/time-windows.json.

import { TIME } from './content.js';

export const SPECS = TIME.contracts.specs;
export const FX = [
  { sym: 'EURUSD', name: 'Euro / US dollar', pip: 0.0001, perPipLot: 10 },
  { sym: 'GBPUSD', name: 'British pound / US dollar', pip: 0.0001, perPipLot: 10 },
];

/** Futures: whole contracts that keep the loss at the stop within equity × risk%. Falls back to micros. */
export function sizeFutures({ equity, riskPct, stopPts, sym }) {
  const spec = SPECS.find((s) => s.sym === sym) || SPECS[0];
  const riskUsd = (equity * riskPct) / 100;
  const perContract = stopPts * spec.perPoint;
  const contracts = perContract > 0 ? Math.floor(riskUsd / perContract) : 0;
  const micro = SPECS.find((s) => s.sym === 'M' + spec.sym);
  let alt = null;
  if (contracts === 0 && micro) {
    const m = Math.floor(riskUsd / (stopPts * micro.perPoint));
    alt = { sym: micro.sym, contracts: m, risk: m * stopPts * micro.perPoint };
  }
  return { spec, riskUsd, perContract, contracts, actual: contracts * perContract, alt };
}

/** FX (USD-quoted pairs): standard lots, rounded down to 0.01. */
export function sizeFx({ equity, riskPct, stopPips, sym }) {
  const pair = FX.find((f) => f.sym === sym) || FX[0];
  const riskUsd = (equity * riskPct) / 100;
  const lots = stopPips > 0 ? Math.floor((riskUsd / (stopPips * pair.perPipLot)) * 100) / 100 : 0;
  return { pair, riskUsd, lots, actual: lots * stopPips * pair.perPipLot };
}

/** Stop rule: at ≥50% of the way to the target, tighten the stop by 25% of the original distance; at ≥75%, to entry. */
export function stopRule({ side, entry, stop, target, price }) {
  const dir = side === 'short' ? -1 : 1;
  const span = (target - entry) * dir;
  const progress = span > 0 ? ((price - entry) * dir) / span : 0;
  const risk = Math.abs(entry - stop);
  let newStop = stop;
  let stage = 'hold';
  if (progress >= 0.75) {
    newStop = entry;
    stage = 'entry';
  } else if (progress >= 0.5) {
    newStop = stop + dir * 0.25 * risk;
    stage = 'tighten';
  }
  return { progress, newStop, stage, risk };
}

/**
 * Drawdown protocol (Ep 41): full risk; after a loss half; after a second loss a quarter; back to full once
 * half of the drawdown is recovered. trades: [{r}] in R of the risk used. Returns the step-by-step ledger.
 */
export function drawdownLedger({ start, base, trades }) {
  let equity = start;
  let peak = start;
  let trough = start;
  let level = 1;
  let fixed = start;
  const rows = [];
  for (const t of trades) {
    const riskPct = base * level;
    const pnl = equity * (riskPct / 100) * t.r;
    equity += pnl;
    fixed += fixed * (base / 100) * t.r;
    if (t.r < 0) {
      level = level === 1 ? 0.5 : 0.25;
      trough = Math.min(trough, equity);
    } else if (level < 1 && equity >= trough + 0.5 * (peak - trough)) {
      level = 1;
    }
    if (equity > peak) {
      peak = equity;
      trough = equity;
      level = 1;
    }
    rows.push({ r: t.r, riskPct, pnl, equity, fixed, nextLevel: level });
  }
  return { rows, equity, peak, nextRisk: base * level, level, ddPct: peak ? ((peak - equity) / peak) * 100 : 0 };
}

