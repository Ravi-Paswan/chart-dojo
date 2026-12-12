// Tools: session clock + time converter, position size, stop manager (50% / 75% rule), drawdown tracker.
// Inputs are remembered (progress state → tools), so they travel with the move-progress code.

import { TIME } from '../content.js';
import * as P from '../progress.js';
import { $, $$, esc, icon, setChrome, view, pageHead, onLeave, fmtR } from '../ui.js';
import { nyNow, nowLine, timelineHTML, INDEX_ROW, FX_ROW, windowName, localOf, dur, toMin, marketState, deviceZone, zoneLabel } from '../session.js';
import { nyTo, NY, IST, nyIsDst } from '../time.js';

// ------------------------------------------------------------------------------------------ pure maths
// Exported for the tests and for the drills that use the same rules.

export const SPECS = TIME.contracts.specs;
const FX = [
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

// --------------------------------------------------------------------------------------------- screen

const TABS = [['clock', 'Session clock', 'clock'], ['size', 'Position size', 'calc'], ['stop', 'Stop manager', 'shield'], ['drawdown', 'Drawdown', 'drop']];
const money = (v) => `$${Math.round(v).toLocaleString('en-US')}`;
const num = (el) => parseFloat(String(el.value).replace(/[,\s$]/g, ''));

export function tools(tab = 'clock') {
  setChrome('main', 'tools');
  if (!TABS.some((t) => t[0] === tab)) tab = 'clock';
  view().innerHTML = `
    ${pageHead('Tools', 'The calculators and the clock from the playlist. Inputs are remembered on this device.')}
    <nav class="seg" aria-label="Tools">${TABS.map(([id, name, ic]) => `<a href="#/tools/${id}" class="${id === tab ? 'on' : ''}">${icon(ic)}<span>${name}</span></a>`).join('')}</nav>
    <div class="tool" data-tool="${tab}"></div>`;
  ({ clock, size, stop, drawdown })[tab]($('.tool'));
}

const T = () => P.get().tools || {};
const saveT = (k, v) => P.setTool(k, v);

// --- session clock
function clock(host) {
  const zone = P.get().settings.zone || deviceZone();
  const render = () => {
    const n = nyNow();
    const now = nowLine(n);
    const fx = nowLine(n, 'fx');
    const ms = marketState(n);
    const rows = [...INDEX_ROW.map((w) => ({ ...w, m: 'Index' })), ...FX_ROW.map((w) => ({ ...w, m: 'FX' }))].sort((a, b) => toMin(a.start) - toMin(b.start));
    const ev = TIME.events;
    host.innerHTML = `
      <section class="clock-hero">
        <div class="clocks">
          <div class="big-clock"><span class="bc-t">${n.hm}</span><span class="bc-z">New York · ${nyIsDst(n.ymd) ? 'EDT, UTC−4' : 'EST, UTC−5'}</span></div>
          ${zone !== NY ? `<div class="big-clock sub"><span class="bc-t">${localOf(n.hm, zone, n.ymd).replace(/[⁺⁻]¹/, '')}</span><span class="bc-z">${esc(zoneLabel(zone))} · your time</span></div>` : ''}
        </div>
        <div class="now-cards">
          <div class="now-card ${now.live ? 'live' : ''}"><span class="muted small">Index futures</span><b>${esc(now.title)}</b><span>${esc(now.sub)}</span></div>
          <div class="now-card ${fx.live ? 'live' : ''}"><span class="muted small">FX</span><b>${esc(ms.open ? fx.title : 'Market closed')}</b><span>${esc(ms.open ? fx.sub : ms.why)}</span></div>
        </div>
        ${timelineHTML({ zone, n })}
      </section>
      <div class="two-col">
        <section class="panel">
          <header class="panel-h"><h2>Today's windows</h2><span class="muted small">New York → ${esc(zoneLabel(zone))}</span></header>
          <table class="tbl"><thead><tr><th>Window</th><th>Market</th><th>New York</th><th>${esc(zoneLabel(zone))}</th></tr></thead><tbody>
            ${rows.map((w) => `<tr class="k-${w.kind}"><td><i class="sw k-${w.kind}"></i>${esc(windowName(w))}</td><td class="muted">${w.m}</td><td class="num">${w.start}–${w.end}</td><td class="num"><b>${localOf(w.start, zone, n.ymd)}–${localOf(w.end, zone, n.ymd)}</b></td></tr>`).join('')}
            ${TIME.references.map((r) => `<tr><td><i class="sw ref"></i>${esc(r.label)}</td><td class="muted">Reference</td><td class="num">${r.time}</td><td class="num"><b>${localOf(r.time, zone, n.ymd)}</b></td></tr>`).join('')}
          </tbody></table>
          <p class="muted small">US clocks change in March and November; India does not. Every time here is computed for today's date, so it is always right.</p>
        </section>
        <section class="panel">
          <header class="panel-h"><h2>Convert a New York time</h2></header>
          <div class="form-row"><label for="cv-date">Date</label><input id="cv-date" type="date" value="${n.ymd}"></div>
          <div class="form-row"><label for="cv-time">New York time</label><input id="cv-time" type="time" value="08:30"></div>
          <div class="cv-out" data-cv></div>
          <header class="panel-h"><h2>Events and weekly rules</h2></header>
          <ul class="rule-list">${ev.map((e) => `<li><b>${esc(e.label)}</b> <span class="num muted">${e.time} NY · ${localOf(e.time, zone, n.ymd)} ${esc(zoneLabel(zone))}</span><br><span class="small">${esc(e.note)}</span></li>`).join('')}
          ${TIME.weekly.map((w) => `<li class="small">${esc(w.rule)}</li>`).join('')}</ul>
        </section>
      </div>`;
    const cv = () => {
      const d = $('#cv-date').value;
      const t = $('#cv-time').value;
      if (!d || !t) return;
      const zs = [...new Set([zone, IST, 'Europe/London', 'UTC'])].filter((z) => z !== NY);
      $('[data-cv]').innerHTML = zs.map((z) => {
        const r = nyTo(d, t, z);
        return `<div class="cv-row"><span>${esc(zoneLabel(z, r.at))}</span><b class="num">${r.hm}</b><span class="muted small">${r.dayShift > 0 ? 'next day' : r.dayShift < 0 ? 'previous day' : 'same day'}</span></div>`;
      }).join('') + `<p class="muted small">New York is on ${nyIsDst(d) ? 'daylight time (EDT, UTC−4)' : 'standard time (EST, UTC−5)'} that day.</p>`;
    };
    $('#cv-date').oninput = cv;
    $('#cv-time').oninput = cv;
    cv();
  };
  render();
  const tm = setInterval(() => {
    if (!document.contains(host)) return clearInterval(tm);
    const active = document.activeElement;
    if (active && host.contains(active) && active.matches('input')) return; // don't re-render while typing
    render();
  }, 20000);
  onLeave(() => clearInterval(tm));
}

// --- position size
function size(host) {
  const s = { market: 'futures', sym: 'ES', fxSym: 'EURUSD', equity: 10000, riskPct: 0.5, stopPts: 8, stopPips: 12, ...(T().size || {}) };
  host.innerHTML = `
    <div class="tool-grid">
      <section class="panel form">
        <div class="seg small" role="radiogroup" aria-label="Market">${['futures', 'fx'].map((m) => `<button type="button" role="radio" aria-checked="${s.market === m}" class="${s.market === m ? 'on' : ''}" data-mk="${m}">${m === 'fx' ? 'Forex' : 'Index futures'}</button>`).join('')}</div>
        <div class="form-row fut"><label for="sz-sym">Contract</label><select id="sz-sym">${SPECS.map((x) => `<option value="${x.sym}" ${x.sym === s.sym ? 'selected' : ''}>${x.sym} · ${esc(x.name)} · $${x.perPoint}/pt</option>`).join('')}</select></div>
        <div class="form-row fx"><label for="sz-fx">Pair</label><select id="sz-fx">${FX.map((x) => `<option value="${x.sym}" ${x.sym === s.fxSym ? 'selected' : ''}>${x.sym} · $${x.perPipLot}/pip per lot</option>`).join('')}</select></div>
        <div class="form-row"><label for="sz-eq">Account equity ($)</label><input id="sz-eq" inputmode="decimal" value="${s.equity}"></div>
        <div class="form-row"><label for="sz-risk">Risk per trade (%)</label><input id="sz-risk" inputmode="decimal" value="${s.riskPct}"><div class="presets">${[0.25, 0.5, 1].map((v) => `<button type="button" data-risk="${v}">${v}%</button>`).join('')}</div></div>
        <div class="form-row fut"><label for="sz-stop">Stop distance (points)</label><input id="sz-stop" inputmode="decimal" value="${s.stopPts}"></div>
        <div class="form-row fx"><label for="sz-pips">Stop distance (pips)</label><input id="sz-pips" inputmode="decimal" value="${s.stopPips}"></div>
      </section>
      <section class="panel result-panel" data-out></section>
    </div>
    <p class="muted small">The playlist's guidance for learners: risk 0.25–1% per trade, ideally 0.25–0.5%, and practise on demo first. ${esc(TIME.contracts.specsNote)}</p>`;
  const sync = () => {
    $$('.fut', host).forEach((e) => (e.hidden = s.market !== 'futures'));
    $$('.fx', host).forEach((e) => (e.hidden = s.market !== 'fx'));
    $$('[data-mk]', host).forEach((b) => {
      b.classList.toggle('on', b.dataset.mk === s.market);
      b.setAttribute('aria-checked', b.dataset.mk === s.market);
    });
    const out = $('[data-out]', host);
    if (s.market === 'futures') {
      const r = sizeFutures({ equity: s.equity, riskPct: s.riskPct, stopPts: s.stopPts, sym: s.sym });
      out.innerHTML = `<p class="muted small">Position size</p>
        <div class="big-num" data-testid="size-out">${r.contracts}<small>${r.spec.sym} contract${r.contracts === 1 ? '' : 's'}</small></div>
        ${r.alt ? `<div class="callout warn"><b>Too small for one ${r.spec.sym}.</b> Use <b>${r.alt.contracts} ${r.alt.sym}</b> instead (risk ${money(r.alt.risk)}).${r.alt.contracts === 0 ? ' Even one micro is more than your risk: widen your account or tighten the stop.' : ''}</div>` : ''}
        <dl class="kv"><div><dt>Risk budget</dt><dd>${money(r.riskUsd)}</dd></div><div><dt>Loss per contract at the stop</dt><dd>${money(r.perContract)}</dd></div><div><dt>Actual risk at this size</dt><dd>${money(r.actual)} · ${s.equity ? ((r.actual / s.equity) * 100).toFixed(2) : 0}%</dd></div></dl>
        <p class="muted small">contracts = floor(equity × risk% ÷ (stop points × $ per point))</p>`;
    } else {
      const r = sizeFx({ equity: s.equity, riskPct: s.riskPct, stopPips: s.stopPips, sym: s.fxSym });
      out.innerHTML = `<p class="muted small">Position size</p>
        <div class="big-num" data-testid="size-out">${r.lots.toFixed(2)}<small>standard lots</small></div>
        <dl class="kv"><div><dt>Risk budget</dt><dd>${money(r.riskUsd)}</dd></div><div><dt>Mini / micro lots</dt><dd>${(r.lots * 10).toFixed(1)} mini · ${Math.round(r.lots * 100)} micro</dd></div><div><dt>Actual risk</dt><dd>${money(r.actual)}</dd></div></dl>
        <p class="muted small">lots = equity × risk% ÷ (stop pips × $10). Pip value is $10 per standard lot for USD-quoted pairs.</p>`;
    }
    saveT('size', { ...s });
  };
  const bind = (id, k) => ($(id, host).oninput = (e) => {
    const v = e.target.tagName === 'SELECT' ? e.target.value : num(e.target);
    if (e.target.tagName === 'SELECT' || Number.isFinite(v)) s[k] = v;
    sync();
  });
  bind('#sz-sym', 'sym');
  bind('#sz-fx', 'fxSym');
  bind('#sz-eq', 'equity');
  bind('#sz-risk', 'riskPct');
  bind('#sz-stop', 'stopPts');
  bind('#sz-pips', 'stopPips');
  $$('[data-mk]', host).forEach((b) => (b.onclick = () => {
    s.market = b.dataset.mk;
    sync();
  }));
  $$('[data-risk]', host).forEach((b) => (b.onclick = () => {
    s.riskPct = Number(b.dataset.risk);
    $('#sz-risk', host).value = s.riskPct;
    sync();
  }));
  sync();
}

// --- stop manager
function stop(host) {
  const s = { side: 'long', entry: 5320, stop: 5312, target: 5340, price: 5331, ...(T().stop || {}) };
  host.innerHTML = `
    <div class="tool-grid">
      <section class="panel form">
        <div class="seg small" role="radiogroup" aria-label="Direction">${['long', 'short'].map((m) => `<button type="button" class="${s.side === m ? 'on' : ''}" data-side="${m}">${m === 'long' ? 'Long' : 'Short'}</button>`).join('')}</div>
        ${[['entry', 'Entry'], ['stop', 'Initial stop'], ['target', 'Target'], ['price', 'Current price']].map(([k, l]) => `<div class="form-row"><label for="sm-${k}">${l}</label><input id="sm-${k}" inputmode="decimal" value="${s[k]}"></div>`).join('')}
      </section>
      <section class="panel result-panel" data-out></section>
    </div>
    <p class="muted small">The rule: once price has covered half the distance from entry to target, tighten the stop by a quarter of the original stop distance. At three quarters, move it to entry.</p>`;
  const sync = () => {
    $$('[data-side]', host).forEach((b) => b.classList.toggle('on', b.dataset.side === s.side));
    const out = $('[data-out]', host);
    const dir = s.side === 'short' ? -1 : 1;
    if ((s.target - s.entry) * dir <= 0 || (s.entry - s.stop) * dir <= 0) {
      out.innerHTML = `<div class="callout warn">For a ${s.side}, the target must be ${s.side === 'long' ? 'above' : 'below'} the entry and the stop ${s.side === 'long' ? 'below' : 'above'} it.</div>`;
      return;
    }
    const r = stopRule(s);
    const pc = Math.max(0, Math.min(1, r.progress));
    const msg = { hold: 'Hold the initial stop.', tighten: 'Past 50%: tighten the stop by 25% of the original distance.', entry: 'Past 75%: move the stop to entry.' }[r.stage];
    const dp = Math.max(...[s.entry, s.stop, s.target].map((v) => (String(v).split('.')[1] || '').length));
    out.innerHTML = `<p class="muted small">Recommended stop</p>
      <div class="big-num" data-testid="stop-out">${r.newStop.toFixed(dp)}<small>${esc(msg)}</small></div>
      <div class="prog"><div class="prog-track"><i style="width:${pc * 100}%"></i><b style="left:50%"></b><b style="left:75%"></b></div>
        <div class="prog-lab"><span>Entry ${s.entry}</span><span>50%</span><span>75%</span><span>Target ${s.target}</span></div></div>
      <dl class="kv"><div><dt>Progress to target</dt><dd>${Math.round(r.progress * 100)}%</dd></div><div><dt>Original risk</dt><dd>${r.risk.toFixed(dp)} pts</dd></div><div><dt>Risk left</dt><dd>${Math.abs(s.entry - r.newStop) < 1e-9 ? 'None (stop at entry)' : `${(Math.abs(s.entry - r.newStop)).toFixed(dp)} pts`}</dd></div></dl>`;
    saveT('stop', { ...s });
  };
  for (const k of ['entry', 'stop', 'target', 'price']) $(`#sm-${k}`, host).oninput = (e) => {
    const v = num(e.target);
    if (Number.isFinite(v)) {
      s[k] = v;
      sync();
    }
  };
  $$('[data-side]', host).forEach((b) => (b.onclick = () => {
    s.side = b.dataset.side;
    sync();
  }));
  sync();
}

// --- drawdown tracker
function drawdown(host) {
  const s = { start: 10000, base: 1, trades: [], ...(T().drawdown || {}) };
  const render = () => {
    const L = drawdownLedger(s);
    const W = 640;
    const H = 160;
    const eq = [s.start, ...L.rows.map((r) => r.equity)];
    const fx = [s.start, ...L.rows.map((r) => r.fixed)];
    const lo = Math.min(...eq, ...fx) * 0.995;
    const hi = Math.max(...eq, ...fx) * 1.005;
    const path = (arr) => arr.map((v, i) => `${(i / Math.max(1, arr.length - 1)) * W},${H - 8 - ((v - lo) / (hi - lo || 1)) * (H - 16)}`).join(' ');
    host.innerHTML = `
      <div class="tool-grid">
        <section class="panel form">
          <div class="form-row"><label for="dd-start">Starting equity ($)</label><input id="dd-start" inputmode="decimal" value="${s.start}"></div>
          <div class="form-row"><label for="dd-base">Full risk (%)</label><input id="dd-base" inputmode="decimal" value="${s.base}"><div class="presets">${[0.5, 1].map((v) => `<button type="button" data-base="${v}">${v}%</button>`).join('')}</div></div>
          <div class="form-row"><label for="dd-r">Log a trade (result in R)</label><div class="inline"><input id="dd-r" inputmode="decimal" value="2"><button class="btn primary" type="button" data-add>${icon('plus')} Win</button><button class="btn ghost" type="button" data-loss>Loss −1R</button></div></div>
          <div class="inline"><button class="btn ghost small" type="button" data-undo ${s.trades.length ? '' : 'disabled'}>Undo last</button><button class="btn ghost small" type="button" data-clear ${s.trades.length ? '' : 'disabled'}>Clear</button></div>
        </section>
        <section class="panel result-panel">
          <p class="muted small">Risk on your next trade</p>
          <div class="big-num" data-testid="dd-next">${+L.nextRisk.toFixed(3)}%<small>${L.level === 1 ? 'Full size' : L.level === 0.5 ? 'Half size after a loss' : 'Quarter size until half the drawdown is recovered'}</small></div>
          <dl class="kv"><div><dt>Equity</dt><dd>${money(L.equity)}</dd></div><div><dt>Peak</dt><dd>${money(L.peak)}</dd></div><div><dt>Drawdown</dt><dd>${L.ddPct.toFixed(1)}%</dd></div></dl>
        </section>
      </div>
      ${L.rows.length ? `<section class="panel"><header class="panel-h"><h2>Equity</h2><span class="legend small"><i class="sw k-trade"></i>With the protocol <i class="sw dash"></i>Fixed ${s.base}%</span></header>
        <svg class="dd-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${path(fx)}" class="dd-fixed"/><polyline points="${path(eq)}" class="dd-prot"/></svg>
        <table class="tbl"><thead><tr><th>#</th><th>Result</th><th>Risk used</th><th>P&amp;L</th><th>Equity</th></tr></thead><tbody>
        ${L.rows.map((r, i) => `<tr><td class="num muted">${i + 1}</td><td class="num ${r.r >= 0 ? 't-bull' : 't-bear'}">${fmtR(r.r)}</td><td class="num">${+r.riskPct.toFixed(3)}%</td><td class="num">${r.pnl >= 0 ? '+' : '−'}${money(Math.abs(r.pnl))}</td><td class="num">${money(r.equity)}</td></tr>`).join('')}
        </tbody></table></section>` : '<section class="panel empty"><p class="muted">Log your trades in R. The tracker applies the protocol from episode 41: half size after a loss, a quarter after two, and full size again once you win back half of the drawdown.</p></section>'}`;
    const save = () => {
      saveT('drawdown', { ...s });
      render();
    };
    $('#dd-start', host).onchange = (e) => {
      const v = num(e.target);
      if (v > 0) s.start = v;
      save();
    };
    $('#dd-base', host).onchange = (e) => {
      const v = num(e.target);
      if (v > 0) s.base = v;
      save();
    };
    $$('[data-base]', host).forEach((b) => (b.onclick = () => {
      s.base = Number(b.dataset.base);
      save();
    }));
    $('[data-add]', host).onclick = () => {
      const v = num($('#dd-r', host));
      if (Number.isFinite(v)) {
        s.trades = [...s.trades, { r: Math.abs(v) }];
        save();
      }
    };
    $('[data-loss]', host).onclick = () => {
      s.trades = [...s.trades, { r: -1 }];
      save();
    };
    $('[data-undo]', host).onclick = () => {
      s.trades = s.trades.slice(0, -1);
      save();
    };
    $('[data-clear]', host).onclick = () => {
      if (confirm('Clear every logged trade?')) {
        s.trades = [];
        save();
      }
    };
  };
  render();
}

export { dur };
