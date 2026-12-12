// Trade the Day: pre-market plan → candle-by-candle session in New York time → order ticket → graded review
// → journal draft. Routes: #/day (a random day), #/day/<seed>, #/day/<template-id> (study one template).

import { drawChart } from '../chart.js';
import * as P from '../progress.js';
import { $, $$, esc, icon, view, setChrome, onLeave, ring, toast, fmtR, srcChip } from '../ui.js';
import { dayGen, barsAt, timesFor, clock, minuteOf, MINUTES, Ticket, grade, tradeTimes, TEMPLATE_IDS } from '../daygen.js';
import { resample } from '../market.js';
import { rnd, gainXp, badgeToasts } from '../specs.js';

const BIAS = [['bull', 'Bullish', 'trend'], ['bear', 'Bearish', 'drop'], ['neutral', 'Neutral: a range day', 'layers']];
const DRAW = [['up', 'Buy-side above (old highs, previous-day high)'], ['down', 'Sell-side below (old lows, previous-day low)'], ['mid', 'Inside the range: no clear draw']];
const WINDOW = [['london', 'London killzone · 02:00–05:00'], ['am', 'NY AM · 08:30–11:00'], ['pm', 'NY PM · 13:30–16:00'], ['none', 'Stand aside today']];
const SPEEDS = [1, 4, 15];
const VIEW = { 1: { n: 75, slots: 90 }, 5: { n: 72, slots: 84 }, 15: { n: 88, slots: 88 } };
const SESSIONS = [['02:00', '05:00', 'London'], ['08:30', '11:00', 'NY AM'], ['12:00', '13:00', 'lunch'], ['13:30', '16:00', 'NY PM']];

