// Journal: list, entry editor, entry detail (Trade the Day entries redraw their chart from the seed), and the
// weekly review. Routes: #/journal, #/journal/new, #/journal/<id>, #/journal/<id>/edit, #/journal/week[/<monday>].
// Entries live in progress.journal, so the move-progress code carries them between devices.

import * as P from '../progress.js';
import { drawChart } from '../chart.js';
import { $, $$, esc, icon, view, setChrome, toast, fmtR, pageHead, plural } from '../ui.js';
import { dayGen, timesFor, minuteOf } from '../daygen.js';
import { resample } from '../market.js';

const FIELDS = [
  // [key, label, type, options/placeholder]
  ['date', 'Date', 'date'],
  ['instrument', 'Instrument', 'text', 'ES, NQ, EURUSD…'],
  ['bias', 'Daily bias', 'select', ['Bullish', 'Bearish', 'Neutral: a range day']],
  ['draw', 'Draw on liquidity', 'text', 'e.g. previous-day high'],
  ['news', 'News events', 'text', 'e.g. 08:30 CPI'],
  ['window', 'Window', 'select', ['London killzone · 02:00–05:00', 'NY AM · 08:30–11:00', 'NY PM · 13:30–16:00', 'Stand aside today']],
  ['liquidity', 'Liquidity taken', 'text', 'e.g. sell stops under the London low'],
  ['mssTime', 'MSS time (NY)', 'time'],
  ['fvgTf', 'FVG timeframe', 'select', ['1m', '2m', '3m', '4m', '5m', '15m']],
  ['side', 'Order', 'select', ['long', 'short', 'none']],
  ['entry', 'Entry', 'text', 'price'],
  ['stop', 'Stop', 'text', 'price'],
  ['targets', 'Targets', 'text', 'up to three, comma separated'],
  ['mssToRetrace', 'MSS → retrace (min)', 'number'],
  ['entryToTarget', 'Entry → target (min)', 'number'],
  ['heatR', 'Max heat (R)', 'number'],
  ['r', 'Result (R)', 'number'],
];
const WD = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const entries = () => P.journalList().filter((e) => e.kind !== 'week');
const dateOf = (ymd) => new Date(`${ymd}T12:00:00`);
const ymdOf = (d) => P.today(d);
/** Monday (YYYY-MM-DD) of the week containing ymd. */
export function mondayOf(ymd) {
  const d = dateOf(ymd);
  const k = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - k);
  return ymdOf(d);
}
const fmtDate = (ymd, opts = { weekday: 'short', day: 'numeric', month: 'short' }) => (ymd ? dateOf(ymd).toLocaleDateString('en-GB', opts) : '—');
const num = (v) => (v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v));

export function journal(a = '', b = '') {
  setChrome('main', 'journal');
  if (a === 'new') return editor(null);
  if (a === 'week') return week(b || mondayOf(P.today()));
  if (a && b === 'edit') return editor(a);
  if (a) return detail(a);
  return list();
}

