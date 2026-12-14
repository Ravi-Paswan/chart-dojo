// News days: every real CPI, PPI, non-farm payrolls and FOMC day since 2020, opened in Market replay with that
// release's guided mission. Routes: #/news and #/news/<KIND>.

import * as P from '../progress.js';
import { $, $$, esc, icon, setChrome, view, fmtR, pageHead, plural, srcChip } from '../ui.js';
import { SYMBOLS, symbolById, nyYmd } from '../replay.js';
import { sessionHash, missionHash, dateLabel } from './replay.js';
import { KINDS, KIND_IDS, NEWS_DAYS, NEWS_RULES, daysOf, newsMissionFor } from '../news.js';

const SYM_KEY = 'chartdojo.newsSymbol';

export function news(kindArg) {
  setChrome('main', 'practice');
  const kind = KIND_IDS.includes(String(kindArg || '').toUpperCase()) ? String(kindArg).toUpperCase() : '';
  let symId = localStorage.getItem(SYM_KEY);
  if (!symbolById(symId)) symId = SYMBOLS[0].id;

  // what you've already played, by NY date
  const played = new Map();
  for (const r of P.replayList()) {
    if (!String(r.mission || '').startsWith('news-')) continue;
    const d = nyYmd(r.origin);
    const o = played.get(d) || { n: 0, r: 0, sessions: 0 };
    o.sessions++;
    o.n += r.n || 0;
    o.r += r.r || 0;
    played.set(d, o);
  }
  const perKind = Object.fromEntries(KIND_IDS.map((k) => {
    const list = P.replayList().filter((r) => r.mission === newsMissionFor(k).id);
    return [k, { sessions: list.length, r: list.reduce((a, x) => a + (x.r || 0), 0), trades: list.reduce((a, x) => a + (x.n || 0), 0) }];
  }));

  view().innerHTML = `
    ${pageHead('News days', 'Replay real CPI, PPI, jobs-report and FOMC days minute by minute, with the release marked on the chart and the course\'s checklist beside it.')}
    <div class="news-top">
      <details class="panel news-rules" ${matchMedia('(min-width: 900px)').matches ? 'open' : ''}>
        <summary class="panel-h"><h2 class="h3">${icon('bolt')} The course's news rules <span class="muted small">${NEWS_RULES.length}</span></h2>${icon('down', 'caret')}</summary>
        <ul>${NEWS_RULES.map((r) => `<li><span>${esc(r.t)}</span>${srcChip(r.src)}</li>`).join('')}</ul>
      </details>
      <section class="panel news-about">
        <div class="panel-h"><h2 class="h3">${icon('replay')} Real dates, real prices</h2></div>
        <p class="small">The days are the actual release dates: CPI, PPI and the jobs report (NFP) come from the St. Louis Fed's release archive, FOMC meetings from the Federal Reserve's calendar. CPI, PPI and NFP come out at <b>08:30</b> New York; the FOMC statement at <b>14:00</b>, with the press conference at 14:30.</p>
        <p class="small muted">Prices are Binance crypto, not index futures: Bitcoin and Ether react to US data, but not always as cleanly as ES and NQ. Free intraday futures history doesn't go back far enough. Latest release in the list: ${dateLabel(Date.parse(`${NEWS_DAYS[NEWS_DAYS.length - 1].d}T12:00:00Z`))}.</p>
        <div class="kind-stats">${KIND_IDS.map((k) => `<div><span class="imp imp-${KINDS[k].impact}">${esc(KINDS[k].name)}</span><b>${perKind[k].sessions}</b><span class="muted small">${perKind[k].sessions ? `played · ${fmtR(perKind[k].r)}` : 'played'}</span></div>`).join('')}</div>
      </section>
    </div>

    <div class="news-bar">
      <div class="seg small" role="tablist" aria-label="Release">${['', ...KIND_IDS].map((k) => `<a href="#/news${k ? `/${k}` : ''}" class="${k === kind ? 'on' : ''}" data-kind="${k}">${k ? esc(KINDS[k].name) : 'All'} <span class="muted">${k ? daysOf(k).length : NEWS_DAYS.length}</span></a>`).join('')}</div>
      <label class="rp-sel"><span class="sr">Market</span><select id="news-sym">${SYMBOLS.map((s) => `<option value="${s.id}" ${s.id === symId ? 'selected' : ''}>${esc(s.short)}/USDT</option>`).join('')}</select></label>
      <a class="btn primary" id="news-rand" data-testid="news-random">${icon('review')} Random ${kind ? esc(KINDS[kind].name) : 'news'} day</a>
    </div>
    <div class="news-list" id="news-list" data-testid="news-list"></div>`;

  const list = () => {
    const sym = symbolById(symId);
    const days = NEWS_DAYS.filter((x) => (!kind || x.k.includes(kind)) && x.d >= sym.from).slice().reverse();
    const years = [...new Set(days.map((x) => x.d.slice(0, 4)))];
    $('#news-list').innerHTML = years.map((y) => {
      const rows = days.filter((x) => x.d.startsWith(y));
      return `<section class="news-year"><header class="sec-h"><h2>${y}</h2><span class="muted small">${plural(rows.length, 'day')}</span></header>
        <div class="j-list">${rows.map((x) => {
          const k = kind || x.k[0];
          const m = newsMissionFor(k);
          const p = played.get(x.d);
          const at = new Date(`${x.d}T12:00:00Z`);
          return `<a class="j-item news-row" href="${sessionHash(sym.id, x.d, m.from, m.id)}" data-day="${x.d}"${p ? ' data-played' : ''}>
            <span class="j-date"><b>${at.getUTCDate()}</b><span>${at.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })}</span></span>
            <span class="j-main"><span class="j-title">${x.k.map((q) => `<span class="imp imp-${KINDS[q].impact}">${esc(KINDS[q].name)}</span>`).join(' ')} <span class="muted small">${x.k.map((q) => KINDS[q].time).filter((t, i, a) => a.indexOf(t) === i).join(' · ')} NY</span></span>
              <span class="muted small">${dateLabel(at.getTime(), { weekday: 'long' })}${x.k.length > 1 ? ` · opens the ${esc(KINDS[k].name)} mission` : ''}</span></span>
            <span class="j-r ${p ? (p.r > 0 ? 't-bull' : p.r < 0 ? 't-bear' : '') : ''}">${p ? (p.n ? fmtR(p.r) : `${icon('check')}`) : icon('chevron')}</span></a>`;
        }).join('')}</div></section>`;
    }).join('') || '<p class="muted">No news days for this market yet.</p>';
    const rk = kind || KIND_IDS[Math.floor(Math.random() * KIND_IDS.length)];
    $('#news-rand').href = missionHash(newsMissionFor(rk).id, sym.id);
  };
  $('#news-sym').onchange = (e) => {
    symId = e.target.value;
    localStorage.setItem(SYM_KEY, symId);
    list();
  };
  list();
  window.dojo._news = { kind, count: () => $$('.news-row').length };
}
