// Chart Dojo — app shell: routing, screens, the quiz runner, arcade modes and the trade simulator.

import { DRILLS, mcQ } from './drills.js';
import { drawChart } from './chart.js';
import { UNITS, LESSONS, CONCEPTS, lessonById, unitById } from './curriculum.js';
import { makeRng } from './market.js';
import * as P from './progress.js';
import { sound, buzz, confetti } from './fx.js';
import { wick, TIPS_GOOD, TIPS_BAD } from './mascot.js';

const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
const rnd = () => (Math.random() * 2 ** 31) >>> 0;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let cleanup = null; // current screen's teardown (timers, listeners)

// -------------------------------------------------------------------------------------------- helpers

function makeQ(spec, seed = rnd()) {
  if (spec.mc) return mcQ({ ...spec.mc, concept: spec.mc.concept || spec.concept }, seed);
  return DRILLS[spec.drill](seed, spec.args || {});
}
function weighted(r, list) {
  const tot = list.reduce((t, x) => t + (x.w || 1), 0);
  let k = r() * tot;
  for (const x of list) if ((k -= x.w || 1) < 0) return x;
  return list[list.length - 1];
}
function shuffle(a) {
  return makeRng(rnd()).shuffle(a);
}
function unlockedLessons() {
  const s = P.get();
  const done = LESSONS.filter((l) => s.lessons[l.id]);
  const next = P.nextLesson();
  const list = next ? [...done, next] : done;
  return list.length ? list : [LESSONS[0]];
}
function drillPool(lessons) {
  const seen = new Set();
  const out = [];
  for (const l of lessons) for (const d of l.drills) {
    const k = d.drill + JSON.stringify(d.args);
    if (!seen.has(k)) {
      seen.add(k);
      out.push({ ...d, w: 1 });
    }
  }
  return out;
}

function toast(html, kind = '') {
  const t = document.createElement('div');
  t.className = `toast ${kind}`;
  t.innerHTML = html;
  $('#toasts').appendChild(t);
  setTimeout(() => t.classList.add('out'), 2600);
  setTimeout(() => t.remove(), 3100);
}
function gainXp(n) {
  const up = P.addXp(n);
  if (up) {
    sound('level');
    confetti(160);
    toast(`<b>Level ${up.L}!</b> You are now a <b>${esc(up.title)}</b>`, 'gold');
  }
}
function badgeToasts() {
  for (const b of P.checkBadges()) {
    toast(`${b.icon} Badge unlocked: <b>${esc(b.name)}</b>`, 'violet');
  }
}

// -------------------------------------------------------------------------------------------- chrome

function renderTop() {
  const xp = P.totalXp();
  const lv = P.level(xp);
  const st = P.streak();
  const todayXp = P.xpOn(P.today());
  const goal = P.get().settings.goal;
  const pct = Math.min(1, todayXp / goal);
  $('#top').innerHTML = `
    <a href="#/" class="brand" aria-label="Chart Dojo home">${wick('happy', 30, 'brand-wick')}<span>Chart Dojo</span></a>
    <div class="top-stats">
      <span class="pill" title="Day streak">🔥 <b>${st}</b></span>
      <span class="pill ring-pill" title="Daily goal: ${todayXp}/${goal} XP">
        <svg viewBox="0 0 36 36" width="22" height="22"><circle cx="18" cy="18" r="15" class="ring-bg"/><circle cx="18" cy="18" r="15" class="ring-fg" style="stroke-dasharray:${(pct * 94.2).toFixed(1)} 94.2"/></svg>
        <b>${todayXp}</b>
      </span>
      <a href="#/me" class="pill lv-pill" title="${esc(lv.title)}">Lv <b>${lv.L}</b></a>
    </div>`;
}

function setChrome(mode) {
  document.body.dataset.mode = mode; // 'main' shows top bar + nav; 'focus' hides them (quizzes)
  const tab = (location.hash.split('/')[1] || '').split('?')[0];
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('on', a.dataset.tab === (tab || 'learn')));
}

// ---------------------------------------------------------------------------------------------- home

function greeting(xp) {
  const s = P.get();
  const todayXp = P.xpOn(P.today());
  const h = new Date().getHours();
  const hi = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  if (xp === 0) return 'Hi, I’m <b>Wick</b>! 👋 I’ll teach you how <b>smart money</b> moves the chart. Ready?';
  if (todayXp >= s.settings.goal) return `Daily goal smashed! 🎯 <b>${todayXp} XP</b> today. Want to try the <b>Trade Simulator</b>?`;
  const st = P.streak();
  if (st >= 2 && todayXp === 0) return `${hi}! Your <b>🔥 ${st}-day streak</b> is waiting. One lesson keeps it alive!`;
  return `${hi}! <b>${s.settings.goal - todayXp} XP</b> to go for today’s goal. You’ve got this 💪`;
}