export function day(arg = '', arg2 = '') {
  setChrome('focus');
  const tplArg = TEMPLATE_IDS.includes(arg) ? arg : null;
  const seed = /^\d+$/.test(arg) ? Number(arg) : /^\d+$/.test(arg2) ? Number(arg2) : rnd();
  const D = dayGen(seed, tplArg);
  const inst = D.inst;
  const unitsOf = (s) => {
    const v = parseFloat(String(s).replace(/,/g, ''));
    return Number.isFinite(v) ? (v - inst.base) / inst.scale : null;
  };
  const priceOf = (u) => (u == null ? '' : inst.fmt(u));
  const st = {
    phase: 'pre',
    plan: { bias: null, draw: null, window: null },
    m: minuteOf(D.start),
    tf: 15,
    speed: 4,
    playing: false,
    side: null,
    type: 'limit',
    f: { entry: null, stop: null, t1: null, t2: null, t3: null },
    field: 'entry',
    ticket: null,
    marks: {},
    events: [],
  };
  let timer = null;
  const host = view();
  const stop = () => {
    clearInterval(timer);
    timer = null;
    st.playing = false;
  };
  onLeave(stop);

  // ---------------------------------------------------------------------------------------- pre-market
  function pre() {
    const h1 = resample(D.m1.slice(0, minuteOf(D.start)), 60);
    const lv = levelAnn(0, 60); // only what is known at the pre-market time
    host.innerHTML = `
      <div class="focus day">
        ${top('Pre-market', `${D.start} New York`)}
        <div class="f-body">
          <div class="day-intro">
            <p class="eyebrow">${esc(D.weekday)} · ${esc(inst.long)} · simulated</p>
            <h1 class="display">Plan the session</h1>
            <p class="lede">Read the daily chart and the overnight hours, check the calendar, then commit to a bias, a draw and a window before the first candle prints.</p>
          </div>
          <div class="day-pre">
            <div class="day-charts">
              <section class="panel"><div class="panel-h"><h2 class="h3">Daily</h2><span class="muted small">last 20 sessions</span></div><div class="chart-panel" id="ch-d"></div></section>
              <section class="panel"><div class="panel-h"><h2 class="h3">1 hour</h2><span class="muted small">18:00 to ${D.start}</span></div><div class="chart-panel" id="ch-h"></div></section>
            </div>
            <div class="day-plan">
              <section class="panel"><div class="panel-h"><h2 class="h3">Economic calendar</h2><span class="muted small">New York time</span></div>
                <div class="q-context cal-card">${D.news.length ? D.news.map((n) => `<div class="cal"><span class="cal-t">${n.t}</span><span class="imp imp-${n.imp}">${{ red: 'High', orange: 'Medium', yellow: 'Low' }[n.imp]}</span><span>${esc(n.ev)}</span></div>`).join('') : '<p class="muted small" style="margin:0">No scheduled news.</p>'}</div>
                ${D.weekday === 'Friday' ? `<p class="small muted">It is Friday. This week has already been ${D.mirror ? 'bullish' : 'bearish'} and reached its draw.</p>` : ''}
              </section>
              ${choice('bias', 'Daily bias', BIAS)}
              ${choice('draw', 'Draw on liquidity', DRAW)}
              ${choice('window', 'Window', WINDOW)}
            </div>
          </div>
        </div>
        <footer class="f-foot"><div class="f-actions"><span class="muted small">Your plan is graded at the end, along with the trade.</span><button class="btn primary" type="button" data-act="start" disabled>Start the session ${icon('play')}</button></div></footer>
      </div>`;
    drawChart($('#ch-d'), { candles: D.daily, inst: { ...inst, tf: 'Daily' }, ann: [hl(D.lv.pdh, 'previous-day high', 'muted'), hl(D.lv.pdl, 'previous-day low', 'muted'), ...weekly()], levels: weekly().map((a) => a.p), height: 230 });
    drawChart($('#ch-h'), { candles: h1, inst: { ...inst, tf: '1H' }, times: timesFor(h1.length, 60), ann: [...lv, ...weekly()], height: 230, xSlots: Math.max(h1.length, 8) });
    $$('[data-pick]').forEach((b) => {
      b.onclick = () => {
        const [k, v] = b.dataset.pick.split(':');
        st.plan[k] = v;
        $$(`[data-pick^="${k}:"]`).forEach((x) => x.classList.toggle('is-selected', x === b));
        $('[data-act=start]').disabled = !(st.plan.bias && st.plan.draw && st.plan.window);
      };
    });
    $('[data-act=start]').onclick = () => {
      st.phase = 'live';
      live();
    };
  }
  const choice = (k, title, list) => `<section class="panel day-choice"><h2 class="h3">${title}</h2><div class="q-options">${list.map(([v, label, ic]) => `<button type="button" class="opt" data-pick="${k}:${v}">${ic ? icon(ic) : ''}<span class="opt-t">${esc(label)}</span></button>`).join('')}</div></section>`;
  /** Wider viewBox on wide screens so labels stay readable instead of scaling up with the chart. */
  const size = (el, h) => {
    const w = el ? el.clientWidth : 400;
    const W = w > 640 ? Math.min(720, Math.round(w * 0.72)) : 400;
    return { width: W, height: Math.round((h * W) / 400 / (W > 400 ? 1.25 : 1)) };
  };
  const hl = (p, label, color, extra = {}) => ({ t: 'hline', p, label, color, ...extra });
  const weekly = () => D.levels.filter((x) => x.weekly).map((x) => hl(x.p, x.label, 'violet'));

  // --------------------------------------------------------------------------------------------- live
  function live() {
    host.innerHTML = `
      <div class="focus day">
        ${top('Session', '')}
        <div class="f-body day-body">
          <div class="day-live">
            <div class="day-main">
              <div class="day-bar">
                <div class="seg small" role="tablist" aria-label="Timeframe">${[15, 5, 1].map((t) => `<button type="button" data-tf="${t}" class="${t === st.tf ? 'on' : ''}">${t}m</button>`).join('')}</div>
                <div class="day-ctl">
                  <button class="btn ghost small" type="button" data-act="play" aria-label="Play">${icon('play')}</button>
                  <button class="btn ghost small" type="button" data-step="1">+1m</button>
                  <button class="btn ghost small" type="button" data-step="5">+5m</button>
                  <button class="btn ghost small" type="button" data-step="15">+15m</button>
                  <button class="btn ghost small" type="button" data-act="speed" title="Playback speed"></button>
                </div>
              </div>
              <div class="chart-panel day-chart" id="ch-live"></div>
              <div class="day-marks"><span class="muted small">Mark at the current time:</span>${[['run', 'Liquidity run'], ['mss', 'MSS'], ['fvg', 'FVG']].map(([k, l]) => `<button type="button" class="tag" data-mark="${k}">${l}<b data-mt="${k}"></b></button>`).join('')}</div>
              <p class="muted small day-tip">Tap the chart to set the highlighted price. Checklist: liquidity run → displacement through the short-term swing → FVG in the right half of the leg.</p>
            </div>
            <aside class="day-side" id="ticket"></aside>
          </div>
        </div>
        <footer class="f-foot"><div class="f-actions"><span class="muted small" id="day-status"></span><button class="btn primary" type="button" data-act="finish">Finish the day ${icon('ff')}</button></div></footer>
      </div>`;
    $$('[data-tf]').forEach((b) => {
      b.onclick = () => {
        st.tf = Number(b.dataset.tf);
        $$('[data-tf]').forEach((x) => x.classList.toggle('on', x === b));
        render();
      };
    });
    $('[data-act=play]').onclick = () => (st.playing ? pause() : play());
    $('[data-act=speed]').onclick = () => {
      st.speed = SPEEDS[(SPEEDS.indexOf(st.speed) + 1) % SPEEDS.length];
      ctl();
    };
    $$('[data-step]').forEach((b) => (b.onclick = () => advance(Number(b.dataset.step))));
    $$('[data-mark]').forEach((b) => {
      b.onclick = () => {
        st.marks[b.dataset.mark] = st.m;
        $(`[data-mt=${b.dataset.mark}]`).textContent = ` · ${clock(st.m)}`;
        render();
      };
    });
    $('[data-act=finish]').onclick = () => finish();
    ticketUI();
    ctl();
    render();
  }

  function ctl() {
    const pb = $('[data-act=play]');
    if (!pb) return;
    pb.innerHTML = st.playing ? icon('pause') : icon('play');
    pb.setAttribute('aria-label', st.playing ? 'Pause' : 'Play');
    $('[data-act=speed]').textContent = `${st.speed}×`;
  }
  function play() {
    if (st.m >= MINUTES) return;
    st.playing = true;
    clearInterval(timer);
    timer = setInterval(() => advance(st.speed), 250);
    ctl();
  }
  function pause() {
    stop();
    ctl();
  }

  /** Move the clock forward k minutes, running the order through every 1m bar. */
  function advance(k) {
    const t = st.ticket;
    const before = t ? t.state : null;
    for (let j = 0; j < k && st.m < MINUTES; j++) {
      if (t) t.tick(D.m1[st.m], st.m);
      st.m++;
      if (t && t.state !== before) break;
    }
    if (t && t.state !== before) {
      pause();
      const tx = { open: `Filled at ${priceOf(t.entry)}`, closed: `Closed · ${fmtR(t.R())}` }[t.state];
      if (tx) toast(`${icon(t.state === 'open' ? 'check' : 'target')}<span>${tx}</span>`);
      ticketUI();
    }
    if (st.m >= MINUTES) {
      pause();
      return finish();
    }
    render();
    if (t && t.state === 'open') liveTicket();
  }

  const lastPrice = () => D.m1[Math.max(0, st.m - 1)].c;

  // ------------------------------------------------------------------------------------- chart frame
  function render() {
    const host2 = $('#ch-live');
    if (!host2) return;
    const tf = st.tf;
    const all = barsAt(D, st.m, tf);
    const V = VIEW[tf];
    const from = Math.max(0, all.length - V.n);
    const candles = all.slice(from);
    const ann = [...sessionAnn(from, tf, candles.length), ...levelAnn(from, tf), ...orderAnn()];
    for (const [k, mm] of Object.entries(st.marks)) {
      const i = Math.floor(mm / tf) - from - 1;
      if (i >= 0 && i < candles.length) ann.push({ t: 'label', i, p: candles[i].h, text: { run: 'run', mss: 'MSS', fvg: 'FVG' }[k], color: 'violet' });
    }
    const lv = orderLevels();
    drawChart(host2, {
      candles,
      inst: { ...inst, tf: `${tf}m` },
      times: timesFor(candles.length, tf, from),
      ann,
      levels: lv,
      xSlots: V.slots,
      ...size(host2, 250),
      tap: st.phase === 'live' ? 'point' : null,
      onSelect: (s) => s && setField(s.p),
    });
    const hud = $('.f-hud');
    const t = st.ticket;
    if (hud) hud.innerHTML = `${icon('clock')} ${clock(st.m)} NY${t && t.state !== 'pending' && t.state !== 'cancelled' ? ` · <b class="${t.R(lastPrice()) >= 0 ? 't-bull' : 't-bear'}">${fmtR(t.R(lastPrice()))}</b>` : ''}`;
    const sb = $('#day-status');
    if (sb) sb.textContent = sessionName(st.m);
  }

  function sessionAnn(from, tf, n) {
    const out = [];
    const at = (hm) => Math.floor(minuteOf(hm) / tf) - from;
    for (const [a, b, label] of SESSIONS) {
      const i1 = Math.max(0, at(a));
      const i2 = Math.min(n - 1, at(b) - 1);
      if (i2 >= i1 && i1 < n) out.push({ t: 'region', i1, i2, color: label === 'lunch' ? 'muted' : 'blue', op: label === 'lunch' ? 0.06 : 0.045, label: tf === 15 || i2 - i1 > 12 ? label : null });
    }
    for (const [hm, label] of [['00:00', 'midnight'], ['08:30', '08:30']]) {
      const i = at(hm);
      if (i >= 0 && i < n) out.push({ t: 'vline', i, label, color: 'muted' });
    }
    return out;
  }
  /** Reference levels known at the current minute (or all, for the review when tf is null). */
  function levelAnn(from, tf) {
    const out = [hl(D.lv.pdh, 'PDH', 'muted'), hl(D.lv.pdl, 'PDL', 'muted')];
    const m = tf ? st.m : MINUTES;
    const f = tf || 60;
    const startAt = (min) => Math.max(0, Math.floor(min / f) - from);
    if (m > minuteOf('00:00')) out.push(hl(D.lv.mo, 'midnight open', 'gold', { from: startAt(minuteOf('00:00')) }));
    if (m > minuteOf('08:30') && D.lv.o830 != null && D.id !== 'fomc-day' && D.id !== 'consolidation-3pm') out.push(hl(D.lv.o830, '8:30 open', 'gold', { from: startAt(minuteOf('08:30')) }));
    out.push(...weekly());
    return out;
  }
  function orderLevels() {
    const t = st.ticket;
    const vals = t ? [t.entry, t.stop, ...t.targets] : Object.values(st.f);
    return vals.filter((v) => v != null && Number.isFinite(v));
  }
  function orderAnn() {
    const t = st.ticket;
    const out = [];
    const L = (p, label, color, dash = true) => p != null && Number.isFinite(p) && out.push({ t: 'hline', p, label, color, dash, w: 1.4 });
    if (t && t.state !== 'cancelled') {
      L(t.entry, t.state === 'pending' ? `buy limit`.replace('buy', t.side === 'long' ? 'buy' : 'sell') : 'entry', 'blue', t.state === 'pending');
      L(t.stop, t.stop !== t.stop0 ? 'stop (moved)' : 'stop', 'bear');
      t.targets.forEach((p, k) => L(p, `T${k + 1}`, 'bull'));
    } else {
      L(st.f.entry, 'entry', 'blue');
      L(st.f.stop, 'stop', 'bear');
      ['t1', 't2', 't3'].forEach((k, j) => L(st.f[k], `T${j + 1}`, 'bull'));
    }
    return out;
  }
  function sessionName(m) {
    const hm = clock(m);
    const w = SESSIONS.find(([a, b]) => hm >= a && hm < b);
    return w ? `${w[2] === 'lunch' ? 'NY lunch: no new trades' : `${w[2]} session`}` : hm < '02:00' || hm >= '18:00' ? 'Asia / overnight' : 'Between sessions';
  }

  // ----------------------------------------------------------------------------------------- ticket
  function setField(p) {
    if (st.ticket || !st.field) return;
    st.f[st.field] = p;
    const order = ['entry', 'stop', 't1', 't2', 't3'];
    const inp = $(`[data-f=${st.field}]`);
    if (inp) inp.value = priceOf(p);
    const nxt = order[order.indexOf(st.field) + 1];
    if (nxt && st.f[nxt] == null) st.field = nxt;
    ticketUI();
    render();
  }

  function ticketUI() {
    const box = $('#ticket');
    if (!box) return;
    const t = st.ticket;
    if (!t || t.state === 'cancelled') {
      const fld = (k, label) => `<div class="form-row tk-row ${st.field === k ? 'on' : ''}"><label for="tk-${k}">${label}</label><input id="tk-${k}" data-f="${k}" inputmode="decimal" autocomplete="off" placeholder="${k === 'entry' && st.type === 'market' ? 'at market' : 'tap chart or type'}" value="${priceOf(st.f[k])}" ${k === 'entry' && st.type === 'market' ? 'disabled' : ''}></div>`;
      const risk = st.f.entry != null && st.f.stop != null ? Math.abs((st.type === 'market' ? lastPrice() : st.f.entry) - st.f.stop) : null;
      const rr = risk && st.f.t1 != null ? Math.abs(st.f.t1 - (st.type === 'market' ? lastPrice() : st.f.entry)) / risk : null;
      box.innerHTML = `
        <section class="panel tk">
          <div class="panel-h"><h2 class="h3">Order ticket</h2>${t && t.state === 'cancelled' ? '<span class="tag">last order cancelled</span>' : ''}</div>
          <div class="tk-side">
            <button type="button" class="opt long ${st.side === 'long' ? 'is-selected' : ''}" data-side="long">${icon('trend')} Long</button>
            <button type="button" class="opt short ${st.side === 'short' ? 'is-selected' : ''}" data-side="short">${icon('drop')} Short</button>
          </div>
          <div class="seg small tk-type">${[['limit', 'Limit'], ['market', 'Market']].map(([v, l]) => `<button type="button" data-type="${v}" class="${st.type === v ? 'on' : ''}">${l}</button>`).join('')}</div>
          <div class="form">
            ${fld('entry', st.type === 'market' ? 'Entry (market)' : 'Entry (limit)')}
            ${fld('stop', 'Stop loss')}
            ${fld('t1', 'Target 1')}${fld('t2', 'Target 2 (optional)')}${fld('t3', 'Target 3 (optional)')}
          </div>
          <p class="small muted tk-risk">${risk ? `Risk ${fmtPts(risk)}${rr ? ` · ${rr.toFixed(1)} R to target 1` : ''}` : 'Up to three targets: the position is split evenly between them.'}</p>
          <p class="small t-bear" id="tk-err" role="alert"></p>
          <button class="btn primary" type="button" data-act="place" style="width:100%">Place order</button>
          <button class="btn ghost" type="button" data-act="notrade" style="width:100%;margin-top:8px">No trade today</button>
        </section>`;
      $$('[data-side]').forEach((b) => (b.onclick = () => ((st.side = b.dataset.side), ticketUI())));
      $$('[data-type]').forEach((b) => (b.onclick = () => ((st.type = b.dataset.type), ticketUI(), render())));
      $$('[data-f]').forEach((inp) => {
        inp.onfocus = () => {
          st.field = inp.dataset.f;
          $$('.tk-row').forEach((r2) => r2.classList.toggle('on', r2.contains(inp)));
        };
        inp.onchange = () => {
          st.f[inp.dataset.f] = inp.value.trim() ? unitsOf(inp.value) : null;
          ticketUI();
          render();
        };
      });
      $('[data-act=place]').onclick = place;
      $('[data-act=notrade]').onclick = () => {
        st.decision = 'none';
        finish();
      };
      return;
    }
    if (t.state === 'pending') {
      box.innerHTML = `<section class="panel tk"><div class="panel-h"><h2 class="h3">Working order</h2><span class="tag accent">pending</span></div>
        ${orderKv(t)}
        <button class="btn ghost" type="button" data-act="cancel" style="width:100%">Cancel order</button></section>`;
      $('[data-act=cancel]').onclick = () => {
        t.cancel();
        st.events.push({ at: st.m, what: 'cancelled' });
        ticketUI();
        render();
      };
      return;
    }
    if (t.state === 'open') {
      box.innerHTML = `<section class="panel tk"><div class="panel-h"><h2 class="h3">Open position</h2><span class="tag ok">${t.side}</span></div>
        <div class="tk-live"><b id="tk-r"></b><span class="muted small" id="tk-heat"></span></div>
        ${orderKv(t)}
        <div class="tk-mgmt">
          <button class="btn ghost small" type="button" data-act="rule" title="At 50% of the way to the final target trim the stop by 25%; at 75% move it to entry">50/75% stop rule</button>
          <button class="btn ghost small" type="button" data-act="half">Close half</button>
          <button class="btn danger small" type="button" data-act="close">Close all</button>
        </div></section>`;
      $('[data-act=rule]').onclick = () => {
        const res = t.ruleStop(lastPrice());
        if (!res) return toast('Add a target first: the rule measures progress toward it.');
        toast(res.prog >= 0.5 ? `Stop now ${priceOf(t.stop)} (${Math.round(res.prog * 100)}% of the way)` : `Only ${Math.round(Math.max(0, res.prog) * 100)}% of the way: the stop stays.`);
        ticketUI();
        render();
      };
      $('[data-act=half]').onclick = () => {
        t.closeAt(st.m, lastPrice(), 0.5, 'partial');
        ticketUI();
        render();
      };
      $('[data-act=close]').onclick = () => {
        t.closeAt(st.m, lastPrice(), 1, 'closed');
        ticketUI();
        render();
      };
      liveTicket();
      return;
    }
    box.innerHTML = `<section class="panel tk"><div class="panel-h"><h2 class="h3">Trade closed</h2><span class="tag ${t.R() >= 0 ? 'ok' : 'bad'}">${fmtR(t.R())}</span></div>
      ${orderKv(t)}
      <p class="small muted">One trade is the plan. Finish the day to see the review.</p>
      <button class="btn primary" type="button" data-act="finish2" style="width:100%">Review the day</button></section>`;
    $('[data-act=finish2]').onclick = () => finish();
  }
  function liveTicket() {
    const t = st.ticket;
    const r = $('#tk-r');
    if (!r || !t) return;
    const v = t.R(lastPrice());
    r.textContent = fmtR(v);
    r.className = v >= 0 ? 't-bull' : 't-bear';
    $('#tk-heat').textContent = `max heat ${(t.heat / t.risk).toFixed(2)}R · ${Math.round(t.qty * 100)}% open`;
  }
  const fmtPts = (u) => {
    const v = u * inst.scale;
    return inst.dp > 3 ? `${(v * 10000).toFixed(1)} pips` : `${v.toFixed(2)} points`;
  };
  const orderKv = (t) => `<dl class="kv">
      <div><dt>Side</dt><dd>${t.side}</dd></div>
      <div><dt>Entry</dt><dd>${priceOf(t.entry)}${t.fillAt != null ? ` <span class="muted small">@ ${clock(t.fillAt)}</span>` : ''}</dd></div>
      <div><dt>Stop</dt><dd>${priceOf(t.stop)}${t.stop !== t.stop0 ? ` <span class="muted small">was ${priceOf(t.stop0)}</span>` : ''}</dd></div>
      ${t.targets.map((p, k) => `<div><dt>Target ${k + 1}</dt><dd>${priceOf(p)}${t.hits > k ? ` ${icon('check')}` : ''}</dd></div>`).join('')}
      <div><dt>Risk</dt><dd>${fmtPts(t.risk)}</dd></div>
    </dl>`;

  function place() {
    const err = $('#tk-err');
    const f = st.f;
    const side = st.side;
    const s = side === 'long' ? 1 : -1;
    const entry = st.type === 'market' ? lastPrice() : f.entry;
    const fail = (m) => (err.textContent = m);
    if (!side) return fail('Choose long or short.');
    if (entry == null) return fail('Set an entry price.');
    if (f.stop == null) return fail('Every order needs a stop.');
    if (s * (entry - f.stop) <= 0) return fail(`A ${side} stop goes ${s > 0 ? 'below' : 'above'} the entry.`);
    const tg = [f.t1, f.t2, f.t3].filter((v) => v != null);
    if (tg.some((v) => s * (v - entry) <= 0)) return fail(`Targets go ${s > 0 ? 'above' : 'below'} the entry.`);
    if (st.type === 'limit' && s * (entry - lastPrice()) > 0) return fail(`A ${side === 'long' ? 'buy' : 'sell'} limit sits ${s > 0 ? 'below' : 'above'} the current price. Use market to enter now.`);
    st.ticket = new Ticket({ side, type: st.type, entry, stop: f.stop, targets: tg, placedAt: st.m }, lastPrice());
    st.decision = 'trade';
    st.events.push({ at: st.m, what: 'placed' });
    ticketUI();
    render();
    if (st.ticket.state === 'pending') toast(`${icon('check')}<span>${side === 'long' ? 'Buy' : 'Sell'} limit working at ${priceOf(entry)}</span>`);
  }

  // ----------------------------------------------------------------------------------------- finish
  function finish() {
    stop();
    const t = st.ticket;
    if (t && (t.state === 'pending' || t.state === 'open')) {
      if (st.decision !== 'none') {
        while (st.m < MINUTES && (t.state === 'pending' || t.state === 'open')) {
          t.tick(D.m1[st.m], st.m);
          st.m++;
        }
      }
      if (t.state === 'open') t.closeAt(MINUTES, D.m1[MINUTES - 1].c, 1, 'session end');
      if (t.state === 'pending') t.cancel();
    }
    st.m = MINUTES;
    st.phase = 'review';
    review();
  }

  function review() {
    const t = st.ticket && st.ticket.placedAt != null ? st.ticket : null;
    const g = grade(D, st.plan, t && t.state !== 'cancelled' ? t : null);
    const times = tradeTimes(D, t);
    const id = `d${D.seed}`;
    const first = !P.get().days[id];
    P.recordDay(id, { template: D.id, mirror: D.mirror, setup: D.setup, dir: D.dir, decision: g.placed ? 'trade' : 'none', r: g.R, score: g.score, inst: inst.name });
    if (first) gainXp(Math.round(g.score / 5));
    badgeToasts();
    const s = D.dir === 'short' ? -1 : 1;
    const verdict = g.score >= 90 ? 'On model.' : g.score >= 60 ? 'Mostly on model.' : 'Off model: study the reveal.';
    const native = D.native;
    const whyTpl = D.tpl.expect.why || D.tpl.expect.note || D.tpl.expect.management || '';
    host.innerHTML = `
      <div class="focus day">
        ${top('Session review', `${D.weekday} · ${inst.name}`)}
        <div class="f-body">
          <div class="day-result">
            <div class="day-score">
              ${ring(g.score / 100, 96, 8, `${g.score}`)}
              <div><p class="eyebrow">Process score</p><h1 class="display">${verdict}</h1>
              <p class="lede">${g.traded ? `Result <b class="${g.R >= 0 ? 't-bull' : 't-bear'}">${fmtR(g.R)}</b>. ` : g.placed ? 'Your order never filled. ' : 'No trade. '}Judge the process; one day's P&amp;L proves nothing.</p></div>
            </div>
            <div class="day-rows">${g.rows.map((r) => `<div class="day-row"><span class="tag ${r.ok ? 'ok' : 'bad'}">${icon(r.ok ? 'check' : 'x')}${esc(r.k)}</span><p>${r.text}</p><b>${r.pts}/${r.max}</b></div>`).join('')}</div>
          </div>
          <div class="two-col">
            <section class="panel"><div class="panel-h"><h2 class="h3">The day, revealed</h2><div class="seg small">${[15, 5].map((x) => `<button type="button" data-rtf="${x}" class="${x === 15 ? 'on' : ''}">${x}m</button>`).join('')}</div></div><div class="chart-panel" id="ch-rev"></div>
              <p class="muted small">${D.setup === true ? `Planted setup: liquidity run, MSS, the FVG (box), the model entry at its near edge and the stop beyond candle 1${D.stopBeyond != null ? ' (here: beyond the second gap)' : ''}.` : D.setup === 'partial' ? 'No retracement to sell or buy into: small gaps in sync with the move only.' : 'No valid setup formed. The marks show what was missing.'}</p></section>
            <section class="panel"><div class="panel-h"><h2 class="h3">What the day was</h2></div>
              <p><b>${esc(D.name)}</b>${native ? '' : ' <span class="tag">mirrored</span>'}</p>
              ${native && whyTpl ? `<p class="small">${esc(whyTpl)}</p>` : ''}
              <p class="small muted">${dayStory(s)}</p>
              <div class="src-strip">${(D.tpl.src || []).map(srcChip).join('')}</div>
            </section>
          </div>
          ${journalDraft(g, times, t)}
        </div>
        <footer class="f-foot"><div class="f-actions"><a class="btn ghost" href="#/practice">Done</a><button class="btn primary" type="button" data-act="next">Next session ${icon('arrow')}</button></div></footer>
      </div>`;
    let rtf = 15;
    const drawRev = () => drawChart($('#ch-rev'), revealChart(rtf, t));
    drawRev();
    $$('[data-rtf]').forEach((b) => {
      b.onclick = () => {
        rtf = Number(b.dataset.rtf);
        $$('[data-rtf]').forEach((x) => x.classList.toggle('on', x === b));
        drawRev();
      };
    });
    $('[data-act=next]').onclick = () => {
      location.hash = `#/day/${rnd()}`;
    };
    const save = $('[data-act=save]');
    if (save) {
      save.onclick = () => {
        const entry = draftEntry(g, times, t);
        entry.note = $('#jn-note').value.trim();
        const jid = P.saveJournal(entry);
        badgeToasts();
        save.outerHTML = `<a class="btn ghost" href="#/journal/${jid}">${icon('journal')} Saved · open entry</a>`;
        toast(`${icon('journal')}<span>Saved to the journal</span>`);
      };
    }
    window.dojo._day.review = g;
  }

  function dayStory(s) {
    const up = s > 0;
    const w = { london: 'London', am: 'the NY AM session', pm: 'the NY PM session', none: 'no window' };
    if (D.setup === true) return `A ${D.dir} setup in ${D.window.map((x) => w[x]).join(' or ')}: ${up ? 'sell stops below' : 'buy stops above'} were run, price displaced through the short-term ${up ? 'high' : 'low'} and left an FVG in the ${up ? 'discount' : 'premium'} half of the leg.`;
    if (D.id === 'fomc-day') return 'FOMC afternoon: the first legs are fake-outs. Learners study it and do not trade it.';
    if (D.setup === 'partial') return `Price never offered a Judas swing ${up ? 'below' : 'above'} the opens.`;
    return 'The checklist was incomplete, so the right trade was no trade.';
  }

  function revealChart(tf, t) {
    const all = tf === 15 ? resample(D.m1, 15) : resample(D.m1, 5);
    let from = 0;
    let to = all.length;
    if (tf === 5) {
      const c = D.ev.run ? D.ev.run.i : Math.floor(minuteOf(D.window[0] === 'pm' ? '13:30' : D.window[0] === 'london' ? '02:30' : '09:00') / 5);
      from = Math.max(0, c - 24);
      to = Math.min(all.length, from + 84);
    }
    const candles = all.slice(from, to);
    const I = (i5) => Math.floor((i5 * 5) / tf) - from;
    const ann = [...sessionAnn(from, tf, candles.length), hl(D.lv.pdh, 'PDH', 'muted'), hl(D.lv.pdl, 'PDL', 'muted')];
    const s = D.dir === 'short' ? -1 : 1;
    const ev = D.ev;
    if (ev.run && I(ev.run.i) >= 0 && I(ev.run.i) < candles.length) ann.push({ t: 'label', i: I(ev.run.i), p: ev.run.p, text: 'run', pos: s > 0 ? 'below' : 'above', color: 'violet' });
    if (ev.mss && ev.mss.i >= 0 && I(ev.mss.i) >= 0 && I(ev.mss.i) < candles.length) ann.push({ t: 'vline', i: I(ev.mss.i), label: 'MSS', color: 'violet' });
    const box = (z, label, color) => z && ann.push({ t: 'box', i1: Math.max(0, I(z.i) - 1), i2: 'end', p1: z.lo, p2: z.hi, color, label, op: 0.14 });
    if (D.setup !== false || D.id === 'fvg-in-discount') box(ev.fvg, D.setup === false ? 'FVG in the wrong half' : 'FVG', 'gold');
    box(ev.fvg2, 'second gap', 'muted');
    (ev.alt || []).forEach((z) => box(z, 'afternoon FVG', 'gold'));
    for (const x of D.levels) if (!x.box) ann.push(hl(x.p, x.label, 'violet'));
    if (D.setup === true && ev.fvg) {
      ann.push(hl(s > 0 ? ev.fvg.hi : ev.fvg.lo, 'model entry', 'blue', { w: 1.2 }));
      ann.push(hl(D.stopBeyond ?? ev.fvg.c1, 'model stop', 'bear', { w: 1.2 }));
      D.targets.forEach((x) => ann.push(hl(x.p, x.label, 'bull')));
    }
    if (t && t.state !== 'cancelled') {
      ann.push(hl(t.entry, 'your entry', 'blue', { dash: false }));
      ann.push(hl(t.stop0, 'your stop', 'bear', { dash: false }));
    }
    return { candles, inst: { ...inst, tf: `${tf}m` }, times: timesFor(candles.length, tf, from), ann, ...size($('#ch-rev'), 260), levels: t ? [t.entry, t.stop0] : [] };
  }

  // ---------------------------------------------------------------------------------------- journal
  function draftEntry(g, times, t) {
    const name = (list, v) => (list.find((x) => x[0] === v) || [, '—'])[1];
    const tp = t && t.state !== 'cancelled' ? t : null;
    return {
      date: P.today(),
      source: 'day',
      day: { seed: D.seed, template: D.id, mirror: D.mirror },
      weekday: D.weekday,
      instrument: inst.name,
      bias: name(BIAS, st.plan.bias),
      draw: name(DRAW, st.plan.draw),
      news: D.news.map((n) => `${n.t} ${n.ev}`).join('; ') || 'None',
      window: name(WINDOW, st.plan.window),
      liquidity: D.ev.run ? `${D.dir === 'short' ? 'Buy-side' : 'Sell-side'} run at ${clock(D.ev.run.i * 5 + 4)}` : '',
      mssTime: st.marks.mss != null ? clock(st.marks.mss) : times.mss || '',
      fvgTf: D.ev.fvg ? D.ev.fvg.tf || '5m' : '',
      side: tp ? tp.side : 'none',
      entry: tp ? priceOf(tp.entry) : '',
      stop: tp ? priceOf(tp.stop0) : '',
      targets: tp ? tp.targets.map(priceOf).join(', ') : '',
      mssToRetrace: times.mssToFill,
      entryToTarget: times.fillToTarget,
      heatR: times.heatR,
      r: g.traded ? g.R : null,
      score: g.score,
      setup: D.setup,
    };
  }
  function journalDraft(g, times, t) {
    const e = draftEntry(g, times, t);
    const row = (k, v) => `<div><dt>${k}</dt><dd>${v === '' || v == null ? '—' : esc(String(v))}</dd></div>`;
    return `<section class="panel"><div class="panel-h"><h2 class="h3">Journal draft</h2><span class="muted small">auto-filled from the session</span></div>
      <div class="two-col">
        <dl class="kv">${row('Instrument', e.instrument)}${row('Bias · draw', `${e.bias} · ${e.draw}`)}${row('News', e.news)}${row('Window', e.window)}${row('Liquidity taken', e.liquidity)}${row('MSS time', e.mssTime)}${row('FVG timeframe', e.fvgTf)}</dl>
        <dl class="kv">${row('Order', e.side === 'none' ? 'No trade' : `${e.side} ${e.entry} · stop ${e.stop}${e.targets ? ` · targets ${e.targets}` : ''}`)}${row('MSS → retrace', e.mssToRetrace != null ? `${e.mssToRetrace} min` : '')}${row('Entry → target', e.entryToTarget != null ? `${e.entryToTarget} min` : '')}${row('Max heat', e.heatR != null ? `${e.heatR}R` : '')}${row('Result', e.r != null ? fmtR(e.r) : '')}${row('Process score', `${e.score}/100`)}</dl>
      </div>
      <div class="form-row"><label for="jn-note">Note, in the first person and positive</label><textarea id="jn-note" rows="3" placeholder="I expected ${D.dir === 'short' ? 'the run above the highs' : 'the run below the lows'}, then the shift and the retrace into the gap…"></textarea></div>
      <button class="btn primary" type="button" data-act="save">${icon('journal')} Save to journal</button>
    </section>`;
  }

  // ------------------------------------------------------------------------------------------ chrome
  function top(stage, hud) {
    const steps = ['pre', 'live', 'review'];
    return `<header class="f-top">
      <a class="f-close" href="#/practice" aria-label="Leave the session">${icon('x')}</a>
      <div class="f-title"><span>Trade the Day · ${esc(stage)}</span></div>
      <span class="f-hud">${hud}</span>
      <div class="f-steps">${steps.map((x) => `<i class="${x === st.phase ? 'on' : steps.indexOf(x) < steps.indexOf(st.phase) ? 'done' : ''}"></i>`).join('')}</div>
    </header>`;
  }

  // test hook: drive a session without the UI
  window.dojo._day = {
    D,
    st,
    plan: (p) => Object.assign(st.plan, p),
    start: () => {
      st.phase = 'live';
      live();
    },
    advance,
    setField: (k, p) => {
      st.f[k] = p;
    },
    side: (s) => (st.side = s),
    type: (t) => (st.type = t),
    place,
    finish,
    get ticket() {
      return st.ticket;
    },
  };
  pre();
}
