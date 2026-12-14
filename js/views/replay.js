// Market replay: real Binance candles revealed bar by bar, TradingView-style. Pick a symbol and a day (or a guided
// mission), press play, mark the chart, place bracket orders and get every trade scored in R.
// Routes: #/replay/<symbol>/<startMs>[/<mission>] and #/replay/resume.

import * as P from '../progress.js';
import { $, $$, esc, icon, setChrome, view, fmtR, onLeave, toast, plural } from '../ui.js';
import { gainXp, badgeToasts } from '../specs.js';
import { sound } from '../fx.js';
import { SYMBOLS, symbolById, TFS, tfMin, Feed, Broker, keyLevels, defaultStop, dayVerdict, MISSIONS, missionById, nyAt, nyYmd, nyHm, randomDate } from '../replay.js';
import { createReplayChart } from '../rchart.js';
import { equityCurve, practice } from './practice.js';
import { themeToggle } from '../theme.js';
import { newsMissionById, releasesOn, randomNewsDay, KINDS } from '../news.js';

const SAVE_KEY = 'chartdojo.replay';
const MIN = 60000;
export function savedSession() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    return s && symbolById(s.symbol) && Number.isFinite(s.at) ? s : null;
  } catch {
    return null;
  }
}
const clearSaved = () => localStorage.removeItem(SAVE_KEY);

export const sessionHash = (symbol, date, hm, mission = '') => `#/replay/${symbol}/${nyAt(date, hm)}${mission ? `/${mission}` : ''}`;
/** Guided missions: the playlist missions and the News day missions. */
export const findMission = (id) => missionById(id) || newsMissionById(id) || null;
/** A random day for a mission: any weekday, or a day with that mission's kind of news release. */
export function missionHash(id, symbol = 'BTCUSDT') {
  const m = findMission(id);
  const sym = symbolById(symbol);
  return sessionHash(symbol, (m.kind && randomNewsDay(m.kind, sym)) || randomDate(sym), m.from, id);
}
export const dateLabel = (t, o = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) => new Date(`${nyYmd(t)}T12:00:00Z`).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });

export function replay(a, b, c) {
  if (a === 'resume') {
    const s = savedSession();
    if (!s) return location.replace('#/practice');
    return session(s.symbol, s.at, s.mission, s);
  }
  if (!a) return practice();
  return session(a, Number(b), c || '', null);
}

const JUMPS = [
  ['00:00', 'Midnight 00:00'],
  ['02:00', 'London 02:00'],
  ['08:30', 'NY 08:30'],
  ['09:30', 'NY open 09:30'],
  ['13:30', 'NY PM 13:30'],
  ['16:00', 'Close 16:00'],
];
const SPEEDS = [1, 2, 4, 8, 16];