function home() {
  setChrome('main');
  const s = P.get();
  const xp = P.totalXp();
  const lv = P.level(xp);
  const next = P.nextLesson();
  const dailyDone = !!s.daily[P.today()];
  const reviewable = LESSONS.some((l) => s.lessons[l.id]);
  view.innerHTML = `
    <section class="hero card">
      <div class="hero-greet">${wick(xp === 0 ? 'wow' : P.xpOn(P.today()) >= s.settings.goal ? 'cheer' : 'happy', 78, 'bob')}<div class="bubble">${greeting(xp)}</div></div>
      <div class="hero-lv">
        <div class="lv-badge">${lv.L}</div>
        <div class="grow">
          <div class="lv-title">${esc(lv.title)}</div>
          <div class="bar"><i style="width:${(lv.pct * 100).toFixed(1)}%"></i></div>
          <div class="muted small">${xp - lv.from} / ${lv.to - lv.from} XP to level ${lv.L + 1}</div>
        </div>
      </div>
      ${next ? `<a class="btn primary big" href="#/lesson/${next.id}" data-testid="continue">${LESSONS.indexOf(next) === 0 ? 'Start learning' : 'Continue'}: ${esc(next.title)} →</a>` : '<div class="done-all">🥋 Every lesson finished. Keep your edge sharp in the Arcade.</div>'}
    </section>

    <div class="quick">
      <a class="card quick-card ${dailyDone ? 'is-done' : ''}" href="#/daily" data-testid="daily">
        <span class="qi">📆</span><b>Daily challenge</b><span class="muted small">${dailyDone ? 'Done today ✓' : '5 questions · +30 XP bonus'}</span>
      </a>
      <a class="card quick-card ${reviewable ? '' : 'is-locked'}" href="${reviewable ? '#/review' : '#/'}">
        <span class="qi">🧠</span><b>Review weak spots</b><span class="muted small">${reviewable ? 'Practise what you miss most' : 'Finish a lesson first'}</span>
      </a>
    </div>

    ${UNITS.map((u, ui) => unitHtml(u, ui)).join('')}

    <p class="disclaimer">Unofficial study tool for concepts popularised by ICT (Inner Circle Trader) and the "Smart Money Concepts" community. Not affiliated with them. Charts are simulated. Educational only, not financial advice. Trading involves risk of loss.</p>`;
}

