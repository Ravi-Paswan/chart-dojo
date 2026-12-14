// Reference (cheat sheet, glossary, episode guide), Profile and the phone "More" hub.

import { UNITS, LESSONS, CONCEPTS, GLOSSARY, EPISODES, PLAYLIST, lessonById } from '../content.js';
import { inline } from '../md.js';
import * as P from '../progress.js';
import { $, $$, esc, icon, ring, srcChip, setChrome, view, pageHead, toast, plural, DISCLAIMER, fmtR } from '../ui.js';
import { deviceZone, zoneLabel } from '../session.js';
import { sound } from '../fx.js';
import { applyTheme } from '../theme.js';

const unitNo = (u) => String(UNITS.indexOf(u)).padStart(2, '0');

export function reference(tab = 'sheet') {
  setChrome('main', 'reference');
  const tabs = [['sheet', 'Cheat sheet', 'reference'], ['glossary', 'Glossary', 'search'], ['episodes', 'Episodes', 'play']];
  if (!tabs.some((t) => t[0] === tab)) tab = 'sheet';
  let body = '';
  if (tab === 'glossary') {
    const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
    body = `<div class="search-box">${icon('search')}<input class="search" id="ref-search" type="search" placeholder="Search ${GLOSSARY.length} terms" data-search aria-label="Search the glossary"></div>
      <dl class="glossary">${sorted.map((g) => `<div class="g-item" data-text="${esc((g.term + ' ' + g.def).toLowerCase())}"><dt>${esc(g.term)}</dt><dd><p>${inline(g.def)}</p><div class="g-links">${srcChip(g.src)}${lessonById(g.lesson) ? `<a class="tag" href="#/lesson/${g.lesson}">${esc(lessonById(g.lesson).title)}</a>` : ''}</div></dd></div>`).join('')}</dl>`;
  } else if (tab === 'episodes') {
    body = `<p class="muted">All ${EPISODES.length} episodes, each with the lessons that cite it and short study notes. Watch alongside the course; links open YouTube.</p>${PLAYLIST?.notesNote ? `<p class="muted small">${esc(PLAYLIST.notesNote)}</p>` : ''}
      <ol class="episodes">${EPISODES.map((e) => `<li class="ep"><div class="ep-no">${e.ep}</div><div class="ep-body"><div class="ep-topic">${esc(e.topic)}</div><div class="muted small">${esc(e.duration)} · ${esc(e.published)}</div><p>${esc(e.summary)}</p>
        ${e.notes?.length ? `<details class="ep-notes"><summary>${icon('course')} Study notes <span class="muted">· ${e.notes.length}</span></summary><ul>${e.notes.map((n) => `<li>${inline(n)}</li>`).join('')}</ul></details>` : ''}
        <div class="g-links"><a class="src-chip" href="${esc(e.url)}" target="_blank" rel="noopener">${icon('play')}Watch</a>${(e.lessons || []).map((id) => lessonById(id)).filter(Boolean).map((l) => `<a class="tag" href="#/lesson/${l.id}">${esc(l.title)}</a>`).join('')}</div></div></li>`).join('')}</ol>`;
  } else {
    body = `<div class="search-box">${icon('search')}<input class="search" id="ref-search" type="search" placeholder="Search the rules" data-search aria-label="Search the cheat sheet"></div>
      ${UNITS.map((u) => `<section class="sheet-unit" style="--u:${u.color}"><h2 class="sheet-h"><span class="unit-no">${unitNo(u)}</span>${esc(u.title)}</h2>
        <div class="sheet-grid">${u.lessons.map((l) => `<article class="sheet-item" data-text="${esc((l.title + ' ' + l.rules.join(' ')).toLowerCase())}"><h3>${esc(l.title)}${P.get().lessons[l.id] ? icon('check', 'ok') : ''}</h3>
          <ul>${l.rules.map((x) => `<li>${inline(x)}</li>`).join('')}</ul><div class="g-links">${l.src.slice(0, 2).map(srcChip).join('')}</div></article>`).join('')}</div></section>`).join('')}`;
  }
  view().innerHTML = `
    ${pageHead('Reference', 'Every rule, term and episode in one place.')}
    <nav class="seg" aria-label="Reference sections">${tabs.map(([id, name, ic]) => `<a href="#/ref/${id}" class="${id === tab ? 'on' : ''}">${icon(ic)}<span>${name}</span></a>`).join('')}</nav>
    <div class="ref-body" data-tab="${tab}">${body}</div>
    ${DISCLAIMER}`;
  const search = $('[data-search]');
  if (search) search.oninput = () => {
    const t = search.value.trim().toLowerCase();
    $$('[data-text]').forEach((el) => (el.hidden = !!t && !el.dataset.text.includes(t)));
    $$('.sheet-unit').forEach((s) => (s.hidden = !!t && !s.querySelector('[data-text]:not([hidden])')));
  };
}