function session(symbol, start, missionId, restore) {
  const sym = symbolById(symbol);
  if (!sym || !Number.isFinite(start)) return location.replace('#/practice');
  setChrome('focus');
  const M = findMission(missionId);
  const origin = restore?.origin || start;
  const ymd = nyYmd(origin);
  // scheduled US news on this day (CPI, PPI, NFP, FOMC): marked on the chart; a News mission pauses at each one
  const REL = releasesOn(ymd).map((r) => ({ ...r, t: nyAt(ymd, r.hm) }));
  const marks = REL.map((r) => ({ t: r.t, label: `${r.label} ${r.hm}`, color: r.impact === 'red' ? 'dn' : 'gold' }));
  const jumps = [...JUMPS.map(([v, l]) => {
    const r = REL.find((x) => x.hm === v && !x.follow);
    return [v, r ? `${l} · ${r.label}` : l];
  }), ...REL.filter((r) => !JUMPS.some(([v]) => v === r.hm)).map((r) => [r.hm, `${r.label} ${r.hm}`])].sort((a, b) => a[0].localeCompare(b[0]));
  const missionEnd = M ? nyAt(ymd, M.to) : null;
  const id = `r${origin}${sym.id}`;
  const st = {
    tf: restore?.tf || '5m',
    speed: restore?.speed || 4,
    playing: false,
    busy: false,
    draft: null,
    bias: restore?.bias || null,
    checks: restore?.checks || [],
    note: restore?.note || '',
    sessions: restore?.sessions ?? true,
    levels: restore?.levels ?? true,
    endWarned: false,
    gone: false,
    result: null,
  };
  const broker = new Broker(restore?.broker);
  const feed = new Feed(sym.id, start);
  const round = (p) => Number(p.toFixed(sym.dp));
  const fmtP = (p) => (Number.isFinite(p) ? p.toLocaleString('en-US', { minimumFractionDigits: sym.dp, maximumFractionDigits: sym.dp }) : '—');
  let timer = 0;

  view().innerHTML = `
    <div class="focus rp" data-testid="replay">
      <header class="f-top rp-top">
        <a class="f-close" href="#/practice" aria-label="Leave the replay">${icon('x')}</a>
        <div class="f-title"><span>${esc(sym.short)}/USDT · ${dateLabel(origin)}</span>${M ? ` <span class="tag accent">${esc(M.title)}</span>` : ''}${!M?.kind ? [...new Set(REL.map((r) => r.kind))].map((k) => ` <span class="imp imp-${KINDS[k].impact}">${esc(KINDS[k].name)}</span>`).join('') : ''}</div>
        <span class="f-hud">${themeToggle('sm')}<span id="rp-clock">--:--</span>&nbsp;NY · <b id="rp-r">0.0R</b></span>
      </header>
      <div class="rp-main">
        <div class="rp-left">
          <div class="rp-bar">
            <div class="seg small rp-tf" role="group" aria-label="Timeframe">${TFS.map(([tf]) => `<button type="button" data-tf="${tf}" class="${tf === st.tf ? 'on' : ''}">${tf === '1d' ? 'D' : tf}</button>`).join('')}</div>
            <div class="rp-tools" role="toolbar" aria-label="Drawing tools">
              ${[['cursor', 'cursor', 'Pointer (V)'], ['hline', 'hline', 'Horizontal line (H)'], ['trend', 'trendline', 'Trend line (T)'], ['rect', 'rect', 'Zone (R)'], ['fib', 'fib', 'OTE fib (F)']].map(([t, ic, l]) => `<button type="button" class="rp-tool ${t === 'cursor' ? 'on' : ''}" data-tool="${t}" title="${l}" aria-label="${l}">${icon(ic)}</button>`).join('')}
              <button type="button" class="rp-tool" data-act="del" title="Delete the selected drawing (Del)" aria-label="Delete the selected drawing" hidden>${icon('trash')}</button>
              <button type="button" class="rp-tool" data-act="clear" title="Clear all drawings" aria-label="Clear all drawings">${icon('eraser')}</button>
            </div>
            <div class="rp-toggles">
              <button type="button" class="rp-tog ${st.sessions ? 'on' : ''}" data-tog="sessions">Sessions</button>
              <button type="button" class="rp-tog ${st.levels ? 'on' : ''}" data-tog="levels">Levels</button>
            </div>
          </div>
          <div class="rp-chart chart-panel" id="rp-chart"><div class="rp-loading" id="rp-loading">${icon('replay')}<span>Loading real ${esc(sym.short)} data from Binance…</span></div></div>
          <div class="rp-ctrl">
            <button type="button" class="btn primary rp-play" data-act="play" disabled>${icon('play')}<span>Play</span></button>
            <button type="button" class="btn ghost" data-act="step" disabled title="One candle (→)">${icon('step')}<span>Step</span></button>
            <label class="rp-sel"><span class="sr">Speed</span><select id="rp-speed">${SPEEDS.map((s) => `<option value="${s}" ${s === st.speed ? 'selected' : ''}>${s} bar${s > 1 ? 's' : ''}/s</option>`).join('')}</select></label>
            <label class="rp-sel"><span class="sr">Jump to</span><select id="rp-jump"><option value="">Jump to…</option>${jumps.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>
            <span class="rp-time muted small" id="rp-time"></span>
          </div>
        </div>
        <aside class="rp-side" id="rp-side">
          ${M ? `<section class="panel rp-mission" id="rp-mission"></section>` : ''}
          <section class="panel rp-ticket" id="rp-ticket"></section>
          <section class="panel rp-pos" id="rp-pos" hidden></section>
          <section class="panel rp-trades" id="rp-trades"></section>
          <section class="panel rp-notes"><label class="h3" for="rp-note">Notes</label><textarea id="rp-note" rows="3" placeholder="What did you see? Bias, draw, the run, the shift…">${esc(st.note)}</textarea></section>
          <button type="button" class="btn ghost big rp-finish" data-act="finish" disabled>${icon('check')} Finish session</button>
          <p class="muted small rp-src">Real prices: Binance public market data (${esc(sym.id)}). Fills are simulated with no fees or slippage; when the stop and target fall inside the same minute, the stop counts.</p>
        </aside>
      </div>
      <div class="rp-overlay" id="rp-overlay" hidden></div>
    </div>`;

  const chart = createReplayChart($('#rp-chart'), {
    drawings: restore?.drawings || [],
    onDrawings: () => persist(),
    onSelect: (sel) => ($('[data-act=del]').hidden = !sel),
    onTool: (t) => $$('[data-tool]').forEach((b) => b.classList.toggle('on', b.dataset.tool === t)),
    onLine: lineDrag,
  });

  // --------------------------------------------------------------------------------------- rendering
  function lines() {
    const out = st.levels ? keyLevels(feed) : [];
    const o = broker.pos || broker.order;
    if (o) {
      const entry = broker.pos ? o.entry : o.price;
      out.push({ kind: broker.pos ? 'entry' : 'limit', p: entry, label: broker.pos ? `${o.side} entry` : `${o.side} limit`, color: 'blue', drag: !broker.pos, dash: !broker.pos });
      out.push({ kind: 'sl', p: o.sl, label: 'stop', color: 'dn', drag: true });
      if (o.tp != null) out.push({ kind: 'tp', p: o.tp, label: 'target', color: 'up', drag: true });
    } else if (st.draft) {
      const d = st.draft;
      if (d.type === 'limit') out.push({ kind: 'd-entry', p: d.price, label: `${d.side} limit`, color: 'blue', drag: true, dash: true });
      out.push({ kind: 'd-sl', p: d.sl, label: 'stop', color: 'dn', drag: true, dash: true });
      if (Number.isFinite(d.tp)) out.push({ kind: 'd-tp', p: d.tp, label: 'target', color: 'up', drag: true, dash: true });
    }
    return out;
  }

  function render() {
    if (st.gone) return;
    chart.set({ sessions: st.sessions, dp: sym.dp, title: `${sym.short}USDT · ${st.tf === '1d' ? 'D' : st.tf}`, lines: lines(), marks });
    chart.setBars(feed.bars(st.tf), tfMin(st.tf));
    const t = feed.time;
    $('#rp-clock').textContent = nyHm(t);
    $('#rp-time').textContent = `${dateLabel(t, { weekday: 'short', day: 'numeric', month: 'short' })} · ${nyHm(t)} New York`;
    const s = broker.stats();
    const live = broker.pos ? broker.openR(feed.price) : 0;
    const r = s.totalR + live;
    const rb = $('#rp-r');
    rb.textContent = fmtR(r);
    rb.className = r > 0 ? 't-bull' : r < 0 ? 't-bear' : '';
    renderPos();
    newsStatus();
    if (st.draft && st.draft.type === 'market') ticketInfo();
    $('.rp-play').innerHTML = st.playing ? `${icon('pause')}<span>Pause</span>` : `${icon('play')}<span>Play</span>`;
  }

  function renderMission() {
    const el = $('#rp-mission');
    if (!el || !M) return;
    const biasHtml = M.askBias
      ? st.bias
        ? `<p class="rp-bias">Your call: <span class="tag ${st.bias === 'bullish' ? 'ok' : st.bias === 'bearish' ? 'bad' : ''}">${st.bias}</span></p>`
        : `<div class="rp-ask"><p><b>Call the bias first.</b> Read the daily and 4h, then commit before the day prints.</p><div class="rp-ask-btns">${['bullish', 'bearish', 'neutral'].map((b) => `<button type="button" class="btn ghost small" data-bias="${b}">${b[0].toUpperCase() + b.slice(1)}</button>`).join('')}</div></div>`
      : '';
    const relHtml = M.kind && REL.length
      ? `<ul class="rp-news" data-testid="news-releases">${REL.map((r, k) => `<li><span class="imp imp-${r.impact}">${esc(KINDS[r.kind].name)}</span><span><b>${r.hm}</b> ${esc(r.follow ? 'Press conference' : KINDS[r.kind].long)}</span><span class="muted small" data-rel="${k}"></span></li>`).join('')}</ul>`
      : '';
    el.innerHTML = `<div class="panel-h"><h2 class="h3">${icon(M.icon)} ${esc(M.title)}</h2><span class="muted small">${M.from}–${M.to} NY</span></div>
      ${relHtml}<p class="muted small">${esc(M.desc)}</p>${biasHtml}
      ${M.study ? `<p class="rp-study small">${icon('eye')} <span><b>Study day.</b> ICT's advice while you're learning: watch it, don't trade it. Mark what you see; any trade here is practice only.</span></p>` : ''}
      <ul class="rp-checks">${M.checklist.map((c, k) => `<li><label><input type="checkbox" data-check="${k}" ${st.checks.includes(k) ? 'checked' : ''}><span>${esc(c)}</span></label></li>`).join('')}</ul>
      ${M.maxTrades ? `<p class="muted small">${icon('shield')} One trade allowed this session.</p>` : ''}`;
    $$('[data-bias]', el).forEach((b) => (b.onclick = () => {
      st.bias = b.dataset.bias;
      renderMission();
      controls();
      persist();
    }));
    $$('[data-check]', el).forEach((c) => (c.onchange = () => {
      const k = Number(c.dataset.check);
      st.checks = c.checked ? [...new Set([...st.checks, k])] : st.checks.filter((x) => x !== k);
      persist();
    }));
  }

  /** 'in 42 min' / 'out' next to each release in the mission panel. */
  function newsStatus() {
    if (!M?.kind) return;
    for (const [k, r] of REL.entries()) {
      const el = $(`[data-rel="${k}"]`);
      if (!el) continue;
      const m = Math.round((r.t - feed.time) / MIN);
      el.textContent = m > 0 ? `in ${m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m} min`}` : m === 0 ? 'now' : 'out';
    }
  }

  const locked = () => M?.askBias && !st.bias;
  const tradesLeft = () => (M?.maxTrades ? M.maxTrades - broker.trades.length - (broker.pos ? 1 : 0) : Infinity);

  function controls() {
    const off = locked() || !feed.m1.length;
    $('[data-act=play]').disabled = off;
    $('[data-act=step]').disabled = off;
    $('[data-act=finish]').disabled = !feed.m1.length;
    renderTicket();
  }

  function renderTicket() {
    const el = $('#rp-ticket');
    const busy = broker.pos || broker.order;
    if (!st.draft) {
      const left = tradesLeft();
      el.innerHTML = `<div class="panel-h"><h2 class="h3">Order ticket</h2><span class="muted small">${busy ? 'one at a time' : left <= 0 ? 'no trades left' : 'bracket order'}</span></div>
        <div class="tk-side">
          <button type="button" class="opt long" data-side="long" ${busy || left <= 0 || locked() ? 'disabled' : ''}>${icon('trend')} Buy / Long</button>
          <button type="button" class="opt short" data-side="short" ${busy || left <= 0 || locked() ? 'disabled' : ''}>${icon('drop')} Sell / Short</button>
        </div>
        <p class="muted small">Pick a side: a stop goes beyond the last swing and a 2R target is filled in. Drag the lines on the chart to adjust.</p>`;
      $$('[data-side]', el).forEach((b) => (b.onclick = () => openDraft(b.dataset.side)));
      return;
    }
    const d = st.draft;
    el.innerHTML = `<div class="panel-h"><h2 class="h3">${d.side === 'long' ? 'Buy / Long' : 'Sell / Short'}</h2><button type="button" class="link" data-act="cancel-draft">Cancel</button></div>
      <div class="seg small rp-type"><button type="button" data-type="market" class="${d.type === 'market' ? 'on' : ''}">Market</button><button type="button" data-type="limit" class="${d.type === 'limit' ? 'on' : ''}">Limit</button></div>
      <div class="form">
        <div class="form-row" ${d.type === 'market' ? 'hidden' : ''}><label for="tk-price">Limit price</label><input id="tk-price" type="number" inputmode="decimal" step="any" value="${d.price}"></div>
        <div class="form-row"><label for="tk-sl">Stop loss</label><input id="tk-sl" type="number" inputmode="decimal" step="any" value="${d.sl}"></div>
        <div class="form-row"><label for="tk-tp">Take profit <span class="muted">(optional)</span></label><input id="tk-tp" type="number" inputmode="decimal" step="any" value="${Number.isFinite(d.tp) ? d.tp : ''}"></div>
      </div>
      <p class="rp-rr small" id="tk-info"></p>
      <p class="small t-bear" id="tk-err"></p>
      <button type="button" class="btn primary big rp-place" data-act="place">Place ${d.side === 'long' ? 'buy' : 'sell'} ${d.type === 'market' ? 'at market' : 'limit'}</button>`;
    $('[data-act=cancel-draft]', el).onclick = () => {
      st.draft = null;
      renderTicket();
      render();
    };
    $$('[data-type]', el).forEach((b) => (b.onclick = () => {
      d.type = b.dataset.type;
      if (d.type === 'limit' && !Number.isFinite(d.price)) d.price = round(feed.price);
      renderTicket();
      render();
    }));
    const num = (v) => (v === '' ? NaN : Number(v));
    $('#tk-price', el).oninput = (e) => {
      d.price = num(e.target.value);
      ticketInfo();
      render();
    };
    $('#tk-sl', el).oninput = (e) => {
      d.sl = num(e.target.value);
      ticketInfo();
      render();
    };
    $('#tk-tp', el).oninput = (e) => {
      d.tp = num(e.target.value);
      ticketInfo();
      render();
    };
    $('[data-act=place]', el).onclick = place;
    ticketInfo();
  }

  function ticketInfo() {
    const d = st.draft;
    const el = $('#tk-info');
    if (!d || !el) return;
    const entry = d.type === 'market' ? feed.price : d.price;
    const risk = Math.abs(entry - d.sl);
    const rr = Number.isFinite(d.tp) && risk > 0 ? Math.abs(d.tp - entry) / risk : null;
    el.innerHTML = `Entry ${fmtP(entry)}${d.type === 'market' ? ' (market)' : ''} · risk ${fmtP(risk)} (${((risk / entry) * 100).toFixed(2)}%)${rr != null ? ` · reward <b>${rr.toFixed(1)}R</b>` : ''}`;
    $('#tk-err').textContent = Broker.check({ side: d.side, entry, sl: d.sl, tp: Number.isFinite(d.tp) ? d.tp : null });
  }

  function openDraft(side) {
    const entry = round(feed.price);
    const sl = round(defaultStop(feed.bars(st.tf), side));
    const tp = round(entry + (entry - sl) * 2);
    st.draft = { side, type: 'market', price: entry, sl, tp };
    renderTicket();
    render();
  }

  function place() {
    const d = st.draft;
    const err = broker.place({ side: d.side, type: d.type, price: d.price, sl: d.sl, tp: Number.isFinite(d.tp) ? d.tp : null }, feed.time, feed.price);
    if (err) {
      $('#tk-err').textContent = err;
      return;
    }
    sound('tap');
    st.draft = null;
    toast(`${icon(d.side === 'long' ? 'trend' : 'drop')}<span>${broker.pos ? `${d.side === 'long' ? 'Bought' : 'Sold'} at ${fmtP(broker.pos.entry)}` : `Limit ${d.side} at ${fmtP(d.price)} working`}</span>`);
    renderTicket();
    render();
    persist();
  }

  function renderPos() {
    const el = $('#rp-pos');
    const p = broker.pos;
    const o = broker.order;
    if (!p && !o) {
      if (!el.hidden) el.hidden = true;
      return;
    }
    el.hidden = false;
    if (p) {
      const r = broker.openR(feed.price);
      el.innerHTML = `<div class="panel-h"><h2 class="h3">Open ${p.side}</h2><b class="rp-live ${r > 0 ? 't-bull' : r < 0 ? 't-bear' : ''}">${fmtR(r)}</b></div>
        <dl class="kv"><div><dt>Entry</dt><dd>${fmtP(p.entry)}</dd></div><div><dt>Stop</dt><dd>${fmtP(p.sl)}</dd></div><div><dt>Target</dt><dd>${p.tp != null ? fmtP(p.tp) : '—'}</dd></div><div><dt>Opened</dt><dd>${nyHm(p.t)} NY</dd></div></dl>
        <div class="rp-pos-btns"><button type="button" class="btn ghost small" data-act="be" ${p.sl === p.entry ? 'disabled' : ''}>Stop to breakeven</button><button type="button" class="btn ghost small" data-act="close">Close at market</button></div>`;
      $('[data-act=be]', el).onclick = () => {
        const err = broker.modify({ sl: p.entry }, feed.price);
        if (err) toast(`${icon('x')}<span>${esc(err)}</span>`);
        render();
        persist();
      };
      $('[data-act=close]', el).onclick = () => {
        const tr = broker.close(feed.price, feed.time, 'manual');
        closed([tr]);
      };
    } else {
      el.innerHTML = `<div class="panel-h"><h2 class="h3">Working ${o.side} limit</h2><button type="button" class="link" data-act="cancel">Cancel</button></div>
        <dl class="kv"><div><dt>Limit</dt><dd>${fmtP(o.price)}</dd></div><div><dt>Stop</dt><dd>${fmtP(o.sl)}</dd></div><div><dt>Target</dt><dd>${o.tp != null ? fmtP(o.tp) : '—'}</dd></div></dl>`;
      $('[data-act=cancel]', el).onclick = () => {
        broker.cancel();
        renderTicket();
        render();
        persist();
      };
    }
  }

  function renderTrades() {
    const el = $('#rp-trades');
    const s = broker.stats();
    el.innerHTML = `<div class="panel-h"><h2 class="h3">Trades</h2><span class="muted small">${s.n ? `${plural(s.n, 'trade')} · ${Math.round(s.winRate * 100)}% wins · ${fmtR(s.totalR)}` : 'none yet'}</span></div>
      ${s.n ? `<div class="rp-tlist">${broker.trades.map((t) => `<div class="rp-trow"><span class="tag ${t.side === 'long' ? 'ok' : 'bad'}">${t.side}</span><span class="small">${nyHm(t.openT)}→${nyHm(t.closeT)} · ${t.why}</span><b class="${t.r > 0 ? 't-bull' : t.r < 0 ? 't-bear' : ''}">${fmtR(t.r)}</b></div>`).join('')}</div>` : '<p class="muted small">Closed trades show here with their result in R.</p>'}`;
  }

  // ------------------------------------------------------------------------------------- interaction
  function lineDrag(line, done) {
    const p = round(line.p);
    if (st.draft && line.kind.startsWith('d-')) {
      const k = { 'd-entry': 'price', 'd-sl': 'sl', 'd-tp': 'tp' }[line.kind];
      st.draft[k] = p;
      const inp = $({ price: '#tk-price', sl: '#tk-sl', tp: '#tk-tp' }[k]);
      if (inp) inp.value = p;
      ticketInfo();
      if (done) render();
      return;
    }
    if (!done) return;
    let err = '';
    if (line.kind === 'limit') {
      const o = broker.order;
      const tmp = { side: o.side, entry: p, sl: o.sl, tp: o.tp };
      err = Broker.check(tmp);
      if (!err) o.price = p;
    } else if (line.kind === 'sl') err = broker.modify({ sl: p }, feed.price);
    else if (line.kind === 'tp') err = broker.modify({ tp: p }, feed.price);
    if (err) toast(`${icon('x')}<span>${esc(err)}</span>`);
    render();
    persist();
  }

  function closed(trades) {
    for (const tr of trades) {
      if (!tr) continue;
      sound(tr.r > 0 ? 'good' : 'bad');
      toast(`${icon(tr.r > 0 ? 'check' : 'x')}<span>${tr.why === 'target' ? 'Target hit' : tr.why === 'stop' ? 'Stopped out' : tr.why === 'breakeven' ? 'Out at breakeven' : 'Closed'} · <b>${fmtR(tr.r)}</b></span>`);
    }
    renderTicket();
    renderTrades();
    render();
    persist();
  }

  async function advance(fn) {
    if (st.busy || st.gone) return 0;
    st.busy = true;
    const before = feed.time;
    const out = [];
    let n = 0;
    try {
      n = await fn((b) => {
        const tr = broker.onBar(b);
        if (tr) out.push(tr);
      });
    } catch (err) {
      pause();
      toast(`${icon('x')}<span>Could not load more data. Check the connection.</span>`);
    }
    st.busy = false;
    if (st.gone) return n;
    if (out.length) closed(out);
    else render();
    const hit = REL.filter((r) => before < r.t && feed.time >= r.t);
    if (hit.length && M?.kind) {
      const r = hit[hit.length - 1];
      if (st.playing) pause();
      toast(`${icon('bolt')}<span><b>${r.hm} · ${esc(r.label)}</b> ${r.follow ? 'starts now.' : 'is out.'} ${feed.time === r.t ? 'Paused: watch the reaction bar by bar.' : ''}</span>`);
    }
    if (missionEnd && !st.endWarned && feed.time >= missionEnd) {
      st.endWarned = true;
      pause();
      toast(`${icon('clock')}<span>${esc(M.title)} window is over. Finish when you are ready.</span>`);
    }
    if (feed.ended) {
      pause();
      toast(`${icon('pause')}<span>That is the most recent data available.</span>`);
    }
    persistSoon();
    return n;
  }

  const stepOnce = () => advance((cb) => feed.stepBar(st.tf, cb));
  function loop() {
    clearTimeout(timer);
    if (!st.playing || st.gone) return;
    stepOnce().then(() => {
      if (st.playing && !st.gone) timer = setTimeout(loop, 1000 / st.speed);
    });
  }
  function play() {
    if (locked()) return;
    st.playing = true;
    render();
    loop();
  }
  function pause() {
    st.playing = false;
    clearTimeout(timer);
    if (!st.gone) render();
  }

  function nextAt(hm) {
    let t = nyAt(nyYmd(feed.time), hm);
    if (t <= feed.time) t = nyAt(nyYmd(feed.time + 86400000), hm);
    return t;
  }

  // ------------------------------------------------------------------------------------- persistence
  function snapshot() {
    return { symbol: sym.id, origin, at: feed.time, mission: M?.id || '', tf: st.tf, speed: st.speed, drawings: chart.S.drawings, broker: broker.toJSON(), bias: st.bias, checks: st.checks, note: st.note, sessions: st.sessions, levels: st.levels, savedAt: Date.now() };
  }
  function persist() {
    if (!feed.m1.length || st.gone) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot()));
    } catch {
      /* storage full: the session still runs */
    }
  }
  let saveT = 0;
  function persistSoon() {
    clearTimeout(saveT);
    saveT = setTimeout(persist, 800);
  }

  // ----------------------------------------------------------------------------------------- results
  async function finish() {
    pause();
    if (broker.pos) {
      if (!confirm('Close the open trade at the current price and finish?')) return;
      broker.close(feed.price, feed.time, 'manual');
    }
    broker.cancel();
    const s = broker.stats();
    let verdict = null;
    if (M?.askBias && st.bias) {
      const a = nyAt(ymd, '00:00');
      const b = nyAt(ymd, '16:00');
      try {
        await feed.peek(b);
        const bars = feed.m1.filter((x) => x.t >= a && x.t + MIN <= b);
        if (bars.length > 600) verdict = dayVerdict(bars);
      } catch {
        verdict = null;
      }
    }
    const first = !P.get().replays?.[id];
    P.recordReplay(id, { symbol: sym.id, origin, end: feed.time, mission: M?.id || '', trades: broker.trades, r: s.totalR, n: s.n, bias: st.bias, verdict, checks: st.checks.length });
    if (first) gainXp(Math.min(40, 15 + 5 * s.n));
    badgeToasts();
    sound('win');
    st.result = { s, verdict };
    persist();
    showResult();
  }

  function showResult() {
    const { s, verdict } = st.result;
    const ov = $('#rp-overlay');
    const biasLine = M?.askBias && st.bias
      ? verdict
        ? `<p class="rp-verdict ${verdict === st.bias ? 't-bull' : 't-bear'}">${icon(verdict === st.bias ? 'check' : 'x')} You called <b>${st.bias}</b>; 00:00→16:00 New York was <b>${verdict}</b>.</p>`
        : '<p class="muted small">The day is not complete in the data yet, so the bias call could not be judged.</p>'
      : '';
    ov.hidden = false;
    ov.innerHTML = `<div class="result-card rp-result" role="dialog" aria-label="Session results">
      <h1>${s.n ? `${fmtR(s.totalR)} on ${plural(s.n, 'trade')}` : 'No trades taken'}</h1>
      <p class="muted">${esc(sym.short)}/USDT · ${dateLabel(origin)}${M ? ` · ${esc(M.title)}` : ''}</p>
      ${s.n ? equityCurve(s.equity) : ''}
      <div class="result-stats">
        <div><b>${s.winRate == null ? '—' : `${Math.round(s.winRate * 100)}%`}</b><span>win rate</span></div>
        <div><b>${s.avgR == null ? '—' : fmtR(s.avgR)}</b><span>average</span></div>
        <div><b>${M ? `${st.checks.length}/${M.checklist.length}` : s.best == null ? '—' : fmtR(s.best)}</b><span>${M ? 'checklist' : 'best trade'}</span></div>
      </div>
      ${biasLine}
      ${!s.n && M?.maxTrades ? '<p class="muted small">No A+ setup, no trade. That is a valid, professional result.</p>' : ''}
      ${!s.n && M?.study ? `<p class="muted small">No trades on ${M.kind === 'FOMC' ? 'an FOMC' : 'an NFP'} day: that is what ICT recommends while you are learning. Your notes are the result.</p>` : ''}
      <p class="muted small">Judge the process: was every trade on your checklist? One session of R says little.</p>
      <div class="result-actions">
        <button type="button" class="btn primary big" data-act="save">${icon('journal')} Save to journal</button>
        <button type="button" class="btn ghost big" data-act="keep">${icon('play')} Keep replaying</button>
        <div class="rp-res-row"><a class="btn ghost" href="#/practice" data-act="done">Done</a><button type="button" class="btn ghost" data-act="new">${icon('replay')} New random day</button></div>
      </div>
    </div>`;
    $('[data-act=keep]', ov).onclick = () => {
      ov.hidden = true;
    };
    $('[data-act=done]', ov).onclick = () => clearSaved();
    $('[data-act=new]', ov).onclick = () => {
      clearSaved();
      location.hash = M ? missionHash(M.id, sym.id) : sessionHash(sym.id, randomDate(sym), nyHm(origin));
    };
    $('[data-act=save]', ov).onclick = (e) => {
      const t0 = broker.trades[0];
      const entry = {
        date: ymd,
        instrument: `${sym.short}USDT`,
        source: 'replay',
        side: t0 ? t0.side : 'none',
        entry: t0 ? String(t0.entry) : '',
        stop: t0 ? String(t0.sl) : '',
        targets: t0 && t0.tp != null ? String(t0.tp) : '',
        r: s.n ? s.totalR : null,
        bias: st.bias || '',
        window: M ? M.title : 'Market replay',
        note: [st.note.trim(), broker.trades.length > 1 ? `Trades: ${broker.trades.map((t) => `${t.side} ${nyHm(t.openT)} ${fmtR(t.r)}`).join(', ')}` : ''].filter(Boolean).join('\n\n'),
        replay: { symbol: sym.id, origin, mission: M?.id || '' },
      };
      const jid = P.saveJournal(entry);
      badgeToasts();
      e.currentTarget.outerHTML = `<a class="btn ghost big" href="#/journal/${jid}">${icon('journal')} Saved · open entry</a>`;
      toast(`${icon('journal')}<span>Saved to the journal</span>`);
    };
  }

  // ---------------------------------------------------------------------------------------- wire up
  $$('[data-tf]').forEach((b) => (b.onclick = () => {
    st.tf = b.dataset.tf;
    $$('[data-tf]').forEach((x) => x.classList.toggle('on', x === b));
    render();
    persist();
  }));
  $$('[data-tool]').forEach((b) => (b.onclick = () => chart.setTool(b.dataset.tool)));
  $('[data-act=del]').onclick = () => chart.deleteSelected() && ($('[data-act=del]').hidden = true);
  $('[data-act=clear]').onclick = () => {
    if (chart.S.drawings.length && confirm('Clear every drawing?')) chart.clearDrawings();
  };
  $$('[data-tog]').forEach((b) => (b.onclick = () => {
    st[b.dataset.tog] = !st[b.dataset.tog];
    b.classList.toggle('on', st[b.dataset.tog]);
    render();
    persist();
  }));
  $('[data-act=play]').onclick = () => (st.playing ? pause() : play());
  $('[data-act=step]').onclick = () => {
    pause();
    stepOnce();
  };
  $('#rp-speed').onchange = (e) => {
    st.speed = Number(e.target.value);
    persist();
  };
  $('#rp-jump').onchange = async (e) => {
    const v = e.target.value;
    e.target.value = '';
    if (!v || locked()) return;
    pause();
    $('#rp-jump').disabled = true;
    await advance((cb) => feed.stepTo(nextAt(v), cb));
    $('#rp-jump').disabled = false;
  };
  $('#rp-note').oninput = (e) => {
    st.note = e.target.value;
    persistSoon();
  };
  $('[data-act=finish]').onclick = finish;

  const onKey = (e) => {
    if (e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey || !$('#rp-overlay')?.hidden) return;
    const k = e.key;
    if (k === ' ') {
      e.preventDefault();
      if (!locked()) st.playing ? pause() : play();
    } else if (k === 'ArrowRight') {
      e.preventDefault();
      if (!locked()) {
        pause();
        stepOnce();
      }
    } else if (k === 'Escape') {
      chart.cancel();
      $('[data-act=del]').hidden = true;
    } else if (k === 'Delete' || k === 'Backspace') {
      if (chart.deleteSelected()) $('[data-act=del]').hidden = true;
    } else {
      const t = { v: 'cursor', h: 'hline', t: 'trend', r: 'rect', f: 'fib' }[k.toLowerCase()];
      if (t) chart.setTool(t);
    }
  };
  document.addEventListener('keydown', onKey);

  onLeave(() => {
    persist();
    st.gone = true;
    clearTimeout(timer);
    clearTimeout(saveT);
    document.removeEventListener('keydown', onKey);
    chart.destroy();
  });

  window.dojo._replay = { feed, broker, chart, st, sym, M, REL, step: stepOnce, finish, render, place, openDraft, lines };

  renderMission();
  renderTicket();
  renderTrades();
  feed
    .load()
    .then(() => {
      if (st.gone) return;
      $('#rp-loading')?.remove();
      controls();
      render();
      persist();
      window.dojo._replay.ready = true;
    })
    .catch((err) => {
      if (st.gone) return;
      $('#rp-loading').innerHTML = `${icon('x')}<span>Could not load ${esc(sym.short)} data${navigator.onLine === false ? ' — you are offline' : ''}. Market replay needs a connection to Binance's public data.</span><button type="button" class="btn ghost small" data-act="retry">Try again</button>`;
      $('[data-act=retry]').onclick = () => window.dispatchEvent(new HashChangeEvent('hashchange'));
      window.dojo._replay.error = String(err);
    });
}

export { SYMBOLS, MISSIONS };
