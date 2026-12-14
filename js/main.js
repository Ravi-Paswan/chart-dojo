// Chart Dojo Pro — app shell: sidebar / tab bar, routing, keyboard shortcuts, service worker.

import * as P from './progress.js';
import { DRILLS } from './drills.js';
import { $, esc, icon, leave, toast } from './ui.js';
import { makeQ, specFromKey } from './specs.js';
import { applyTheme, themeToggle } from './theme.js';
import { today, course, topics, lesson, unitTest, review, daily } from './views/learn.js';
import { practice, drillRun, conceptRun, sim, speed, survival } from './views/practice.js';
import { tools } from './views/tools.js';
import { reference, profile, more } from './views/reference.js';
import { day } from './views/day.js';
import { journal } from './views/journal.js';
import { replay } from './views/replay.js';
import { news } from './views/news.js';

const NAV = [
  ['today', '#/', 'Today', 'today'],
  ['course', '#/course', 'Course', 'course'],
  ['practice', '#/practice', 'Practice', 'practice'],
  ['journal', '#/journal', 'Journal', 'journal'],
  ['tools', '#/tools', 'Tools', 'tools'],
  ['reference', '#/ref', 'Reference', 'reference'],
];
const TABBAR = ['today', 'course', 'practice', 'journal'];

function shell() {
  document.getElementById('side').innerHTML = `
    <a class="brand" href="#/" aria-label="Chart Dojo Pro home">${logo()}</a>
    <nav class="side-nav" aria-label="Main">${NAV.map(([id, href, name]) => `<a href="${href}" data-nav="${id}">${name}</a>`).join('')}</nav>
    <div class="side-foot" data-side-foot></div>`;
  document.getElementById('tabbar').innerHTML = NAV.filter((n) => TABBAR.includes(n[0])).map(([id, href, name]) => `<a href="${href}" data-nav="${id}">${name}</a>`).join('') + `<a href="#/more" data-nav="more">More</a>`;
  renderStats();
}

/** The wordmark: serif name, a row of candle bars with the last one in the accent dot colour. */
export function logo() {
  return `<span class="wordmark">Chart Dojo<span class="bars" aria-hidden="true"><i style="height:9px"></i><i style="height:15px"></i><i style="height:7px"></i><i style="height:12px"></i><i style="height:16px"></i></span></span>`;
}

function renderStats() {
  const lv = P.level();
  const due = P.srsStats().due;
  const streak = P.streak();
  const date = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const pill = `<a class="datepill" href="#/me" data-nav="profile" title="${esc(lv.title)} · ${P.xpOn(P.today())}/${P.get().settings.goal} XP today"><span class="dot"></span>${date}<span class="sep">·</span><span class="dstreak">Lv ${lv.L} · ${streak} day streak</span></a>`;
  const dueHtml = due ? `<a class="datepill due" href="#/review">${due} due</a>` : '';
  const foot = document.querySelector('[data-side-foot]');
  if (foot) foot.innerHTML = `${dueHtml}${pill}${themeToggle('sm')}`;
  const mob = document.getElementById('mobbar');
  if (mob) mob.innerHTML = `<a class="brand" href="#/">${logo()}</a><div class="mob-stats">${dueHtml}<a class="datepill" href="#/me"><span class="dot"></span>Lv ${lv.L} · ${streak}d</a>${themeToggle('sm')}</div>`;
}

const ROUTES = {
  '': () => today(),
  course: (b) => course(b),
  topics: (b) => topics(b),
  lesson: (b) => lesson(b),
  test: (b) => unitTest(b),
  review: () => review(),
  daily: () => daily(),
  practice: () => practice(),
  arcade: () => practice(),
  drill: (b) => drillRun(b),
  drills: (b) => conceptRun(b),
  sim: () => sim(),
  speed: () => speed(),
  survival: () => survival(),
  day: (b, c) => day(b, c),
  replay: (b, c, d) => replay(b, c, d),
  news: (b) => news(b),
  journal: (b, c) => journal(b, c),
  tools: (b) => tools(b || 'clock'),
  ref: (b) => reference(b || 'sheet'),
  sheet: () => reference('sheet'),
  me: () => profile(),
  more: () => more(),
};

function route() {
  leave();
  window.dojo._quiz = null;
  window.dojo._sim = null;
  window.dojo._day = null;
  window.dojo._replay = null;
  const [, a = '', b = '', c = '', d = ''] = location.hash.split('/');
  const fn = ROUTES[a] || ROUTES[''];
  fn(decodeURIComponent(b), decodeURIComponent(c), decodeURIComponent(d));
  renderStats();
  window.scrollTo(0, 0);
  document.getElementById('view').focus({ preventScroll: true });
}

window.dojo = { P, DRILLS, makeQ, specFromKey, route, _quiz: null, _sim: null, _day: null };
applyTheme();
shell();
P.onChange(() => {
  if (document.body.dataset.mode === 'main') renderStats();
});
window.addEventListener('hashchange', route);
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input,select,textarea')) return;
  const qz = window.dojo._quiz;
  if (!qz) return;
  if (e.key === 'Enter') {
    const b = $('.q-check');
    if (b && !b.disabled && !b.hidden) {
      e.preventDefault();
      b.click();
    }
  } else if (/^[1-9]$/.test(e.key)) {
    document.querySelectorAll('.q-options .opt')[Number(e.key) - 1]?.click();
  } else if (e.key.startsWith('Arrow')) {
    const btn = document.querySelector(`[data-n="${{ ArrowLeft: '-1,0', ArrowRight: '1,0', ArrowUp: '0,1', ArrowDown: '0,-1' }[e.key]}"]`);
    if (btn) {
      e.preventDefault();
      btn.click();
    }
  }
});
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) toast('A new version is ready · <button type="button" class="link" onclick="location.reload()">Reload</button>');
      });
    });
  }).catch(() => {});
}