export function more() {
  setChrome('main', 'more');
  view().innerHTML = `
    ${pageHead('More')}
    <div class="link-list">
      <a class="link-card" href="#/tools">${icon('tools')}<div><b>Tools</b><span>Session clock, position size, stop manager, drawdown</span></div>${icon('chevron')}</a>
      <a class="link-card" href="#/ref">${icon('reference')}<div><b>Reference</b><span>Cheat sheet, glossary, episode guide</span></div>${icon('chevron')}</a>
      <a class="link-card" href="#/me">${icon('profile')}<div><b>Profile</b><span>Stats, mastery, badges, settings, move your progress</span></div>${icon('chevron')}</a>
    </div>`;
}

const ZONES = ['Asia/Kolkata', 'Europe/London', 'Europe/Berlin', 'Asia/Dubai', 'Asia/Singapore', 'Australia/Sydney', 'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'UTC'];

export function profile() {
  setChrome('main', 'profile');
  const s = P.get();
  const xp = P.totalXp();
  const lv = P.level(xp);
  const done = Object.keys(s.lessons).length;
  const st = P.srsStats();
  let r = 0;
  let w = 0;
  for (const id of Object.keys(CONCEPTS)) {
    const m = P.mastery(id);
    r += m.r;
    w += m.w;
  }
  const dz = deviceZone();
  const zones = [...new Set([dz, ...ZONES])];
  view().innerHTML = `
    ${pageHead('Profile')}
    <section class="prof-head">
      ${ring(lv.pct, 76, 6, String(lv.L))}
      <div class="grow"><div class="prof-title">${esc(lv.title)}</div><div class="muted">${xp.toLocaleString('en-US')} XP · ${lv.to - xp} XP to level ${lv.L + 1}</div></div>
    </section>
    <div class="stat-grid">
      <div class="stat"><b>${P.streak()}</b><span>day streak</span></div>
      <div class="stat"><b>${done}<small>/${LESSONS.length}</small></b><span>lessons</span></div>
      <div class="stat"><b>${r + w ? Math.round((r / (r + w)) * 100) : 0}%</b><span>accuracy</span></div>
      <div class="stat"><b>${fmtR(P.simR() + P.daySum('r'))}</b><span>simulated R</span></div>
    </div>

    <div class="two-col">
      <section class="panel">
        <header class="panel-h"><h2>Review queue</h2><span class="muted small">${st.due ? `${st.due} due now` : 'Nothing due'}</span></header>
        <div class="srs-boxes">${st.boxes.map((n, k) => `<div><b>${n}</b><span>Box ${k + 1}</span><small>${P.BOX_DAYS[k]}d</small></div>`).join('')}</div>
        <p class="muted small">A right answer moves a card up a box, so it comes back later (1, 2, 4, 8, 16 days). A miss sends it back to box 1.</p>
      </section>
      <section class="panel">
        <header class="panel-h"><h2>Badges</h2><span class="muted small">${P.BADGES.filter((b) => s.badges[b.id]).length} of ${P.BADGES.length}</span></header>
        <div class="badges">${P.BADGES.map((b) => `<div class="badge ${s.badges[b.id] ? 'on' : ''}" title="${esc(b.desc)}">${icon(b.icon)}<b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div>
      </section>
    </div>

    <section class="panel">
      <header class="panel-h"><h2>Mastery</h2><span class="muted small">Share of right answers per concept</span></header>
      <div class="mastery">${Object.entries(CONCEPTS).map(([id, cc]) => {
        const m = P.mastery(id);
        const pct = m.pct == null ? 0 : m.pct * 100;
        return `<a class="m-row" href="#/drills/${id}"><span>${esc(cc.name)}</span><span class="bar small ${m.pct != null && m.pct < 0.6 ? 'weak' : ''}"><i style="width:${pct.toFixed(0)}%"></i></span><span class="muted small num">${m.r + m.w ? `${Math.round(pct)}% · ${m.r + m.w}` : '–'}</span></a>`;
      }).join('')}</div>
    </section>

    <div class="two-col">
      <section class="panel settings">
        <header class="panel-h"><h2>Settings</h2></header>
        <label class="row" for="set-theme"><span>Appearance</span><select id="set-theme" data-set="theme">${[['dark', 'Dark'], ['light', 'Light'], ['system', 'Match device']].map(([v, l]) => `<option value="${v}" ${s.settings.theme === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="row" for="set-zone"><span>Your time zone<small>Shown next to New York time</small></span><select id="set-zone" data-set="zone">${zones.map((z) => `<option value="${z}" ${(s.settings.zone || dz) === z ? 'selected' : ''}>${esc(z.replace('_', ' '))} (${esc(zoneLabel(z))})</option>`).join('')}</select></label>
        <label class="row" for="set-goal"><span>Daily XP goal</span><select id="set-goal" data-set="goal">${[30, 50, 100, 200].map((g) => `<option value="${g}" ${s.settings.goal === g ? 'selected' : ''}>${g} XP</option>`).join('')}</select></label>
        <label class="row" for="set-sound"><span>Sound effects</span><input id="set-sound" type="checkbox" class="switch" data-set="sound" ${s.settings.sound ? 'checked' : ''}></label>
        <label class="row" for="set-haptics"><span>Vibration</span><input id="set-haptics" type="checkbox" class="switch" data-set="haptics" ${s.settings.haptics ? 'checked' : ''}></label>
        <button class="btn danger small" type="button" data-act="reset">${icon('trash')} Reset all progress</button>
      </section>
      <section class="panel transfer">
        <header class="panel-h"><h2>Move your progress</h2></header>
        <p class="small">Progress, journal and tool inputs are saved on this device. To continue elsewhere, copy your code here and paste it there. Both devices' progress is combined.</p>
        <div class="inline">
          <button class="btn primary" type="button" data-act="export" data-testid="export">${icon('copy')} Copy my code</button>
          <button class="btn ghost" type="button" data-act="import" data-testid="import">Paste a code</button>
        </div>
        <textarea class="code-box" id="code-box" data-testid="code-box" rows="4" placeholder="Your code appears here, or paste one from another device" hidden></textarea>
        <button class="btn primary" type="button" data-act="apply" data-testid="apply-code" hidden>Add this progress</button>
        ${s.migratedFrom === 1 ? '<p class="muted small">Your XP, streak, badges and stats came over from the original Chart Dojo. The course is new, so lessons start fresh.</p>' : ''}
      </section>
    </div>
    ${DISCLAIMER}`;
  $$('[data-set]').forEach((inp) => (inp.onchange = () => {
    const k = inp.dataset.set;
    P.setSetting(k, inp.type === 'checkbox' ? inp.checked : k === 'goal' ? Number(inp.value) : inp.value);
    if (k === 'theme') applyTheme();
  }));
  const box = $('.code-box');
  const apply = $('[data-act=apply]');
  $('[data-act=export]').onclick = async () => {
    box.hidden = false;
    apply.hidden = true;
    box.value = P.exportCode();
    box.select();
    try {
      await navigator.clipboard.writeText(box.value);
      toast(`${icon('copy')}<span>Code copied. On the other device: Profile → Paste a code.</span>`);
    } catch {
      toast('Select the code and copy it.');
    }
  };
  $('[data-act=import]').onclick = () => {
    box.hidden = false;
    apply.hidden = false;
    box.value = '';
    box.focus();
  };
  apply.onclick = () => {
    if (P.importCode(box.value)) {
      sound('win');
      toast(`${icon('check')}<span>Progress added.</span>`);
      profile();
    } else {
      sound('bad');
      toast('That code did not work. Copy the whole thing, starting with DOJO.');
    }
  };
  $('[data-act=reset]').onclick = () => {
    if (confirm('Reset ALL progress (XP, lessons, review queue, journal, badges) on this device? This cannot be undone.')) {
      P.resetAll();
      profile();
    }
  };
}

export { plural };