function unitHtml(u, ui) {
  const s = P.get();
  const doneN = u.lessons.filter((l) => s.lessons[l.id]).length;
  const testOpen = P.testUnlocked(u.id);
  const t = s.tests[u.id];
  return `
    <section class="unit" style="--u:${u.color}">
      <header class="unit-head">
        <div><div class="unit-no">Unit ${ui + 1}</div><h2>${esc(u.title)}</h2><div class="muted small">${esc(u.sub)}</div></div>
        <div class="unit-count">${doneN}/${u.lessons.length}</div>
      </header>
      <div class="path">
        ${u.lessons.map((l, k) => {
          const open = P.lessonUnlocked(l.id);
          const st = s.lessons[l.id]?.stars || 0;
          const isNext = P.nextLesson()?.id === l.id;
          return `<a class="node ${open ? '' : 'is-locked'} ${st ? 'is-done' : ''} ${isNext ? 'is-next' : ''}" style="--x:${[0, 1, 0, -1][k % 4]}" href="${open ? `#/lesson/${l.id}` : '#/'}" data-lesson="${l.id}" aria-label="${esc(l.title)}${open ? '' : ' (locked)'}">
            <span class="node-btn">${open ? l.icon : '🔒'}</span>
            <span class="node-label">${esc(l.title)}</span>
            <span class="stars">${[1, 2, 3].map((n) => `<i class="${n <= st ? 'on' : ''}">★</i>`).join('')}</span>
          </a>`;
        }).join('')}
        <a class="node test ${testOpen ? '' : 'is-locked'} ${t && t.score >= 0.8 ? 'is-done' : ''}" href="${testOpen ? `#/test/${u.id}` : '#/'}" aria-label="Unit test">
          <span class="node-btn">${testOpen ? '🏁' : '🔒'}</span>
          <span class="node-label">Unit test</span>
          <span class="muted small">${t ? `best ${Math.round(t.score * 100)}%` : 'pass with 80%'}</span>
        </a>
      </div>
    </section>`;
}

// -------------------------------------------------------------------------------------------- lesson

function lessonScreen(id) {
  const lesson = lessonById(id);
  if (!lesson || !P.lessonUnlocked(id)) return go('#/');
  setChrome('focus');
  let k = 0;
  const draw = () => {
    const c = lesson.cards[k];
    view.innerHTML = `
      <div class="focus">
        <header class="q-top">
          <a class="q-close" href="#/" aria-label="Close lesson">✕</a>
          <div class="q-bar"><i style="width:${((k + 1) / (lesson.cards.length + 1)) * 100}%"></i></div>
          <span class="q-hud">${lesson.icon}</span>
        </header>
        <article class="lesson-card"><div class="lesson-wick">${wick(k === lesson.cards.length - 1 ? 'wow' : 'think', 52)}</div>
          <div class="muted small">${esc(lesson.title)} · ${k + 1}/${lesson.cards.length}</div>
          <h1>${esc(c.h)}</h1>
          <div class="lesson-text">${c.html}</div>
          ${c.live === 'kz' ? kzTable() : ''}
          ${c.ex ? '<figure class="example"><div class="ex-chart"></div><figcaption><span class="muted small ex-cap"></span><button class="btn ghost small ex-new" type="button">↻ New example</button></figcaption></figure>' : ''}
        </article>
        <footer class="q-foot">
          ${k > 0 ? '<button class="btn ghost" type="button" data-act="back">Back</button>' : '<span></span>'}
          <button class="btn primary" type="button" data-act="next" data-testid="lesson-next">${k < lesson.cards.length - 1 ? 'Next' : 'Practice →'}</button>
        </footer>
      </div>`;
    if (c.ex) {
      const ex = () => {
        const q = makeQ(c.ex);
        drawChart($('.ex-chart'), { candles: q.candles, inst: q.inst, levels: q.levels, ann: [...(q.ann || []).filter((a) => a.t !== 'zone'), ...q.reveal] });
        $('.ex-cap').innerHTML = q.answerLabel && q.kind === 'choice' ? `Answer: <b>${q.answerLabel}</b>` : 'Worked example';
      };
      ex();
      $('.ex-new').onclick = ex;
    }
    $('[data-act=next]').onclick = () => {
      if (k < lesson.cards.length - 1) {
        k++;
        draw();
      } else practice();
    };
    const back = $('[data-act=back]');
    if (back) back.onclick = () => {
      k--;
      draw();
    };
  };
  const practice = () => {
    const mcs = shuffle(lesson.mc).slice(0, 3).map((m) => ({ mc: m, concept: lesson.concept }));
    const r = makeRng(rnd());
    const items = [];
    for (let n = 0; n < 7 - mcs.length; n++) items.push(weighted(r, lesson.drills));
    runQuiz({
      title: lesson.title,
      queue: shuffle([...items, ...mcs]),
      retryWrong: true,
      onFinish: (res) => {
        const stars = res.mistakes === 0 ? 3 : res.mistakes <= 2 ? 2 : 1;
        P.finishLesson(lesson.id, stars);
        gainXp(20 + (stars === 3 ? 10 : 0));
        return { stars, bonus: 20 + (stars === 3 ? 10 : 0), headline: stars === 3 ? 'Flawless!' : 'Lesson complete!' };
      },
    });
  };
  draw();
}

function kzTable() {
  const now = new Date();
  const m = now.toLocaleString('en-US', { timeZone: 'America/New_York', timeZoneName: 'shortOffset' }).match(/GMT([+-]\d+)/);
  const ny = m ? Number(m[1]) * 60 : -300;
  const local = -now.getTimezoneOffset();
  const fmt = (nyMin, off) => {
    const t = (((nyMin - ny + off) % 1440) + 1440) % 1440;
    return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  };
  const rows = [['Asian session', 20 * 60, 24 * 60], ['London killzone', 120, 300], ['New York AM', 420, 600], ['NY Silver Bullet', 600, 660], ['London close', 600, 720]];
  const showLocal = local !== 330;
  return `<table class="kz">
    <thead><tr><th></th><th>New York</th><th>India (IST)</th>${showLocal ? '<th>Your time</th>' : ''}</tr></thead>
    <tbody>${rows.map(([n, a, b]) => `<tr><td>${n}</td><td>${fmt(a, ny)}–${fmt(b, ny)}</td><td><b>${fmt(a, 330)}–${fmt(b, 330)}</b></td>${showLocal ? `<td>${fmt(a, local)}–${fmt(b, local)}</td>` : ''}</tr>`).join('')}</tbody>
  </table>
  <p class="muted small">New York is on ${ny === -240 ? 'summer time (EDT, UTC−4)' : 'winter time (EST, UTC−5)'} today. India doesn’t change its clocks, so these IST times move by an hour when the US does.</p>`;
}

// ------------------------------------------------------------------------------------------- quizzes

/**
 * opts: { title, queue: [spec] | next: () => spec, retryWrong, mode: 'learn'|'test'|'speed'|'survival',
 *         seconds, lives, xpEach, onFinish(res) → {stars?, bonus?, headline, extra?} }
 */
function runQuiz(opts) {
  setChrome('focus');
  const queue = opts.queue ? opts.queue.slice() : [];
  const retried = new Set();
  const mode = opts.mode || 'learn';
  let idx = 0;
  let correct = 0;
  let answered = 0;
  let mistakes = 0;
  let combo = 0;
  let bestCombo = 0;
  let xpEarned = 0;
  let lives = opts.lives || 0;
  let timeLeft = opts.seconds || 0;
  let timer = null;
  let ended = false;
  let q = null;
  let chart = null;
  let sel = null;
  let checked = false;

  const total = () => (opts.queue ? queue.length : 0);
  function hud() {
    if (mode === 'speed') return `⏱ <b class="${timeLeft <= 10 ? 't-bear' : ''}">${timeLeft}s</b> · <b>${correct}</b>`;
    if (mode === 'survival') return `${'❤️'.repeat(lives)}${'🖤'.repeat(Math.max(0, (opts.lives || 0) - lives))} · <b>${correct}</b>`;
    return combo >= 2 ? `🔥 ${combo}` : '';
  }
  function barPct() {
    if (mode === 'speed') return (timeLeft / opts.seconds) * 100;
    if (mode === 'survival') return Math.min(100, (correct % 10) * 10);
    return (idx / Math.max(1, total())) * 100;
  }

  function next() {
    if (ended) return;
    if (opts.queue && idx >= queue.length) return finish();
    const spec = opts.queue ? queue[idx] : opts.next();
    try {
      q = makeQ(spec);
    } catch (err) {
      console.error(err);
      q = makeQ(spec, rnd());
    }
    q._spec = spec;
    sel = null;
    checked = false;
    draw();
  }

  function draw() {
    const isChart = !!q.candles;
    view.innerHTML = `
      <div class="focus quiz" data-kind="${q.kind}">
        <header class="q-top">
          <button class="q-close" type="button" aria-label="Quit">✕</button>
          <div class="q-bar"><i style="width:${barPct()}%"></i></div>
          <span class="q-hud" aria-live="polite">${hud()}</span>
        </header>
        <div class="q-body">
          <p class="q-prompt">${q.prompt}</p>
          ${isChart ? '<div class="q-chart"></div>' : ''}
          ${q.kind === 'candle' || q.kind === 'point' ? `<div class="q-nudge"><span class="muted small">${q.kind === 'candle' ? 'Tap a candle, fine-tune with ◀ ▶' : 'Tap the chart, fine-tune with the arrows'}</span>
            <div class="nudge-btns">
              <button type="button" data-n="-1,0" aria-label="Left">◀</button><button type="button" data-n="1,0" aria-label="Right">▶</button>
              ${q.kind === 'point' ? '<button type="button" data-n="0,1" aria-label="Up">▲</button><button type="button" data-n="0,-1" aria-label="Down">▼</button>' : ''}
            </div></div>` : ''}
          ${q.kind === 'choice' ? `<div class="q-options">${q.options.map((o, k) => `<button type="button" class="opt" data-choice="${esc(o.id)}"><span class="key">${k + 1}</span>${o.label}</button>`).join('')}</div>` : ''}
          ${q.kind === 'zone' ? `<div class="q-options zones">${q.zones.map((z) => `<button type="button" class="opt" data-zone="${z}">Zone ${z}</button>`).join('')}</div>` : ''}
        </div>
        <footer class="q-foot">
          <div class="q-feedback" aria-live="assertive"></div>
          <button class="btn primary q-check" type="button" disabled data-testid="check">Check</button>
        </footer>
      </div>`;
    if (isChart) {
      chart = drawChart($('.q-chart'), {
        candles: q.candles,
        inst: q.inst,
        levels: q.levels,
        ann: [...(q.ann || [])],
        tap: q.kind === 'candle' || q.kind === 'point' || q.kind === 'zone' ? q.kind : null,
        onSelect: (s) => {
          sel = s;
          sound('tap');
          syncSel();
        },
      });
    } else chart = null;
    $('.q-close').onclick = () => {
      if (mode === 'speed' || mode === 'survival' || answered === 0 || confirm('Quit? Progress in this session is lost (XP you earned stays).')) {
        ended = true;
        clearInterval(timer);
        go(opts.exit || '#/');
      }
    };
    view.querySelectorAll('[data-choice]').forEach((b) => (b.onclick = () => {
      if (checked) return;
      sel = { choice: b.dataset.choice };
      sound('tap');
      syncSel();
    }));
    view.querySelectorAll('.q-options [data-zone]').forEach((b) => (b.onclick = () => {
      if (checked) return;
      chart.select({ zone: b.dataset.zone });
    }));
    view.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => {
      if (checked || !chart) return;
      const [dx, dy] = b.dataset.n.split(',').map(Number);
      if (!chart.selection) {
        const n = q.candles.length - 1;
        chart.select(q.kind === 'point' ? { i: n, p: (chart.range.lo + chart.range.hi) / 2 } : { i: n });
      } else chart.nudge(dx, dy);
    }));
    $('.q-check').onclick = () => (checked ? next() : check());
  }

  function syncSel() {
    view.querySelectorAll('[data-choice]').forEach((b) => b.classList.toggle('is-selected', !!sel && sel.choice === b.dataset.choice));
    view.querySelectorAll('.q-options [data-zone]').forEach((b) => b.classList.toggle('is-selected', !!sel && sel.zone === b.dataset.zone));
    $('.q-check').disabled = !sel;
  }

  function check() {
    if (!sel || checked) return;
    checked = true;
    answered++;
    const res = q.check(sel) || { ok: false };
    P.record(q.concept, res.ok);
    if (chart) {
      chart.lock();
      chart.addAnn(q.reveal || []);
    }
    view.querySelectorAll('[data-choice]').forEach((b) => {
      if (b.dataset.choice === q.solve().choice) b.classList.add('is-right');
      else if (sel.choice === b.dataset.choice) b.classList.add('is-wrong');
    });
    view.querySelectorAll('.q-options [data-zone]').forEach((b) => {
      if (b.dataset.zone === q.solve().zone) b.classList.add('is-right');
      else if (sel.zone === b.dataset.zone) b.classList.add('is-wrong');
    });
    const foot = $('.q-foot');
    const fb = $('.q-feedback');
    if (res.ok) {
      correct++;
      combo++;
      bestCombo = Math.max(bestCombo, combo);
      const gain = (opts.xpEach ?? 10) + (mode !== 'speed' && mode !== 'survival' && combo >= 3 ? 5 : 0);
      xpEarned += gain;
      gainXp(gain);
      sound('good');
      buzz(15);
      foot.classList.add('good');
      fb.innerHTML = `${wick('cheer', 46, 'fb-wick')}<b>${TIPS_GOOD[correct % TIPS_GOOD.length]}</b> +${gain} XP ${combo >= 3 ? `· 🔥 ${combo} in a row` : ''}<div class="why">${q.why || ''}</div>`;
    } else {
      mistakes++;
      combo = 0;
      sound('bad');
      buzz([30, 40, 30]);
      foot.classList.add('bad');
      fb.innerHTML = `${wick('sad', 46, 'fb-wick')}<b>${TIPS_BAD[mistakes % TIPS_BAD.length]}</b> ${res.msg || ''}${q.kind === 'choice' && q.answerLabel ? `<div>Answer: <b>${q.answerLabel}</b></div>` : ''}<div class="why">${q.why || ''}</div>`;
      if (mode === 'survival') lives--;
      if (mode === 'speed') timeLeft = Math.max(0, timeLeft - 5);
      if (opts.retryWrong && !retried.has(idx)) {
        retried.add(idx);
        queue.push(q._spec);
      }
    }
    idx++;
    $('.q-hud').innerHTML = hud();
    $('.q-bar i').style.width = `${barPct()}%`;
    const btn = $('.q-check');
    const over = (mode === 'survival' && lives <= 0) || (mode === 'speed' && timeLeft <= 0);
    btn.textContent = over ? 'See results' : opts.queue && idx >= queue.length ? 'Finish' : 'Continue';
    btn.disabled = false;
    if (over) btn.onclick = finish;
    if (mode === 'speed' && !over) setTimeout(() => checked && !ended && $('.q-check') === btn && next(), res.ok ? 450 : 1400);
    btn.focus({ preventScroll: true });
  }

  function finish() {
    if (ended) return;
    ended = true;
    clearInterval(timer);
    const res = { correct, answered, mistakes, bestCombo, xp: xpEarned };
    const out = opts.onFinish ? opts.onFinish(res) || {} : {};
    badgeToasts();
    sound('win');
    if ((out.stars || 0) >= 2 || out.celebrate) confetti();
    const acc = answered ? Math.round((correct / answered) * 100) : 0;
    view.innerHTML = `
      <div class="focus result">
        <div class="result-card card">
          ${wick(out.celebrate || (out.stars || 0) >= 2 ? 'cheer' : 'happy', 104, 'bob')}${out.stars ? `<div class="big-stars">${[1, 2, 3].map((n) => `<i class="${n <= out.stars ? 'on' : ''}" style="--d:${n}">★</i>`).join('')}</div>` : `<div class="result-emoji">${out.emoji || '🏁'}</div>`}
          <h1>${esc(out.headline || 'Done!')}</h1>
          ${out.extra || ''}
          <div class="result-stats">
            <div><b>+${xpEarned + (out.bonus || 0)}</b><span>XP</span></div>
            <div><b>${acc}%</b><span>accuracy</span></div>
            <div><b>${bestCombo}</b><span>best streak</span></div>
          </div>
          <div class="result-actions">
            <a class="btn primary big" href="${out.nextHref || opts.exit || '#/'}" data-testid="result-continue">${esc(out.nextLabel || 'Continue')}</a>
            ${out.retry !== false ? '<button class="btn ghost" type="button" data-act="retry">Play again</button>' : ''}
          </div>
        </div>
      </div>`;
    const rb = $('[data-act=retry]');
    if (rb) rb.onclick = () => route(true);
  }

  if (mode === 'speed') {
    timer = setInterval(() => {
      if (ended) return;
      timeLeft--;
      const h = $('.q-hud');
      if (h) h.innerHTML = hud();
      const b = $('.q-bar i');
      if (b) b.style.width = `${barPct()}%`;
      if (timeLeft <= 5 && timeLeft > 0) sound('tick');
      if (timeLeft <= 0) finish();
    }, 1000);
  }
  cleanup = () => {
    ended = true;
    clearInterval(timer);
  };
  window.dojo._quiz = { get q() { return q; }, select: (s) => { sel = s; if (s && (s.i != null || s.zone)) chart?.select(s, false); syncSel(); }, check, next: () => $('.q-check').click() };
  next();
}

function testScreen(unitId) {
  const u = unitById(unitId);
  if (!u || !P.testUnlocked(unitId)) return go('#/');
  const r = makeRng(rnd());
  const drills = u.lessons.flatMap((l) => l.drills);
  const mcs = shuffle(u.lessons.flatMap((l) => l.mc.map((m) => ({ mc: m, concept: l.concept })))).slice(0, 3);
  const items = Array.from({ length: 7 }, () => weighted(r, drills));
  runQuiz({
    title: `${u.title}: unit test`,
    queue: shuffle([...items, ...mcs]),
    mode: 'test',
    onFinish: (res) => {
      const score = res.correct / Math.max(1, res.answered);
      const pass = score >= 0.8;
      const first = !(P.get().tests[u.id]?.score >= 0.8);
      P.finishTest(u.id, score);
      if (pass && first) gainXp(50);
      return { emoji: pass ? '🏆' : '📚', headline: pass ? 'Unit passed!' : 'Not yet: you need 80%', bonus: pass && first ? 50 : 0, celebrate: pass, extra: `<p class="muted">${pass ? 'The next unit is open.' : 'Review the lessons and try again.'}</p>` };
    },
  });
}

function dailyScreen() {
  const day = P.today();
  const seed = [...day].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
  const r = makeRng(seed);
  const pool = drillPool(unlockedLessons());
  const items = Array.from({ length: 5 }, () => weighted(r, pool));
  runQuiz({
    title: 'Daily challenge',
    queue: items,
    mode: 'daily',
    onFinish: () => {
      const first = !P.get().daily[day];
      if (first) {
        P.markDaily();
        gainXp(30);
      }
      return { emoji: '📆', headline: first ? 'Daily challenge done!' : 'Done again!', bonus: first ? 30 : 0, celebrate: first, extra: '<p class="muted">Come back tomorrow to keep your streak alive 🔥</p>', retry: false };
    },
  });
}

function reviewScreen() {
  const done = LESSONS.filter((l) => P.get().lessons[l.id]);
  if (!done.length) return go('#/');
  const pool = done.flatMap((l) => l.drills.map((d) => {
    const m = P.mastery(l.concept);
    return { ...d, w: 1 + 4 * ((m.w + 1) / (m.r + m.w + 2)) };
  }));
  const r = makeRng(rnd());
  runQuiz({
    title: 'Review',
    queue: Array.from({ length: 8 }, () => weighted(r, pool)),
    mode: 'review',
    onFinish: () => ({ emoji: '🧠', headline: 'Review complete!' }),
  });
}

const SPEED_DRILLS = ['swingTap', 'fvgTap', 'sweepTap', 'eqTap', 'trendMC', 'liqZones', 'pdMC', 'bosTap', 'obTap', 'structMC', 'chochTap', 'dispZones'];
function arcadePool(filter) {
  let pool = drillPool(unlockedLessons());
  if (filter) pool = pool.filter((d) => filter.includes(d.drill));
  if (pool.length < 3) pool = drillPool(LESSONS.slice(0, 6)).filter((d) => !filter || filter.includes(d.drill));
  return pool;
}

function speedScreen() {
  const pool = arcadePool(SPEED_DRILLS);
  const r = makeRng(rnd());
  runQuiz({
    mode: 'speed',
    seconds: 60,
    xpEach: 3,
    exit: '#/arcade',
    next: () => weighted(r, pool),
    onFinish: (res) => {
      const best = P.arcadeMax('speed');
      P.arcadeRecord({ speed: res.correct });
      return { emoji: '⚡', headline: `${res.correct} spotted in 60s`, celebrate: res.correct > best, extra: `<p class="muted">${res.correct > best ? '🎉 New personal best!' : `Best: ${best}`}</p>` };
    },
  });
}

function survivalScreen() {
  const pool = arcadePool();
  const r = makeRng(rnd());
  runQuiz({
    mode: 'survival',
    lives: 3,
    xpEach: 3,
    exit: '#/arcade',
    next: () => weighted(r, pool),
    onFinish: (res) => {
      const best = P.arcadeMax('survival');
      P.arcadeRecord({ survival: res.correct });
      return { emoji: '❤️', headline: `Survived ${res.correct} questions`, celebrate: res.correct > best, extra: `<p class="muted">${res.correct > best ? '🎉 New personal best!' : `Best: ${best}`}</p>` };
    },
  });
}

// ---------------------------------------------------------------------------------------------- arcade

function arcadeScreen() {
  setChrome('main');
  const simR = P.simR();
  view.innerHTML = `
    <h1 class="page-title">Arcade</h1>
    <a class="card arcade-card sim" href="#/sim" data-testid="sim">
      <span class="ai">📊</span>
      <div><b>Trade Simulator</b><p class="muted small">10 live setups. Take the trade or wait, then watch it play out. Score in R.</p><span class="pill">Total ${simR >= 0 ? '+' : ''}${simR}R</span></div>
    </a>
    <a class="card arcade-card" href="#/speed">
      <span class="ai">⚡</span>
      <div><b>Speed Spot</b><p class="muted small">60 seconds. Spot as many FVGs, sweeps and swings as you can. A wrong answer costs 5s.</p><span class="pill">Best ${P.arcadeMax('speed')}</span></div>
    </a>
    <a class="card arcade-card" href="#/survival">
      <span class="ai">❤️</span>
      <div><b>Survival</b><p class="muted small">Mixed questions from everything you’ve unlocked. Three lives.</p><span class="pill">Best ${P.arcadeMax('survival')}</span></div>
    </a>
    <p class="muted small center">Arcade questions come from the lessons you’ve unlocked.</p>`;
}

function simScreen() {
  setChrome('focus');
  const ROUNDS = 10;
  let round = 0;
  let totalR = 0;
  let decisionsRight = 0;
  let waits = 0;
  const equity = [0];
  let ended = false;
  let anim = null;

  const outcome = (q, side) => {
    const fut = q.full.slice(q.decision + 1);
    const entry = q.candles[q.candles.length - 1].c;
    let stop;
    let target;
    if (side === q.trade.side) {
      stop = q.trade.stop;
      target = q.trade.target;
    } else {
      // wrong-way trade: stop beyond the recent extreme, target 2R
      const recent = q.candles.slice(-10);
      stop = side === 'long' ? Math.min(...recent.map((c) => c.l)) - 0.35 : Math.max(...recent.map((c) => c.h)) + 0.35;
      target = entry + (entry - stop) * 2;
    }
    const risk = Math.abs(entry - stop);
    for (let k = 0; k < fut.length; k++) {
      const c = fut[k];
      const hitStop = side === 'long' ? c.l <= stop : c.h >= stop;
      const hitTgt = side === 'long' ? c.h >= target : c.l <= target;
      if (hitStop) return { R: -1, at: k, entry, stop, target };
      if (hitTgt) return { R: Math.round((Math.abs(target - entry) / risk) * 10) / 10, at: k, entry, stop, target };
    }
    const last = fut[fut.length - 1].c;
    return { R: Math.round((((side === 'long' ? 1 : -1) * (last - entry)) / risk) * 10) / 10, at: fut.length - 1, entry, stop, target };
  };

  const header = () => `
    <header class="q-top">
      <a class="q-close" href="#/arcade" aria-label="Quit simulator">✕</a>
      <div class="q-bar"><i style="width:${(round / ROUNDS) * 100}%"></i></div>
      <span class="q-hud">${round + (round < ROUNDS ? 1 : 0)}/${ROUNDS} · <b class="${totalR >= 0 ? 't-bull' : 't-bear'}">${totalR >= 0 ? '+' : ''}${totalR.toFixed(1)}R</b></span>
    </header>`;

  function play() {
    if (ended) return;
    if (round >= ROUNDS) return summary();
    const q = DRILLS.setupMC(rnd(), { hints: false });
    view.innerHTML = `
      <div class="focus quiz">
        ${header()}
        <div class="q-body">
          <p class="q-prompt">${q.prompt} <span class="muted small">(${q.inst.name} · ${q.inst.tf})</span></p>
          <div class="q-chart"></div>
          <div class="q-options sim-opts">
            <button type="button" class="opt long" data-side="long">▲ Long</button>
            <button type="button" class="opt short" data-side="short">▼ Short</button>
            <button type="button" class="opt" data-side="wait">⏸ Wait</button>
          </div>
        </div>
        <footer class="q-foot"><div class="q-feedback" aria-live="assertive"></div><button class="btn primary q-check" type="button" hidden>Next setup</button></footer>
      </div>`;
    drawChart($('.q-chart'), { candles: q.candles, inst: q.inst, ann: [] });
    view.querySelectorAll('[data-side]').forEach((b) => (b.onclick = () => decide(q, b.dataset.side)));
    window.dojo._sim = { q, decide: (s) => decide(q, s) };
  }

  function decide(q, side) {
    view.querySelectorAll('[data-side]').forEach((b) => {
      b.disabled = true;
      b.classList.toggle('is-selected', b.dataset.side === side);
    });
    const right = (q.setupKind === 'valid' ? q.trade.side : 'wait') === side;
    if (right) decisionsRight++;
    P.record('model', right);
    if (right) gainXp(15);
    sound(right ? 'good' : 'bad');
    let res = null;
    if (side !== 'wait') res = outcome(q, side);
    const tradeAnn = res
      ? [
          { t: 'hline', p: res.entry, label: 'entry', color: 'blue', dash: false, from: q.decision },
          { t: 'hline', p: res.stop, label: 'stop', color: 'bear', from: q.decision },
          { t: 'hline', p: res.target, label: 'target', color: 'bull', from: q.decision },
        ]
      : [];
    const ann = [...q.reveal, ...tradeAnn];
    const levels = res ? [res.stop, res.target] : [];
    let k = q.candles.length;
    const stopAt = res ? q.decision + 1 + res.at + 3 : q.full.length;
    const end = Math.min(q.full.length, stopAt);
    clearInterval(anim);
    anim = setInterval(() => {
      if (ended || !$('.q-chart')) return clearInterval(anim);
      k++;
      drawChart($('.q-chart'), { candles: q.full.slice(0, k), inst: q.inst, ann, levels });
      if (k >= end) {
        clearInterval(anim);
        settle(q, side, res, right);
      }
    }, 90);
  }

  function settle(q, side, res, right) {
    const R = res ? res.R : 0;
    totalR = Math.round((totalR + R) * 10) / 10;
    equity.push(totalR);
    if (side === 'wait' && right) waits++;
    P.arcadeRecord({ simGain: Math.max(0, R), simLoss: Math.max(0, -R), simN: 1, simWaits: side === 'wait' && right ? 1 : 0 });
    round++;
    const foot = $('.q-foot');
    foot.classList.add(right ? 'good' : 'bad');
    const idea = q.setupKind === 'valid' ? `This was a <b>valid ${q.trade.side}</b> setup.` : 'There was <b>no valid setup</b>: no market structure shift.';
    const result = res ? `Result: <b class="${R >= 0 ? 't-bull' : 't-bear'}">${R >= 0 ? '+' : ''}${R}R</b>.` : 'You stayed flat: <b>0R</b>.';
    let lesson = '';
    if (right && R < 0) lesson = 'Right decision, losing trade. That happens. The edge plays out over many trades.';
    else if (!right && R > 0) lesson = 'It paid this time, but it wasn’t the model. Lucky trades build bad habits.';
    $('.q-feedback').innerHTML = `<b>${right ? 'Good decision' : 'Off-model'}</b>${right ? ' +15 XP' : ''}. ${idea} ${result}${lesson ? `<div class="why">${lesson}</div>` : ''}<div class="why">${q.why}</div>`;
    $('.q-hud').innerHTML = `${round}/${ROUNDS} · <b class="${totalR >= 0 ? 't-bull' : 't-bear'}">${totalR >= 0 ? '+' : ''}${totalR.toFixed(1)}R</b>`;
    const btn = $('.q-check');
    btn.hidden = false;
    btn.textContent = round >= ROUNDS ? 'See results' : 'Next setup';
    btn.onclick = play;
    btn.focus({ preventScroll: true });
  }

  function summary() {
    ended = true;
    badgeToasts();
    sound('win');
    if (totalR > 0) confetti();
    const W = 300;
    const H = 90;
    const lo = Math.min(0, ...equity);
    const hi = Math.max(0.5, ...equity);
    const pts = equity.map((v, i) => `${(i / (equity.length - 1)) * W},${H - 6 - ((v - lo) / (hi - lo)) * (H - 12)}`).join(' ');
    const zeroY = H - 6 - ((0 - lo) / (hi - lo)) * (H - 12);
    view.innerHTML = `
      <div class="focus result">
        <div class="result-card card">
          ${wick(totalR > 0 ? 'cheer' : totalR < 0 ? 'sad' : 'think', 104, 'bob')}
          <h1>${totalR >= 0 ? '+' : ''}${totalR.toFixed(1)}R this session</h1>
          <svg class="equity" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="0" x2="${W}" y1="${zeroY}" y2="${zeroY}" class="eq-zero"/><polyline points="${pts}" class="${totalR >= 0 ? 'eq-up' : 'eq-dn'}"/></svg>
          <div class="result-stats">
            <div><b>${decisionsRight}/${ROUNDS}</b><span>on-model decisions</span></div>
            <div><b>${waits}</b><span>good waits</span></div>
            <div><b>${P.simR() >= 0 ? '+' : ''}${P.simR()}R</b><span>all-time</span></div>
          </div>
          <p class="muted small">Judge yourself on decisions, not on one session’s P&amp;L. On-model trades win more often over time.</p>
          <div class="result-actions"><a class="btn primary big" href="#/arcade">Done</a><button class="btn ghost" type="button" data-act="again">Play again</button></div>
        </div>
      </div>`;
    $('[data-act=again]').onclick = () => route(true);
  }

  cleanup = () => {
    ended = true;
    clearInterval(anim);
  };
  play();
}

// ---------------------------------------------------------------------------------------------- sheet

function sheetScreen() {
  setChrome('main');
  const exFor = {};
  for (const l of LESSONS) for (const c of l.cards) if (c.ex && !exFor[l.concept]) exFor[l.concept] = c.ex;
  view.innerHTML = `
    <h1 class="page-title">Cheat sheet</h1>
    <p class="muted">Every concept on one page. Tap <b>Example</b> to generate a fresh chart.</p>
    <div class="sheet">
      ${Object.entries(CONCEPTS).map(([id, c]) => {
        const m = P.mastery(id);
        return `<details class="card sheet-item" data-concept="${id}">
          <summary><b>${esc(c.name)}</b>${m.pct != null ? `<span class="pill small">${Math.round(m.pct * 100)}%</span>` : ''}</summary>
          <p>${esc(c.short)}</p>
          ${exFor[id] ? '<button class="btn ghost small" type="button" data-ex>Example ↻</button><div class="sheet-chart"></div>' : ''}
        </details>`;
      }).join('')}
    </div>`;
  view.querySelectorAll('[data-ex]').forEach((b) => (b.onclick = () => {
    const item = b.closest('[data-concept]');
    const q = makeQ(exFor[item.dataset.concept]);
    drawChart(item.querySelector('.sheet-chart'), { candles: q.candles, inst: q.inst, levels: q.levels, ann: [...(q.ann || []).filter((a) => a.t !== 'zone'), ...q.reveal] });
  }));
}

// -------------------------------------------------------------------------------------------- profile

function meScreen() {
  setChrome('main');
  const s = P.get();
  const xp = P.totalXp();
  const lv = P.level(xp);
  const done = Object.keys(s.lessons).length;
  let r = 0;
  let w = 0;
  for (const id of Object.keys(CONCEPTS)) {
    const m = P.mastery(id);
    r += m.r;
    w += m.w;
  }
  view.innerHTML = `
    <h1 class="page-title">Profile</h1>
    <section class="card prof-head">
      <div class="lv-badge big">${lv.L}</div>
      <div><div class="lv-title">${esc(lv.title)}</div><div class="muted small">${xp.toLocaleString('en-IN')} XP total</div></div>
    </section>
    <div class="stat-grid">
      <div class="card stat"><b>🔥 ${P.streak()}</b><span>day streak</span></div>
      <div class="card stat"><b>${done}/${LESSONS.length}</b><span>lessons</span></div>
      <div class="card stat"><b>${r + w ? Math.round((r / (r + w)) * 100) : 0}%</b><span>accuracy</span></div>
      <div class="card stat"><b>${P.simR() >= 0 ? '+' : ''}${P.simR()}R</b><span>simulator</span></div>
    </div>

    <h2 class="sec">Badges <span class="muted small">${Object.keys(s.badges).length}/${P.BADGES.length}</span></h2>
    <div class="badges">${P.BADGES.map((b) => `<div class="badge ${s.badges[b.id] ? 'on' : ''}" title="${esc(b.desc)}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div>

    <h2 class="sec">Mastery</h2>
    <div class="card mastery">${Object.entries(CONCEPTS).map(([id, cc]) => {
      const m = P.mastery(id);
      const pct = m.pct == null ? 0 : m.pct * 100;
      return `<div class="m-row"><span>${esc(cc.name)}</span><div class="bar small ${m.pct != null && m.pct < 0.6 ? 'weak' : ''}"><i style="width:${pct.toFixed(0)}%"></i></div><span class="muted small">${m.r + m.w ? `${Math.round(pct)}% · ${m.r + m.w}` : '–'}</span></div>`;
    }).join('')}</div>

    <h2 class="sec">Move your progress</h2>
    <div class="card transfer">
      <p class="small">Your progress is saved on this device. To continue on another phone, tablet or computer, copy your code here and paste it there. Progress from both devices is combined, so nothing is lost.</p>
      <div class="transfer-btns">
        <button class="btn primary" type="button" data-act="export" data-testid="export">📋 Copy my code</button>
        <button class="btn ghost" type="button" data-act="import" data-testid="import">📥 Paste a code</button>
      </div>
      <textarea class="code-box" data-testid="code-box" rows="3" placeholder="Your code appears here, or paste one from another device" hidden></textarea>
      <button class="btn primary" type="button" data-act="apply" data-testid="apply-code" hidden>Add this progress</button>
    </div>

    <h2 class="sec">Settings</h2>
    <div class="card settings">
      <label class="row"><span>Sound effects</span><input type="checkbox" data-set="sound" ${s.settings.sound ? 'checked' : ''}></label>
      <label class="row"><span>Vibration</span><input type="checkbox" data-set="haptics" ${s.settings.haptics ? 'checked' : ''}></label>
      <label class="row"><span>Daily XP goal</span><select data-set="goal">${[30, 50, 100, 200].map((g) => `<option value="${g}" ${s.settings.goal === g ? 'selected' : ''}>${g} XP</option>`).join('')}</select></label>
      <label class="row"><span>Unlock every lesson<br><small class="muted">For when you already know the basics</small></span><input type="checkbox" data-set="unlockAll" ${s.settings.unlockAll ? 'checked' : ''}></label>
      <button class="btn danger ghost" type="button" data-act="reset">Reset all progress</button>
    </div>
    <p class="disclaimer">Unofficial study tool for concepts popularised by ICT and the Smart Money Concepts community; not affiliated with them. Charts are simulated. Educational only, not financial advice.</p>`;
  view.querySelectorAll('[data-set]').forEach((inp) => (inp.onchange = () => {
    const k = inp.dataset.set;
    P.setSetting(k, inp.type === 'checkbox' ? inp.checked : Number(inp.value));
    renderTop();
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
      toast('📋 Code copied! Paste it on your other device: Profile → Paste a code.');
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
      confetti();
      toast('✅ Progress added!');
      meScreen();
      renderTop();
    } else {
      sound('bad');
      toast('That code didn’t work. Copy the whole thing, starting with DOJO1:');
    }
  };
  $('[data-act=reset]').onclick = () => {
    if (confirm('Reset ALL progress (XP, stars, badges) on this device? This can’t be undone.')) {
      P.resetAll();
      meScreen();
      renderTop();
    }
  };
}

// ---------------------------------------------------------------------------------------------- router

function go(hash) {
  if (location.hash === hash) route(true);
  else location.hash = hash;
}

function route() {
  if (cleanup) cleanup();
  cleanup = null;
  window.dojo._quiz = null;
  window.dojo._sim = null;
  const [, a = '', b = ''] = location.hash.split('/');
  const scr = {
    '': home,
    lesson: () => lessonScreen(b),
    test: () => testScreen(b),
    daily: dailyScreen,
    review: reviewScreen,
    arcade: arcadeScreen,
    speed: speedScreen,
    survival: survivalScreen,
    sim: simScreen,
    sheet: sheetScreen,
    me: meScreen,
  }[a] || home;
  renderTop();
  scr();
  window.scrollTo(0, 0);
}

window.dojo = { P, DRILLS, makeQ, route, _quiz: null, _sim: null };
P.onChange(() => {
  if (document.body.dataset.mode === 'main') renderTop();
});
window.addEventListener('hashchange', () => route());
document.addEventListener('keydown', (e) => {
  const qz = window.dojo._quiz;
  if (!qz || e.target.closest('input,select,textarea')) return;
  if (e.key === 'Enter') {
    const b = $('.q-check');
    if (b && !b.disabled) {
      e.preventDefault();
      b.click();
    }
  } else if (/^[1-4]$/.test(e.key)) {
    const opts = view.querySelectorAll('.q-options .opt');
    opts[Number(e.key) - 1]?.click();
  } else if (e.key.startsWith('Arrow')) {
    const btn = view.querySelector(`[data-n="${{ ArrowLeft: '-1,0', ArrowRight: '1,0', ArrowUp: '0,1', ArrowDown: '0,-1' }[e.key]}"]`);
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
        if (w.state === 'installed' && navigator.serviceWorker.controller) toast('Update ready · <button type="button" class="link" onclick="location.reload()">Reload</button>');
      });
    });
  }).catch(() => {});
}