// --------------------------------------------------------------------------------------------- list
function list() {
  const all = entries();
  const trades = all.filter((e) => e.side && e.side !== 'none' && num(e.r) != null);
  const totalR = trades.reduce((t, e) => t + num(e.r), 0);
  const wins = trades.filter((e) => num(e.r) > 0).length;
  const scored = all.filter((e) => num(e.score) != null);
  const avgScore = scored.length ? Math.round(scored.reduce((t, e) => t + num(e.score), 0) / scored.length) : null;
  const byWeek = {};
  for (const e of all) (byWeek[mondayOf(e.date || P.today())] ||= []).push(e);
  view().innerHTML = `
    ${pageHead('Journal', 'Every example and every trade: the run, the shift, the gap, the timing and the heat. Write notes in the first person, as if you saw it coming.', `<div class="th-actions"><a class="btn ghost" href="#/journal/week">${icon('review')} Weekly review</a><a class="btn primary" href="#/journal/new">${icon('plus')} New entry</a></div>`)}
    <div class="stat-grid">
      <div class="stat"><b>${all.length}</b><span>${all.length === 1 ? 'entry' : 'entries'}</span></div>
      <div class="stat"><b>${trades.length}</b><span>trades logged</span></div>
      <div class="stat"><b class="${totalR >= 0 ? 't-bull' : 't-bear'}">${fmtR(totalR)}</b><span>total, ${trades.length ? `${Math.round((wins / trades.length) * 100)}% winners` : 'no trades yet'}</span></div>
      <div class="stat"><b>${avgScore ?? '—'}${avgScore != null ? '<small>/100</small>' : ''}</b><span>average process score</span></div>
    </div>
    ${all.length ? `<div class="seg small" role="tablist">${[['all', 'All'], ['trade', 'Trades'], ['none', 'No trade'], ['day', 'From Trade the Day']].map(([k, l], j) => `<button type="button" data-filter="${k}" class="${j ? '' : 'on'}">${l}</button>`).join('')}</div>` : ''}
    <div id="jl">${all.length ? Object.keys(byWeek).sort().reverse().map((wk) => weekGroup(wk, byWeek[wk])).join('') : empty()}</div>
    <p class="muted small">Entries are saved on this device. To move them, use the code under <a href="#/me">Profile → Move your progress</a>${all.length ? ', or <button type="button" class="link" data-act="csv">download a CSV</button>' : ''}.</p>`;
  $$('[data-filter]').forEach((btn) => {
    btn.onclick = () => {
      $$('[data-filter]').forEach((x) => x.classList.toggle('on', x === btn));
      const f = btn.dataset.filter;
      $$('.j-item').forEach((it) => {
        const k = it.dataset.kind;
        it.hidden = !(f === 'all' || (f === 'trade' && k === 'trade') || (f === 'none' && k === 'none') || (f === 'day' && it.dataset.src === 'day'));
      });
      $$('.j-week').forEach((g) => (g.hidden = !g.querySelector('.j-item:not([hidden])')));
    };
  });
  const csv = $('[data-act=csv]');
  if (csv) csv.onclick = () => downloadCsv(all);
}
const empty = () => `<section class="panel empty"><p class="h3">No entries yet</p><p class="muted">Finish a <a href="#/day">Trade the Day</a> session and save its draft, or log an example you studied.</p><a class="btn primary" href="#/journal/new">${icon('plus')} New entry</a></section>`;
function weekGroup(wk, list) {
  const end = dateOf(wk);
  end.setDate(end.getDate() + 6);
  const r = list.filter((e) => num(e.r) != null).reduce((t, e) => t + num(e.r), 0);
  return `<section class="j-week"><div class="sec-h"><h2 class="h3">Week of ${fmtDate(wk, { day: 'numeric', month: 'short', year: 'numeric' })}</h2><span class="muted small">${plural(list.length, 'entry', 'entries')} · ${fmtR(r)} · <a href="#/journal/week/${wk}">review</a></span></div>
    <div class="j-list">${list.map(item).join('')}</div></section>`;
}
function item(e) {
  const kind = e.side && e.side !== 'none' ? 'trade' : 'none';
  const r = num(e.r);
  return `<a class="j-item" href="#/journal/${esc(e.id)}" data-kind="${kind}" data-src="${esc(e.source || 'manual')}">
    <span class="j-date"><b>${fmtDate(e.date, { day: 'numeric' })}</b><span>${fmtDate(e.date, { month: 'short' })}</span></span>
    <span class="j-main"><span class="j-title">${esc(e.instrument || '—')} ${kind === 'trade' ? `<span class="tag ${e.side === 'long' ? 'ok' : 'bad'}">${esc(e.side)}</span>` : '<span class="tag">no trade</span>'}${e.source === 'day' ? ` <span class="tag accent">${icon('day')} session</span>` : ''}${e.source === 'replay' ? ` <span class="tag accent">${icon('replay')} replay</span>` : ''}</span>
      <span class="muted small">${esc([e.window, e.liquidity].filter(Boolean).join(' · ') || 'No details')}</span>
      ${e.note ? `<span class="j-note">${esc(e.note.slice(0, 140))}${e.note.length > 140 ? '…' : ''}</span>` : ''}</span>
    <span class="j-r ${r == null ? '' : r >= 0 ? 't-bull' : 't-bear'}">${r == null ? '—' : fmtR(r)}${e.score != null ? `<small>${e.score}/100</small>` : ''}</span>
  </a>`;
}

