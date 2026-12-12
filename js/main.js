// Chart Dojo Pro — app shell: sidebar / tab bar, routing, keyboard shortcuts, service worker.

import * as P from './progress.js';
import { DRILLS } from './drills.js';
import { $, esc, icon, ring, leave, toast } from './ui.js';
import { makeQ, specFromKey } from './specs.js';
import { applyTheme, themeToggle } from './theme.js';
import { today, course, lesson, unitTest, review, daily } from './views/learn.js';
import { practice, drillRun, conceptRun, sim, speed, survival } from './views/practice.js';
import { tools } from './views/tools.js';
import { reference, profile, more } from './views/reference.js';
import { day } from './views/day.js';
import { journal } from './views/journal.js';
import { replay } from './views/replay.js';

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
    <a class="brand" href="#/" aria-label="Chart Dojo Pro home">${logo()}<span>Chart Dojo<b>Pro</b></span></a>
    <nav class="side-nav" aria-label="Main">${NAV.map(([id, href, name, ic]) => `<a href="${href}" data-nav="${id}">${icon(ic)}<span>${name}</span></a>`).join('')}</nav>
    <div class="side-foot" data-side-foot></div>`;
  document.getElementById('tabbar').innerHTML = NAV.filter((n) => TABBAR.includes(n[0])).map(([id, href, name, ic]) => `<a href="${href}" data-nav="${id}">${icon(ic)}<span>${name}</span></a>`).join('') + `<a href="#/more" data-nav="more">${icon('more')}<span>More</span></a>`;
  renderStats();
}

export function logo() {
  return `<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" class="logo-bg"/><path d="M10 7v18M16 5v22M22 9v14" class="logo-w"/><rect x="7.5" y="11" width="5" height="9" rx="1.2" class="logo-b1"/><rect x="13.5" y="8" width="5" height="12" rx="1.2" class="logo-b2"/><rect x="19.5" y="13" width="5" height="7" rx="1.2" class="logo-b1"/></svg>`;
}

function renderStats() {
  const lv = P.level();
  const due = P.srsStats().due;
  const html = `<a class="me-chip" href="#/me" data-nav="profile">${ring(lv.pct, 34, 3, String(lv.L))}<span class="grow"><b>${esc(lv.title)}</b><span class="muted small">${icon('flame')} ${P.streak()} · ${P.xpOn(P.today())}/${P.get().settings.goal} XP</span></span></a>`;
  const foot = document.querySelector('[data-side-foot]');
  if (foot) foot.innerHTML = `<div class="theme-row"><span>Theme</span>${themeToggle()}</div>${due ? `<a class="due-chip" href="#/review">${icon('review')}<span>${due} review card${due === 1 ? '' : 's'} due</span></a>` : ''}${html}`;
  const mob = document.getElementById('mobbar');
  if (mob) mob.innerHTML = `<a class="brand" href="#/">${logo()}<span>Chart Dojo<b>Pro</b></span></a><div class="mob-stats">${themeToggle('sm')}${due ? `<a class="chip" href="#/review">${icon('review')}${due}</a>` : ''}<a class="chip" href="#/me">${icon('flame')}${P.streak()}</a><a class="chip lv" href="#/me">Lv ${lv.L}</a></div>`;
}

const ROUTES = {
  '': () => today(),
  course: (b) => course(b),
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
