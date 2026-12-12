// The trading day in New York time: windows from content/time-windows.json, what is open now, what is next,
// and the 24-hour timeline graphic. All conversions go through js/time.js (Intl, DST-aware).

import { TIME } from './content.js';
import { NY, wallParts, toMin, fromMin, nyTo, ymd, deviceZone, zoneLabel, pad } from './time.js';
import { esc } from './md.js';

const pick = (list, ids) => ids.map((id) => list.find((w) => w.id === id)).filter(Boolean);
export const INDEX_ROW = pick(TIME.index, ['ny-am', 'ny-lunch', 'ny-pm']);
export const FX_ROW = pick(TIME.fx, ['asia', 'london-open', 'ny-open', 'london-close']);
export const REFS = TIME.references;

const short = (w) => ({ 'ny-am': 'NY AM', 'ny-lunch': 'Lunch', 'ny-pm': 'NY PM', asia: 'Asia', 'london-open': 'London', 'ny-open': 'NY open', 'london-close': 'London close' }[w.id] || w.label);
export const windowName = (w) => w.label.replace(' — no new trades', '');

/** New York wall clock now: {ymd, min, dow, hm}. */
export function nyNow(at = new Date()) {
  const p = wallParts(at, NY);
  return { ymd: `${p.y}-${pad(p.mo)}-${pad(p.d)}`, min: p.h * 60 + p.mi, sec: p.s, dow: p.dow, hm: `${pad(p.h)}:${pad(p.mi)}` };
}

/** CME equity futures: closed from Friday 17:00 to Sunday 18:00 NY, plus the daily 17:00–18:00 break. */
export function marketState(n = nyNow()) {
  const { dow, min } = n;
  if (dow === 'Sat' || (dow === 'Fri' && min >= 17 * 60) || (dow === 'Sun' && min < 18 * 60)) return { open: false, why: 'Weekend: futures reopen Sunday 18:00 New York time' };
  if (min >= 17 * 60 && min < 18 * 60) return { open: false, why: 'Daily maintenance break, 17:00–18:00' };
  return { open: true };
}

const inWin = (w, m) => toMin(w.start) <= m && m < toMin(w.end);

/** What is active now and what comes next for a row of windows. */
export function rowStatus(row, n = nyNow()) {
  const now = row.filter((w) => inWin(w, n.min));
  let next = null;
  let wait = Infinity;
  for (const w of row) {
    let d = toMin(w.start) - n.min;
    if (d <= 0) d += 1440;
    if (d < wait) {
      wait = d;
      next = w;
    }
  }
  return { now, next, wait };
}

export const dur = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${pad(m % 60)}m` : `${m}m`);

/** A NY wall time as local time today, e.g. '19:00' (+1 if the day shifts). */
export function localOf(hm, zone = deviceZone(), day = nyNow().ymd) {
  const r = nyTo(day, hm, zone);
  return r.hm + (r.dayShift > 0 ? '⁺¹' : r.dayShift < 0 ? '⁻¹' : '');
}

/**
 * The 24-hour strip. Rows of bands (index and FX), reference lines at midnight / 8:30 / 9:30, a "now" needle,
 * ticks labelled in NY time with the local time underneath.
 */
export function timelineHTML({ zone = deviceZone(), n = nyNow(), compact = false } = {}) {
  const pct = (m) => `${((m / 1440) * 100).toFixed(3)}%`;
  const band = (w) => {
    const s = toMin(w.start);
    const e = toMin(w.end);
    return `<div class="tl-band k-${w.kind} ${inWin(w, n.min) ? 'live' : ''}" style="left:${pct(s)};width:${pct(e - s)}" title="${esc(windowName(w))} ${w.start}–${w.end} NY"><span>${esc(short(w))}</span></div>`;
  };
  const ticks = [0, 3, 6, 9, 12, 15, 18, 21];
  const local = zone !== NY;
  return `<div class="timeline ${compact ? 'compact' : ''}">
    <div class="tl-rows">
      <div class="tl-row"><span class="tl-lab">Index</span><div class="tl-track">${INDEX_ROW.map(band).join('')}</div></div>
      <div class="tl-row"><span class="tl-lab">FX</span><div class="tl-track">${FX_ROW.map(band).join('')}</div></div>
      <div class="tl-refs">${REFS.map((r) => `<i style="left:${pct(toMin(r.time))}" title="${esc(r.label)}"></i>`).join('')}<b class="tl-now" style="left:${pct(n.min + n.sec / 60)}"></b></div>
    </div>
    <div class="tl-axis">${ticks.map((h) => `<span style="left:${pct(h * 60)}">${pad(h)}:00${local && !compact ? `<small>${localOf(`${pad(h)}:00`, zone, n.ymd).replace(/[⁺⁻]¹/, '')}</small>` : ''}</span>`).join('')}</div>
    <div class="tl-legend muted small"><span><i class="sw k-trade"></i>Trade window</span><span><i class="sw k-no-trade"></i>No new trades</span><span><i class="sw k-manage"></i>Manage / watch</span>${local && !compact ? `<span>Top: New York · below: ${esc(zoneLabel(zone))}</span>` : ''}</div>
  </div>`;
}

/** One line for "right now": the active window or the next one with a countdown. */
export function nowLine(n = nyNow(), market = 'index') {
  const ms = marketState(n);
  if (!ms.open) return { title: 'Market closed', sub: ms.why, live: false };
  const row = market === 'fx' ? FX_ROW : INDEX_ROW;
  const st = rowStatus(row, n);
  if (st.now.length) {
    const w = st.now[0];
    const left = toMin(w.end) - n.min;
    return { title: windowName(w), sub: w.kind === 'no-trade' ? `No new trades · ${dur(left)} left` : `${dur(left)} left · until ${w.end}`, live: true, kind: w.kind };
  }
  return { title: `Next: ${windowName(st.next)}`, sub: `in ${dur(st.wait)} · ${st.next.start} New York`, live: false };
}

export { ymd, fromMin, toMin, deviceZone, zoneLabel };