// ------------------------------------------------------------------------------------------- detail
function detail(id) {
  const e = P.get().journal[id];
  if (!e || e.deleted) {
    view().innerHTML = `${pageHead('Entry not found')}<p><a href="#/journal">Back to the journal</a></p>`;
    return;
  }
  const row = (k, v) => `<div><dt>${k}</dt><dd>${v === '' || v == null ? '—' : esc(String(v))}</dd></div>`;
  const r = num(e.r);
  view().innerHTML = `
    <p class="crumbs"><a href="#/journal">${icon('back')} Journal</a></p>
    ${pageHead(`${esc(e.instrument || 'Entry')} · ${fmtDate(e.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`, e.source === 'day' ? 'Logged from a Trade the Day session (simulated).' : e.source === 'replay' ? 'Logged from a market replay on real Binance data.' : '', `<div class="th-actions"><a class="btn ghost" href="#/journal/${esc(id)}/edit">${icon('edit')} Edit</a><button class="btn danger" type="button" data-act="del">${icon('trash')} Delete</button></div>`)}
    <div class="two-col">
      <section class="panel">
        <div class="j-headline"><span class="j-r big ${r == null ? '' : r >= 0 ? 't-bull' : 't-bear'}">${r == null ? 'No trade' : fmtR(r)}</span>${e.score != null ? `<span class="tag accent">process ${e.score}/100</span>` : ''}</div>
        <dl class="kv">${row('Bias', e.bias)}${row('Draw', e.draw)}${row('News', e.news)}${row('Window', e.window)}${row('Liquidity taken', e.liquidity)}${row('MSS time', e.mssTime)}${row('FVG timeframe', e.fvgTf)}</dl>
      </section>
      <section class="panel">
        <dl class="kv">${row('Order', e.side === 'none' || !e.side ? 'No trade' : e.side)}${row('Entry', e.entry)}${row('Stop', e.stop)}${row('Targets', e.targets)}${row('MSS → retrace', num(e.mssToRetrace) != null ? `${e.mssToRetrace} min` : '')}${row('Entry → target', num(e.entryToTarget) != null ? `${e.entryToTarget} min` : '')}${row('Max heat', num(e.heatR) != null ? `${e.heatR}R` : '')}</dl>
      </section>
    </div>
    ${e.replay ? `<section class="panel"><div class="panel-h"><h2 class="h3">The replay</h2><a href="#/replay/${esc(e.replay.symbol)}/${Number(e.replay.origin)}${e.replay.mission ? `/${esc(e.replay.mission)}` : ''}">${icon('replay')} Replay this day again</a></div><p class="muted small">${esc(e.replay.symbol)} from ${esc(e.date)}. The chart reloads from Binance when you open it.</p></section>` : ''}
    ${e.day ? `<section class="panel"><div class="panel-h"><h2 class="h3">The session</h2><a href="#/day/${esc(e.day.template)}/${e.day.seed}">${icon('play')} Replay this day</a></div><div class="chart-panel" id="j-chart"></div></section>` : ''}
    <section class="panel"><h2 class="h3">Note</h2>${e.note ? `<p class="j-notetext">${esc(e.note)}</p>` : `<p class="muted">No note yet. <a href="#/journal/${esc(id)}/edit">Add one</a>: first person, positive, specific.</p>`}</section>`;
  if (e.day) {
    try {
      const D = dayGen(e.day.seed, e.day.template);
      const c = resample(D.m1, 15);
      const host = $('#j-chart');
      const ann = [];
      const s = D.dir === 'short' ? -1 : 1;
      if (D.ev.run) ann.push({ t: 'label', i: Math.floor((D.ev.run.i * 5) / 15), p: D.ev.run.p, text: 'run', pos: s > 0 ? 'below' : 'above', color: 'violet' });
      if (D.ev.fvg) ann.push({ t: 'box', i1: Math.floor((D.ev.fvg.i * 5) / 15) - 1, i2: 'end', p1: D.ev.fvg.lo, p2: D.ev.fvg.hi, color: 'gold', label: 'FVG', op: 0.14 });
      const u = (v) => {
        const x = parseFloat(String(v || '').replace(/,/g, ''));
        return Number.isFinite(x) ? (x - D.inst.base) / D.inst.scale : null;
      };
      const en = u(e.entry);
      const st = u(e.stop);
      if (en != null) ann.push({ t: 'hline', p: en, label: 'entry', color: 'blue', dash: false });
      if (st != null) ann.push({ t: 'hline', p: st, label: 'stop', color: 'bear', dash: false });
      for (const [hm, label] of [['00:00', 'midnight'], ['08:30', '08:30']]) ann.push({ t: 'vline', i: minuteOf(hm) / 15, label, color: 'muted' });
      const w = host.clientWidth > 640 ? 640 : 400;
      drawChart(host, { candles: c, inst: { ...D.inst, tf: '15m' }, times: timesFor(c.length, 15), ann, width: w, height: w === 640 ? 300 : 250, levels: [en, st].filter((x) => x != null) });
    } catch (err) {
      $('#j-chart').innerHTML = '<p class="muted small">The session chart could not be rebuilt.</p>';
    }
  }
  $('[data-act=del]').onclick = () => {
    if (!confirm('Delete this journal entry?')) return;
    P.deleteJournal(id);
    toast(`${icon('trash')}<span>Entry deleted</span>`);
    location.hash = '#/journal';
  };
}

// ------------------------------------------------------------------------------------------- editor
function editor(id) {
  const e = id ? P.get().journal[id] : null;
  if (id && (!e || e.deleted)) return detail(id);
  const v = e || { date: P.today(), side: 'none' };
  const field = ([k, label, type, opt]) => {
    const val = v[k] == null ? '' : String(v[k]);
    let input;
    if (type === 'select') {
      const opts = opt.includes(val) || !val ? opt : [val, ...opt];
      input = `<select id="jf-${k}" data-k="${k}"><option value="">—</option>${opts.map((o) => `<option ${o === val ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    } else {
      const t = type === 'number' ? 'text" inputmode="decimal' : type;
      input = `<input id="jf-${k}" data-k="${k}" type="${t}" value="${esc(val)}" ${opt ? `placeholder="${esc(opt)}"` : ''} autocomplete="off">`;
    }
    return `<div class="form-row"><label for="jf-${k}">${label}</label>${input}</div>`;
  };
  view().innerHTML = `
    <p class="crumbs"><a href="${id ? `#/journal/${esc(id)}` : '#/journal'}">${icon('back')} ${id ? 'Entry' : 'Journal'}</a></p>
    ${pageHead(id ? 'Edit entry' : 'New entry', 'The fields the playlist asks you to log for every example. Leave out what doesn\'t apply.')}
    <form class="panel j-form" id="jform" novalidate>
      <h2 class="h3">Context</h2><div class="j-grid">${FIELDS.slice(0, 6).map(field).join('')}</div>
      <h2 class="h3">The setup</h2><div class="j-grid">${FIELDS.slice(6, 9).map(field).join('')}</div>
      <h2 class="h3">The order and the outcome</h2><div class="j-grid">${FIELDS.slice(9).map(field).join('')}</div>
      <div class="form-row"><label for="jf-note">Note</label><textarea id="jf-note" data-k="note" rows="5" placeholder="I expected the run on the equal lows at 8:30, then the displacement and the retrace into the gap…">${esc(v.note || '')}</textarea>
        <span class="muted small">First person and positive, as if you saw it coming. Never insult yourself in the journal.</span></div>
      <p class="small t-bear" id="jf-err" role="alert"></p>
      <div class="j-actions"><button class="btn primary" type="submit">${icon('check')} Save entry</button><a class="btn ghost" href="${id ? `#/journal/${esc(id)}` : '#/journal'}">Cancel</a></div>
    </form>`;
  $('#jform').onsubmit = (ev) => {
    ev.preventDefault();
    const out = { ...(e || {}), source: (e && e.source) || 'manual' };
    for (const inp of $$('[data-k]')) out[inp.dataset.k] = inp.value.trim();
    for (const k of ['mssToRetrace', 'entryToTarget', 'heatR', 'r']) {
      if (out[k] === '') out[k] = null;
      else if (num(out[k]) == null) return ($('#jf-err').textContent = `${FIELDS.find((f) => f[0] === k)[1]} must be a number.`);
      else out[k] = num(out[k]);
    }
    if (!out.date) return ($('#jf-err').textContent = 'Give the entry a date.');
    if (out.side === 'none' || !out.side) out.side = 'none';
    const jid = P.saveJournal(out);
    for (const b of P.checkBadges()) toast(`${icon(b.icon)}<span>Badge earned · <b>${esc(b.name)}</b></span>`, 'violet');
    toast(`${icon('journal')}<span>Entry saved</span>`);
    location.hash = `#/journal/${jid}`;
  };
}

// --------------------------------------------------------------------------------------------- week
function week(mon) {
  const start = dateOf(mon);
  const days = Array.from({ length: 7 }, (_, k) => {
    const d = new Date(start);
    d.setDate(d.getDate() + k);
    return ymdOf(d);
  });
  const list = entries().filter((e) => days.includes(e.date));
  const wkId = `w-${mon}`;
  const rev = P.get().journal[wkId] && !P.get().journal[wkId].deleted ? P.get().journal[wkId] : { kind: 'week', week: mon };
  const trades = list.filter((e) => e.side && e.side !== 'none' && num(e.r) != null);
  const R = trades.reduce((t, e) => t + num(e.r), 0);
  const DN = [...WD, 'Saturday', 'Sunday'];
  const byDay = days.map((d, k) => ({ d, k, items: list.filter((e) => e.date === d) })).filter((x) => x.k < 5 || x.items.length);
  const traded = byDay.map((x) => ({ ...x, r: x.items.reduce((t, e) => t + (num(e.r) || 0), 0), n: x.items.filter((e) => num(e.r) != null).length })).filter((x) => x.n);
  const best = traded.length ? traded.reduce((a, z) => (z.r > a.r ? z : a)) : null;
  const win = {};
  for (const e of list) {
    const w = (e.window || 'Not set').replace(/ ·.*$/, '');
    win[w] = (win[w] || 0) + 1;
  }
  const prev = new Date(start);
  prev.setDate(prev.getDate() - 7);
  const next = new Date(start);
  next.setDate(next.getDate() + 7);
  const isNow = mon === mondayOf(P.today());
  const sel = (k, label) => `<div class="form-row"><label for="wk-${k}">${label}</label><select id="wk-${k}" data-w="${k}"><option value="">—</option>${WD.map((d) => `<option ${rev[k] === d ? 'selected' : ''}>${d}</option>`).join('')}</select></div>`;
  view().innerHTML = `
    <p class="crumbs"><a href="#/journal">${icon('back')} Journal</a></p>
    ${pageHead('Weekly review', `Week of ${fmtDate(mon, { day: 'numeric', month: 'long', year: 'numeric' })}`, `<div class="th-actions"><a class="btn ghost small" href="#/journal/week/${ymdOf(prev)}" aria-label="Previous week">${icon('back')}</a>${isNow ? '' : `<a class="btn ghost small" href="#/journal/week">This week</a>`}<a class="btn ghost small" href="#/journal/week/${ymdOf(next)}" aria-label="Next week">${icon('chevron')}</a></div>`)}
    <div class="stat-grid">
      <div class="stat"><b>${list.length}</b><span>entries</span></div>
      <div class="stat"><b>${trades.length}</b><span>trades</span></div>
      <div class="stat"><b class="${R >= 0 ? 't-bull' : 't-bear'}">${fmtR(R)}</b><span>for the week</span></div>
      <div class="stat"><b>${best ? fmtDate(best.d, { weekday: 'short' }) : '—'}</b><span>biggest day${best ? ` · ${fmtR(best.r)}` : ''}</span></div>
    </div>
    <div class="two-col">
      <section class="panel"><div class="panel-h"><h2 class="h3">Day by day</h2></div>
        <div class="wk-days">${byDay.map((x) => `<div class="wk-day"><b>${DN[x.k].slice(0, 3)}</b><span class="muted small">${fmtDate(x.d, { day: 'numeric', month: 'short' })}</span>${x.items.length ? x.items.map((e) => `<a href="#/journal/${esc(e.id)}" class="tag ${num(e.r) == null ? '' : num(e.r) >= 0 ? 'ok' : 'bad'}">${esc(e.instrument || '—')} ${num(e.r) == null ? '' : fmtR(num(e.r))}</a>`).join('') : '<span class="muted small">—</span>'}</div>`).join('')}</div>
      </section>
      <section class="panel"><div class="panel-h"><h2 class="h3">Setups per window</h2></div>
        ${Object.keys(win).length ? `<dl class="kv">${Object.entries(win).sort((a, z) => z[1] - a[1]).map(([w, n]) => `<div><dt>${esc(w)}</dt><dd>${n}</dd></div>`).join('')}</dl>` : '<p class="muted">Nothing logged this week.</p>'}
      </section>
    </div>
    <form class="panel" id="wkform">
      <h2 class="h3">The week's profile</h2>
      <p class="muted small">Which day made the week's high and low on the chart you follow? Over time this shows you the weekly templates.</p>
      <div class="j-grid">${sel('highDay', "Day of the week's high")}${sel('lowDay', "Day of the week's low")}</div>
      <div class="form-row"><label for="wk-note">What went well, and what to repeat</label><textarea id="wk-note" data-w="note" rows="4" placeholder="I waited for the run on Tuesday and Wednesday and stood aside on FOMC…">${esc(rev.note || '')}</textarea></div>
      <button class="btn primary" type="submit">${icon('check')} Save the review</button>
    </form>`;
  $('#wkform').onsubmit = (ev) => {
    ev.preventDefault();
    const out = { ...rev, id: wkId, kind: 'week', week: mon, date: mon };
    for (const inp of $$('[data-w]')) out[inp.dataset.w] = inp.value.trim();
    P.saveJournal(out);
    toast(`${icon('check')}<span>Weekly review saved</span>`);
  };
}

// ----------------------------------------------------------------------------------------------- csv
function downloadCsv(all) {
  const keys = ['date', 'instrument', 'bias', 'draw', 'news', 'window', 'liquidity', 'mssTime', 'fvgTf', 'side', 'entry', 'stop', 'targets', 'mssToRetrace', 'entryToTarget', 'heatR', 'r', 'score', 'source', 'note'];
  const cell = (v) => {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [keys.join(','), ...all.map((e) => keys.map((k) => cell(e[k])).join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = `chart-dojo-journal-${P.today()}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}
