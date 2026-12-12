// Chart Dojo Pro — app shell: routing, screens, the lesson flow, the quiz runner, review, practice and reference.

import { DRILLS, quizQ } from './drills.js';
import { drawChart } from './chart.js';
import { UNITS, LESSONS, CONCEPTS, GLOSSARY, EPISODES, PLAYLIST, lessonById, unitById, episode, refLabel } from './content.js';
import { makeRng } from './market.js';
import { md, inline, esc } from './md.js';
import * as P from './progress.js';
import { sound, buzz, confetti } from './fx.js';
import { wick } from './mascot.js';

const $ = (sel, root = document) => root.querySelector(sel);
const view = $('#view');
const rnd = () => (Math.random() * 2 ** 31) >>> 0;
let cleanup = null; // current screen's teardown (timers, listeners)

// ---------------------------------------------------------------------------------------- questions
// A spec is either a quiz item {quiz, lesson, n} or a drill {d, args, lesson}. Specs carry a review-queue key.

const hasDrill = (d) => typeof DRILLS[d] === 'function';

function makeQ(spec, seed = rnd()) {
  const q = spec.quiz ? quizQ(spec.quiz, seed, spec.lesson.concept) : DRILLS[spec.d](seed, spec.args || {});
  if (spec.lesson && !q.concept) q.concept = spec.lesson.concept;
  if (spec._retry) q._retry = true; // second tries don't count twice in the review queue
  return q;
}
const quizSpecs = (l) => l.quiz.map((quiz, n) => ({ quiz, lesson: l, n, key: `q:${l.id}:${n}` }));
const drillSpecs = (l) => l.drills.filter((d) => hasDrill(d.d)).map((d) => ({ ...d, lesson: l, key: `d:${l.id}:${d.d}` }));

/** Review-queue key → spec (null if the item no longer exists or its drill isn't built yet). */
function specFromKey(key) {
  const [t, id, x] = key.split(':');
  const l = lessonById(id);
  if (!l) return null;
  if (t === 'q') return l.quiz[+x] ? { quiz: l.quiz[+x], lesson: l, n: +x, key } : null;
  const d = l.drills.find((dd) => dd.d === x);
  return d && hasDrill(x) ? { ...d, lesson: l, key } : null;
}

function weighted(r, list) {
  const tot = list.reduce((t, x) => t + (x.w || 1), 0);
  let k = r() * tot;
  for (const x of list) if ((k -= x.w || 1) < 0) return x;
  return list[list.length - 1];
}
const shuffle = (a) => makeRng(rnd()).shuffle(a);
const sample = (a, n) => shuffle(a).slice(0, n);

function openLessons() {
  const s = P.get();
  const done = LESSONS.filter((l) => s.lessons[l.id]);
  const next = P.nextLesson();
  const list = next ? [...done, next] : done;
  return list.length ? list : [LESSONS[0]];
}
function drillPool(lessons) {
  const seen = new Set();
  const out = [];
  for (const l of lessons) for (const d of drillSpecs(l)) {
    const k = d.d + JSON.stringify(d.args || {});
    if (!seen.has(k)) {
      seen.add(k);
      out.push({ ...d, w: 1 });
    }
  }
  return out;
}

/** A source ref: {ep, t, url} from curriculum.json, or 'ep@minute' from a drill. */
function srcRef(src) {
  if (!src) return null;
  if (typeof src === 'object') return src;
  const m = String(src).match(/^(\d+)@(\d+)$/);
  if (!m) return null;
  const e = episode(+m[1]);
  if (!e) return null;
  const t = +m[2] * 60;
  return { ep: e.ep, t, url: `https://www.youtube.com/watch?v=${e.videoId}&t=${t}s` };
}
function srcChip(src) {
  const r = srcRef(src);
  if (!r) return '';
  const e = episode(r.ep);
  return `<a class="src-chip" href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(e ? e.topic : '')}">▶ ${esc(refLabel(r))}</a>`;
}

// ------------------------------------------------------------------------------------------- chrome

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
    toast(`Level ${up.L} · <b>${esc(up.title)}</b>`, 'gold');
  }
}
function badgeToasts() {
  for (const b of P.checkBadges()) toast(`${b.icon} Badge: <b>${esc(b.name)}</b>`, 'violet');
}

function renderTop() {
  const lv = P.level(P.totalXp());
  const todayXp = P.xpOn(P.today());
  const goal = P.get().settings.goal;
  const pct = Math.min(1, todayXp / goal);
  const due = P.srsStats().due;
  $('#top').innerHTML = `
    <a href="#/" class="brand" aria-label="Chart Dojo Pro home"><span class="brand-mark" aria-hidden="true"></span><span>Chart Dojo <b>Pro</b></span></a>
    <div class="top-stats">
      ${due ? `<a href="#/review" class="pill" title="Review cards due">Review <b>${due}</b></a>` : ''}
      <span class="pill" title="Day streak">🔥 <b>${P.streak()}</b></span>
      <span class="pill ring-pill" title="Daily goal: ${todayXp}/${goal} XP">
        <svg viewBox="0 0 36 36" width="18" height="18"><circle cx="18" cy="18" r="15" class="ring-bg"/><circle cx="18" cy="18" r="15" class="ring-fg" style="stroke-dasharray:${(pct * 94.2).toFixed(1)} 94.2"/></svg>
        <b>${todayXp}</b>
      </span>
      <a href="#/me" class="pill lv-pill" title="${esc(lv.title)}">Lv <b>${lv.L}</b></a>
    </div>`;
}

function setChrome(mode) {
  document.body.dataset.mode = mode; // 'main' shows top bar + nav; 'focus' hides them (lessons, quizzes)
  const tab = (location.hash.split('/')[1] || '').split('?')[0];
  const map = { '': 'learn', unit: 'learn', practice: 'practice', sim: 'practice', speed: 'practice', survival: 'practice', ref: 'ref', me: 'me' };
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('on', a.dataset.tab === (map[tab] || 'learn')));
}

const DISCLAIMER = '<p class="disclaimer">Unofficial study tool for the ICT 2022 Mentorship playlist. Not affiliated with ICT (Inner Circle Trader). Lesson text is paraphrased; each lesson links to the original video at the timestamp. Charts are simulated. Educational only, not financial advice. Practise on paper or demo.</p>';

// ---------------------------------------------------------------------------------------------- home

function home() {
  setChrome('main');
  const s = P.get();
  const step = P.nextStep();
  const st = P.srsStats();
  const dailyDone = !!s.daily[P.today()];
  const anyDone = LESSONS.some((l) => s.lessons[l.id]);
  const doneN = LESSONS.filter((l) => s.lessons[l.id]).length;
  let cont = '<div class="done-all">Every unit passed. Keep the skill sharp with daily review and the simulator.</div>';
  if (step && step.type === 'lesson') {
    const k = UNITS.indexOf(step.unit);
    cont = `<div class="eyebrow">Unit ${k} · ${esc(step.unit.title)}</div>
      <h2 class="cont-title">${esc(step.lesson.title)}</h2>
      <a class="btn primary big" href="#/lesson/${step.lesson.id}" data-testid="continue">${doneN === 0 ? 'Start the course' : 'Continue'} →</a>`;
  } else if (step) {
    cont = `<div class="eyebrow">Unit ${UNITS.indexOf(step.unit)} · ${esc(step.unit.title)}</div>
      <h2 class="cont-title">Unit test</h2><p class="muted small">Score 80% to open the next unit.</p>
      <a class="btn primary big" href="#/test/${step.unit.id}" data-testid="continue">Take the unit test →</a>`;
  }
  view.innerHTML = `
    <section class="card hero">
      ${cont}
      <div class="hero-meta muted small">${doneN} of ${LESSONS.length} lessons · ${UNITS.filter((u) => P.testPassed(u.id)).length} of ${UNITS.length} units passed</div>
    </section>

    <div class="quick">
      <a class="card quick-card ${anyDone ? '' : 'is-locked'}" href="${anyDone ? '#/review' : '#/'}" data-testid="review">
        <b>Daily review</b><span class="muted small">${anyDone ? (st.due ? `${st.due} card${st.due === 1 ? '' : 's'} due` : 'Nothing due · practise weak spots') : 'Finish a lesson first'}</span>
      </a>
      <a class="card quick-card ${dailyDone ? 'is-done' : ''}" href="#/daily" data-testid="daily">
        <b>Daily challenge</b><span class="muted small">${dailyDone ? 'Done today ✓' : '5 questions · +30 XP'}</span>
      </a>
    </div>

    <h2 class="sec">Course <span class="muted small">ICT 2022 Mentorship · ${PLAYLIST?.episodes || EPISODES.length} episodes</span></h2>
    ${UNITS.map((u, ui) => unitHtml(u, ui)).join('')}
    ${DISCLAIMER}`;
}

function unitHtml(u, ui) {
  const s = P.get();
  const open = P.unitUnlocked(u.id);
  const doneN = u.lessons.filter((l) => s.lessons[l.id]).length;
  const passed = P.testPassed(u.id);
  const t = s.tests[u.id];
  const testOpen = P.testUnlocked(u.id);
  const current = open && !passed;
  return `
    <details class="unit ${open ? '' : 'is-locked'} ${passed ? 'is-passed' : ''}" style="--u:${u.color}" ${current ? 'open' : ''} data-unit="${u.id}">
      <summary class="unit-head">
        <span class="unit-no">${String(ui).padStart(2, '0')}</span>
        <span class="grow"><b class="unit-title">${esc(u.title)}</b><span class="muted small unit-sub">${esc(u.sub)}</span>
          <span class="bar thin"><i style="width:${(doneN / u.lessons.length) * 100}%"></i></span></span>
        <span class="unit-count muted small">${passed ? 'Passed' : open ? `${doneN}/${u.lessons.length}` : 'Locked'}</span>
      </summary>
      <ol class="lesson-list">
        ${u.lessons.map((l) => {
          const lo = P.lessonUnlocked(l.id);
          const stars = s.lessons[l.id]?.stars || 0;
          return `<li><a class="lrow ${lo ? '' : 'is-locked'} ${stars ? 'is-done' : ''}" href="${lo ? `#/lesson/${l.id}` : '#/'}" data-lesson="${l.id}" aria-label="${esc(l.title)}${lo ? '' : ' (locked)'}">
            <span class="lrow-icon" aria-hidden="true">${l.icon}</span><span class="grow">${esc(l.title)}</span>
            <span class="lrow-state">${stars ? `<span class="stars">${[1, 2, 3].map((n) => `<i class="${n <= stars ? 'on' : ''}">★</i>`).join('')}</span>` : lo ? '<span class="muted small">Start</span>' : '<span class="lock" aria-hidden="true">🔒</span>'}</span>
          </a></li>`;
        }).join('')}
        <li><a class="lrow test ${testOpen ? '' : 'is-locked'} ${passed ? 'is-done' : ''}" href="${testOpen ? `#/test/${u.id}` : '#/'}" data-test="${u.id}">
          <span class="lrow-icon" aria-hidden="true">🏁</span><span class="grow">Unit test</span>
          <span class="lrow-state muted small">${t ? `best ${Math.round(t.score * 100)}%` : 'pass with 80%'}</span>
        </a></li>
      </ol>
    </details>`;
}

// -------------------------------------------------------------------------------------------- lesson
// Pages: intro (goals + sources) → cards (with worked chart examples) → rules & common mistakes → quiz → drills.

function lessonScreen(id) {
  const lesson = lessonById(id);
  if (!lesson || !P.lessonUnlocked(id)) return go('#/');
  setChrome('focus');
  const unit = unitById(lesson.unit);
  const pages = ['intro', ...lesson.cards.map((_, k) => k), 'rules'];
  let k = 0;
  const draw = () => {
    const pg = pages[k];
    let body = '';
    if (pg === 'intro') {
      body = `<div class="eyebrow">Unit ${UNITS.indexOf(unit)} · ${esc(unit.title)}</div>
        <h1>${lesson.icon} ${esc(lesson.title)}</h1>
        <h3 class="box-h">In this lesson you will</h3>
        <ul class="goals">${lesson.goals.map((g) => `<li>${inline(g)}</li>`).join('')}</ul>
        <h3 class="box-h">Sources</h3>
        <p class="muted small">Watch alongside: each chip opens the episode at that minute on YouTube.</p>
        <div class="src-strip" data-testid="sources">${lesson.src.map(srcChip).join('')}</div>`;
    } else if (pg === 'rules') {
      body = `<div class="eyebrow">${esc(lesson.title)} · summary</div>
        <h1>Before the quiz</h1>
        <section class="callout rules"><h3>Rules</h3><ul>${lesson.rules.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></section>
        <section class="callout mistakes"><h3>Common mistakes</h3><ul>${lesson.mistakes.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></section>`;
    } else {
      const c = lesson.cards[pg];
      const ex = c.ex && hasDrill(c.ex.d);
      body = `<div class="eyebrow">${esc(lesson.title)} · ${pg + 1}/${lesson.cards.length}</div>
        <h1>${esc(c.h)}</h1>
        <div class="lesson-text">${md(c.md)}</div>
        ${ex ? '<figure class="example"><div class="ex-chart"></div><figcaption><span class="muted small ex-cap"></span><button class="btn ghost small ex-new" type="button">New example</button></figcaption></figure>' : ''}`;
    }
    view.innerHTML = `
      <div class="focus">
        <header class="q-top">
          <a class="q-close" href="#/" aria-label="Close lesson">✕</a>
          <div class="q-bar"><i style="width:${((k + 1) / (pages.length + 1)) * 100}%"></i></div>
          <span class="q-hud muted small">${k + 1}/${pages.length}</span>
        </header>
        <article class="lesson-card" data-page="${pg}">${body}</article>
        <footer class="q-foot">
          ${k > 0 ? '<button class="btn ghost" type="button" data-act="back">Back</button>' : '<span></span>'}
          <button class="btn primary" type="button" data-act="next" data-testid="lesson-next">${pg === 'rules' ? 'Start the quiz →' : 'Next'}</button>
        </footer>
      </div>`;
    const c = typeof pg === 'number' ? lesson.cards[pg] : null;
    if (c && c.ex && hasDrill(c.ex.d)) {
      const ex = () => {
        const q = makeQ({ d: c.ex.d, args: c.ex.args, lesson });
        if (!q.candles) {
          $('.example').hidden = true;
          return;
        }
        drawChart($('.ex-chart'), { candles: q.candles, inst: q.inst, levels: q.levels, times: q.times, ann: [...(q.ann || []).filter((a) => a.t !== 'zone'), ...(q.reveal || [])] });
        $('.ex-cap').innerHTML = q.answerLabel && q.kind === 'choice' ? `Worked example · <b>${q.answerLabel}</b>` : 'Worked example';
      };
      ex();
      $('.ex-new').onclick = ex;
    }
    $('[data-act=next]').onclick = () => {
      if (k < pages.length - 1) {
        k++;
        draw();
        window.scrollTo(0, 0);
      } else practice();
    };
    const back = $('[data-act=back]');
    if (back) back.onclick = () => {
      k--;
      draw();
    };
  };
  const practice = () => {
    const r = makeRng(rnd());
    const drills = drillSpecs(lesson);
    const extra = drills.length ? Array.from({ length: Math.min(5, Math.max(3, drills.length * 2)) }, () => weighted(r, drills)) : [];
    runQuiz({
      title: lesson.title,
      queue: [...shuffle(quizSpecs(lesson)), ...extra],
      retryWrong: true,
      exit: '#/',
      onFinish: (res) => {
        const stars = res.mistakes === 0 ? 3 : res.mistakes <= 2 ? 2 : 1;
        const first = !P.get().lessons[lesson.id];
        P.finishLesson(lesson.id, stars);
        const bonus = (first ? 20 : 5) + (stars === 3 ? 10 : 0);
        gainXp(bonus);
        const nx = P.nextStep();
        return {
          stars,
          bonus,
          headline: stars === 3 ? 'Lesson complete, no mistakes' : 'Lesson complete',
          extra: `<p class="muted small">The quiz items and drills from this lesson are now in your review queue.</p>`,
          nextHref: nx ? (nx.type === 'lesson' ? `#/lesson/${nx.lesson.id}` : `#/test/${nx.unit.id}`) : '#/',
          nextLabel: nx ? (nx.type === 'lesson' ? `Next: ${nx.lesson.title}` : 'Take the unit test') : 'Done',
        };
      },
    });
  };
  draw();
}

// ------------------------------------------------------------------------------------------- quizzes

/**
 * opts: { title, queue: [spec] | next: () => spec, retryWrong, mode: 'learn'|'test'|'review'|'speed'|'survival',
 *         seconds, lives, xpEach, exit, onFinish(res) → {stars?, bonus?, headline, extra?, nextHref?, nextLabel?} }
 */
function runQuiz(opts) {
  setChrome('focus');
  const queue = opts.queue ? opts.queue.slice() : [];
  const retried = new Set();
  const mode = opts.mode || 'learn';
  const timed = mode === 'speed' || mode === 'survival';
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
    if (mode === 'survival') return `${'●'.repeat(lives)}${'○'.repeat(Math.max(0, (opts.lives || 0) - lives))} · <b>${correct}</b>`;
    return `${Math.min(idx + 1, total())}/${total()}`;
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
    const isQuiz = !!q._spec.quiz;
    view.innerHTML = `
      <div class="focus quiz" data-kind="${q.kind}">
        <header class="q-top">
          <button class="q-close" type="button" aria-label="Quit">✕</button>
          <div class="q-bar"><i style="width:${barPct()}%"></i></div>
          <span class="q-hud muted small" aria-live="polite">${hud()}</span>
        </header>
        <div class="q-body">
          <div class="eyebrow">${isQuiz ? 'Quiz' : 'Drill'}${q._spec.lesson ? ` · ${esc(q._spec.lesson.title)}` : ''}${q._retry ? ' · second try' : ''}</div>
          <p class="q-prompt">${q.prompt}</p>
          ${isChart ? '<div class="q-chart"></div>' : ''}
          ${q.kind === 'candle' || q.kind === 'point' ? `<div class="q-nudge"><span class="muted small">${q.kind === 'candle' ? 'Tap a candle, fine-tune with ◀ ▶' : 'Tap the chart, fine-tune with the arrows'}</span>
            <div class="nudge-btns">
              <button type="button" data-n="-1,0" aria-label="Left">◀</button><button type="button" data-n="1,0" aria-label="Right">▶</button>
              ${q.kind === 'point' ? '<button type="button" data-n="0,1" aria-label="Up">▲</button><button type="button" data-n="0,-1" aria-label="Down">▼</button>' : ''}
            </div></div>` : ''}
          ${q.kind === 'choice' ? `<div class="q-options">${q.options.map((o, k) => `<button type="button" class="opt" data-choice="${esc(o.id)}"><span class="key">${k + 1}</span><span>${o.label}</span></button>`).join('')}</div>` : ''}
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
        times: q.times,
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
      if (timed || answered === 0 || confirm('Quit? This session is lost (XP you earned stays).')) {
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
    if (q._spec.key && !q._retry && !timed) P.srsRecord(q._spec.key, res.ok);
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
    const src = q.src || (q._spec.quiz && q._spec.quiz.src);
    const why = `${q.why ? `<div class="why">${q.why}</div>` : ''}${src ? `<div class="why-src">${srcChip(src)}</div>` : ''}`;
    if (res.ok) {
      correct++;
      combo++;
      bestCombo = Math.max(bestCombo, combo);
      const gain = opts.xpEach ?? 10;
      xpEarned += gain;
      gainXp(gain);
      sound('good');
      buzz(12);
      foot.classList.add('good');
      fb.innerHTML = `<b>Correct</b> <span class="muted small">+${gain} XP</span>${why}`;
    } else {
      mistakes++;
      combo = 0;
      sound('bad');
      buzz([25, 30, 25]);
      foot.classList.add('bad');
      fb.innerHTML = `<b>Not quite.</b> ${res.msg || ''}${q.kind === 'choice' && q.answerLabel ? `<div>Answer: <b>${q.answerLabel}</b></div>` : ''}${why}`;
      if (mode === 'survival') lives--;
      if (mode === 'speed') timeLeft = Math.max(0, timeLeft - 5);
      if (opts.retryWrong && !retried.has(q._spec)) {
        retried.add(q._spec);
        queue.push({ ...q._spec, _retry: true });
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
    if (out.celebrate) confetti(70);
    const acc = answered ? Math.round((correct / answered) * 100) : 0;
    view.innerHTML = `
      <div class="focus result">
        <div class="result-card card">
          ${wick(out.celebrate || (out.stars || 0) >= 2 ? 'cheer' : 'happy', 56)}
          ${out.stars ? `<div class="big-stars" aria-label="${out.stars} of 3 stars">${[1, 2, 3].map((n) => `<i class="${n <= out.stars ? 'on' : ''}">★</i>`).join('')}</div>` : ''}
          <h1>${esc(out.headline || 'Done')}</h1>
          ${out.extra || ''}
          <div class="result-stats">
            <div><b>+${xpEarned + (out.bonus || 0)}</b><span>XP</span></div>
            <div><b>${acc}%</b><span>accuracy</span></div>
            <div><b>${correct}/${answered}</b><span>correct</span></div>
          </div>
          <div class="result-actions">
            <a class="btn primary big" href="${out.nextHref || opts.exit || '#/'}" data-testid="result-continue">${esc(out.nextLabel || 'Continue')}</a>
            ${out.retry !== false ? '<button class="btn ghost" type="button" data-act="retry">Go again</button>' : ''}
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
  const quiz = sample(u.lessons.flatMap(quizSpecs), 8);
  const drills = u.lessons.flatMap(drillSpecs);
  const items = drills.length ? Array.from({ length: 4 }, () => weighted(r, drills)) : sample(u.lessons.flatMap(quizSpecs).filter((x) => !quiz.includes(x)), 4);
  runQuiz({
    title: `${u.title}: unit test`,
    queue: shuffle([...quiz, ...items]),
    mode: 'test',
    onFinish: (res) => {
      const score = res.correct / Math.max(1, res.answered);
      const pass = score >= P.PASS;
      const first = !P.testPassed(u.id);
      P.finishTest(u.id, score);
      if (pass && first) gainXp(50);
      const k = UNITS.indexOf(u);
      const nu = UNITS[k + 1];
      return {
        headline: pass ? `Unit passed · ${Math.round(score * 100)}%` : `${Math.round(score * 100)}% · you need 80%`,
        bonus: pass && first ? 50 : 0,
        celebrate: pass && first,
        extra: `<p class="muted">${pass ? (nu ? `Unit ${k + 1}, ${esc(nu.title)}, is open.` : 'That was the last unit.') : 'Revisit the lessons in this unit, or run a daily review, then try again.'}</p>`,
        nextHref: pass && nu ? `#/lesson/${nu.lessons[0].id}` : '#/',
        nextLabel: pass && nu ? `Start unit ${k + 1}` : 'Back to the course',
      };
    },
  });
}

function dailyScreen() {
  const day = P.today();
  const seed = [...day].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
  const r = makeRng(seed);
  const lessons = openLessons();
  const pool = [...drillPool(lessons), ...lessons.flatMap(quizSpecs).map((x) => ({ ...x, w: 0.5 }))];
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
      return { headline: first ? 'Daily challenge done' : 'Done again', bonus: first ? 30 : 0, extra: '<p class="muted">A new one unlocks tomorrow.</p>', retry: false };
    },
  });
}

/** Daily review: due cards from the Leitner queue first, then weak spots from finished lessons. */
function reviewScreen() {
  const done = LESSONS.filter((l) => P.get().lessons[l.id]);
  if (!done.length) return go('#/');
  const due = P.srsDue().map(specFromKey).filter(Boolean).slice(0, 15);
  const queue = [...due];
  if (queue.length < 6) {
    const pool = done.flatMap((l) => [...quizSpecs(l), ...drillSpecs(l)]).map((x) => {
      const m = P.mastery(x.lesson.concept);
      return { ...x, w: 1 + 4 * ((m.w + 1) / (m.r + m.w + 2)) };
    });
    const r = makeRng(rnd());
    while (queue.length < 8) queue.push(weighted(r, pool));
  }
  runQuiz({
    title: 'Daily review',
    queue,
    mode: 'review',
    onFinish: () => {
      const first = !P.get().reviews[P.today()];
      P.markReview();
      if (first) gainXp(20);
      const st = P.srsStats();
      return {
        headline: 'Review complete',
        bonus: first ? 20 : 0,
        extra: `<p class="muted small">${due.length ? `${due.length} due card${due.length === 1 ? '' : 's'} reviewed.` : 'Nothing was due, so you practised weak spots.'} ${st.due ? `${st.due} still due.` : 'Your queue is clear for today.'}</p>`,
      };
    },
  });
}

const SPEED_DRILLS = ['swingTap', 'fvgTap', 'sweepTap', 'eqTap', 'trendMC', 'liqZones', 'pdMC', 'obTap', 'mssTap', 'dispZones'];
function arcadePool(filter) {
  let pool = drillPool(openLessons());
  if (filter) pool = pool.filter((d) => filter.includes(d.d));
  if (pool.length < 3) pool = drillPool(LESSONS).filter((d) => !filter || filter.includes(d.d)).slice(0, 8);
  return pool;
}

function speedScreen() {
  const pool = arcadePool(SPEED_DRILLS);
  const r = makeRng(rnd());
  runQuiz({
    mode: 'speed',
    seconds: 60,
    xpEach: 3,
    exit: '#/practice',
    next: () => weighted(r, pool),
    onFinish: (res) => {
      const best = P.arcadeMax('speed');
      P.arcadeRecord({ speed: res.correct });
      return { headline: `${res.correct} in 60 seconds`, extra: `<p class="muted">${res.correct > best ? 'New personal best.' : `Best: ${best}`}</p>` };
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
    exit: '#/practice',
    next: () => weighted(r, pool),
    onFinish: (res) => {
      const best = P.arcadeMax('survival');
      P.arcadeRecord({ survival: res.correct });
      return { headline: `${res.correct} in a row before three misses`, extra: `<p class="muted">${res.correct > best ? 'New personal best.' : `Best: ${best}`}</p>` };
    },
  });
}

// ---------------------------------------------------------------------------------------------- practice

function practiceScreen() {
  setChrome('main');
  const simR = P.simR();
  view.innerHTML = `
    <h1 class="page-title">Practice</h1>
    <a class="card arcade-card sim" href="#/sim" data-testid="sim">
      <div><b>Setup simulator</b><p class="muted small">10 charts. Long, short or no trade, then watch it play out. Scored in R, judged on decisions.</p><span class="pill">Total ${simR >= 0 ? '+' : ''}${simR}R</span></div>
    </a>
    <a class="card arcade-card" href="#/speed">
      <div><b>Speed spot</b><p class="muted small">60 seconds of recognition drills: gaps, runs, swings, order blocks. A miss costs 5 seconds.</p><span class="pill">Best ${P.arcadeMax('speed')}</span></div>
    </a>
    <a class="card arcade-card" href="#/survival">
      <div><b>Survival</b><p class="muted small">Mixed drills from the lessons you have opened. Three misses and you are out.</p><span class="pill">Best ${P.arcadeMax('survival')}</span></div>
    </a>
    <p class="muted small center">Drills come from the lessons you have opened. Trade the Day, the full-session simulator, is coming.</p>`;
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
      <a class="q-close" href="#/practice" aria-label="Quit simulator">✕</a>
      <div class="q-bar"><i style="width:${(round / ROUNDS) * 100}%"></i></div>
      <span class="q-hud muted small">${round + (round < ROUNDS ? 1 : 0)}/${ROUNDS} · <b class="${totalR >= 0 ? 't-bull' : 't-bear'}">${totalR >= 0 ? '+' : ''}${totalR.toFixed(1)}R</b></span>
    </header>`;

  function play() {
    if (ended) return;
    if (round >= ROUNDS) return summary();
    const q = DRILLS.setupMC(rnd(), { hints: false });
    view.innerHTML = `
      <div class="focus quiz">
        ${header()}
        <div class="q-body">
          <p class="q-prompt">${q.prompt}</p>
          <div class="q-chart"></div>
          <div class="q-options sim-opts">
            <button type="button" class="opt long" data-side="long">▲ Long</button>
            <button type="button" class="opt short" data-side="short">▼ Short</button>
            <button type="button" class="opt" data-side="wait">No trade</button>
          </div>
        </div>
        <footer class="q-foot"><div class="q-feedback" aria-live="assertive"></div><button class="btn primary q-check" type="button" hidden>Next chart</button></footer>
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
    const res = side !== 'wait' ? outcome(q, side) : null;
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
    const end = Math.min(q.full.length, res ? q.decision + 1 + res.at + 3 : q.full.length);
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
    $('.q-foot').classList.add(right ? 'good' : 'bad');
    const idea = q.setupKind === 'valid' ? `This was a <b>valid ${q.trade.side}</b>.` : '<b>There was no valid setup.</b>';
    const result = res ? `Result: <b class="${R >= 0 ? 't-bull' : 't-bear'}">${R >= 0 ? '+' : ''}${R}R</b>.` : 'You stayed flat: <b>0R</b>.';
    let note = '';
    if (right && R < 0) note = 'Right decision, losing trade. That happens; the edge shows over many trades.';
    else if (!right && R > 0) note = 'It paid this time, but it was not the model. Lucky trades build bad habits.';
    $('.q-feedback').innerHTML = `<b>${right ? 'On model' : 'Off model'}</b>${right ? ' <span class="muted small">+15 XP</span>' : ''}. ${idea} ${result}${note ? `<div class="why">${note}</div>` : ''}<div class="why">${q.why}</div>`;
    $('.q-hud').innerHTML = `${round}/${ROUNDS} · <b class="${totalR >= 0 ? 't-bull' : 't-bear'}">${totalR >= 0 ? '+' : ''}${totalR.toFixed(1)}R</b>`;
    const btn = $('.q-check');
    btn.hidden = false;
    btn.textContent = round >= ROUNDS ? 'See results' : 'Next chart';
    btn.onclick = play;
    btn.focus({ preventScroll: true });
  }

  function summary() {
    ended = true;
    badgeToasts();
    sound('win');
    const W = 300;
    const H = 90;
    const lo = Math.min(0, ...equity);
    const hi = Math.max(0.5, ...equity);
    const pts = equity.map((v, i) => `${(i / (equity.length - 1)) * W},${H - 6 - ((v - lo) / (hi - lo)) * (H - 12)}`).join(' ');
    const zeroY = H - 6 - ((0 - lo) / (hi - lo)) * (H - 12);
    view.innerHTML = `
      <div class="focus result">
        <div class="result-card card">
          <h1>${totalR >= 0 ? '+' : ''}${totalR.toFixed(1)}R this session</h1>
          <svg class="equity" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="0" x2="${W}" y1="${zeroY}" y2="${zeroY}" class="eq-zero"/><polyline points="${pts}" class="${totalR >= 0 ? 'eq-up' : 'eq-dn'}"/></svg>
          <div class="result-stats">
            <div><b>${decisionsRight}/${ROUNDS}</b><span>on-model decisions</span></div>
            <div><b>${waits}</b><span>correct no-trades</span></div>
            <div><b>${P.simR() >= 0 ? '+' : ''}${P.simR()}R</b><span>all-time</span></div>
          </div>
          <p class="muted small">Judge yourself on decisions, not on one session's P&amp;L.</p>
          <div class="result-actions"><a class="btn primary big" href="#/practice">Done</a><button class="btn ghost" type="button" data-act="again">Go again</button></div>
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

// --------------------------------------------------------------------------------------------- reference

function refScreen(tab = 'sheet') {
  setChrome('main');
  const tabs = [['sheet', 'Cheat sheet'], ['glossary', 'Glossary'], ['episodes', 'Episodes']];
  let body = '';
  if (tab === 'glossary') {
    body = `<input class="search" type="search" placeholder="Search ${GLOSSARY.length} terms" data-search aria-label="Search the glossary">
      <dl class="glossary">${GLOSSARY.map((g) => `<div class="g-item" data-text="${esc((g.term + ' ' + g.def).toLowerCase())}"><dt>${esc(g.term)}</dt><dd>${inline(g.def)} ${srcChip(g.src)}${lessonById(g.lesson) ? ` <a class="small" href="#/lesson/${g.lesson}">Lesson</a>` : ''}</dd></div>`).join('')}</dl>`;
  } else if (tab === 'episodes') {
    body = `<p class="muted small">All ${EPISODES.length} episodes of the playlist, with the lessons that cite each one. Links open YouTube.</p>
      <ol class="episodes">${EPISODES.map((e) => `<li class="card ep"><div class="ep-head"><b>Ep ${e.ep}</b> <span class="muted small">${esc(e.duration)} · ${esc(e.published)}</span></div>
        <div class="ep-topic">${esc(e.topic)}</div><p class="small muted">${esc(e.summary)}</p>
        <div class="ep-links"><a class="src-chip" href="${esc(e.url)}" target="_blank" rel="noopener">▶ Watch</a>${(e.lessons || []).map((id) => lessonById(id)).filter(Boolean).map((l) => `<a class="tag" href="#/lesson/${l.id}">${esc(l.title)}</a>`).join('')}</div></li>`).join('')}</ol>`;
  } else {
    body = `<input class="search" type="search" placeholder="Search the rules" data-search aria-label="Search the cheat sheet">
      ${UNITS.map((u, k) => `<section class="sheet-unit"><h2 class="sec">${String(k).padStart(2, '0')} · ${esc(u.title)}</h2>
        ${u.lessons.map((l) => `<details class="card sheet-item" data-text="${esc((l.title + ' ' + l.rules.join(' ')).toLowerCase())}"><summary><b>${l.icon} ${esc(l.title)}</b>${P.get().lessons[l.id] ? '<span class="muted small">✓</span>' : ''}</summary>
          <ul>${l.rules.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>
          <div class="src-strip small">${l.src.slice(0, 3).map(srcChip).join('')}</div></details>`).join('')}</section>`).join('')}`;
  }
  view.innerHTML = `
    <h1 class="page-title">Reference</h1>
    <nav class="seg" aria-label="Reference sections">${tabs.map(([id, name]) => `<a href="#/ref/${id}" class="${id === tab ? 'on' : ''}">${name}</a>`).join('')}</nav>
    <div class="ref-body" data-tab="${tab}">${body}</div>
    ${DISCLAIMER}`;
  const search = $('[data-search]');
  if (search) search.oninput = () => {
    const t = search.value.trim().toLowerCase();
    view.querySelectorAll('[data-text]').forEach((el) => {
      el.hidden = !!t && !el.dataset.text.includes(t);
      if (t && el.tagName === 'DETAILS') el.open = !el.hidden;
    });
  };
}

// -------------------------------------------------------------------------------------------- profile

function meScreen() {
  setChrome('main');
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
  view.innerHTML = `
    <h1 class="page-title">Profile</h1>
    <section class="card prof-head">
      <div class="lv-badge">${lv.L}</div>
      <div class="grow"><div class="lv-title">${esc(lv.title)}</div>
        <div class="bar thin"><i style="width:${(lv.pct * 100).toFixed(1)}%"></i></div>
        <div class="muted small">${xp.toLocaleString('en-US')} XP · ${xp - lv.from}/${lv.to - lv.from} to level ${lv.L + 1}</div></div>
    </section>
    <div class="stat-grid">
      <div class="card stat"><b>${P.streak()}</b><span>day streak</span></div>
      <div class="card stat"><b>${done}/${LESSONS.length}</b><span>lessons</span></div>
      <div class="card stat"><b>${r + w ? Math.round((r / (r + w)) * 100) : 0}%</b><span>accuracy</span></div>
      <div class="card stat"><b>${st.total}</b><span>review cards</span></div>
    </div>

    <h2 class="sec">Review queue</h2>
    <div class="card srs">
      <div class="srs-boxes">${st.boxes.map((n, k) => `<div><b>${n}</b><span>box ${k + 1}<br><small class="muted">${P.BOX_DAYS[k]}d</small></span></div>`).join('')}</div>
      <p class="muted small">Right answers move a card up a box and it comes back later (1, 2, 4, 8, 16 days). A miss sends it back to box 1. ${st.due ? `<b>${st.due} due now.</b>` : 'Nothing due right now.'}</p>
    </div>

    <h2 class="sec">Mastery</h2>
    <div class="card mastery">${Object.entries(CONCEPTS).map(([id, cc]) => {
      const m = P.mastery(id);
      const pct = m.pct == null ? 0 : m.pct * 100;
      return `<div class="m-row"><span>${esc(cc.name)}</span><div class="bar small ${m.pct != null && m.pct < 0.6 ? 'weak' : ''}"><i style="width:${pct.toFixed(0)}%"></i></div><span class="muted small">${m.r + m.w ? `${Math.round(pct)}% · ${m.r + m.w}` : '–'}</span></div>`;
    }).join('')}</div>

    <h2 class="sec">Badges <span class="muted small">${Object.keys(s.badges).filter((id) => P.BADGES.some((b) => b.id === id)).length}/${P.BADGES.length}</span></h2>
    <div class="badges">${P.BADGES.map((b) => `<div class="badge ${s.badges[b.id] ? 'on' : ''}" title="${esc(b.desc)}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div>

    <h2 class="sec">Move your progress</h2>
    <div class="card transfer">
      <p class="small">Progress is saved on this device. To continue on another device, copy your code here and paste it there. Progress from both devices is combined.</p>
      <div class="transfer-btns">
        <button class="btn primary" type="button" data-act="export" data-testid="export">Copy my code</button>
        <button class="btn ghost" type="button" data-act="import" data-testid="import">Paste a code</button>
      </div>
      <textarea class="code-box" data-testid="code-box" rows="3" placeholder="Your code appears here, or paste one from another device" hidden></textarea>
      <button class="btn primary" type="button" data-act="apply" data-testid="apply-code" hidden>Add this progress</button>
    </div>

    <h2 class="sec">Settings</h2>
    <div class="card settings">
      <label class="row"><span>Sound effects</span><input type="checkbox" data-set="sound" ${s.settings.sound ? 'checked' : ''}></label>
      <label class="row"><span>Vibration</span><input type="checkbox" data-set="haptics" ${s.settings.haptics ? 'checked' : ''}></label>
      <label class="row"><span>Daily XP goal</span><select data-set="goal">${[30, 50, 100, 200].map((g) => `<option value="${g}" ${s.settings.goal === g ? 'selected' : ''}>${g} XP</option>`).join('')}</select></label>
      <label class="row"><span>Unlock every unit<br><small class="muted">Skip the unit tests if you already know the material</small></span><input type="checkbox" data-set="unlockAll" ${s.settings.unlockAll ? 'checked' : ''}></label>
      <button class="btn danger ghost" type="button" data-act="reset">Reset all progress</button>
    </div>
    ${s.migratedFrom === 1 ? '<p class="muted small">Your XP, streak, badges and stats came over from the original Chart Dojo. The course is new, so lessons start fresh.</p>' : ''}
    ${DISCLAIMER}`;
  view.querySelectorAll('[data-set]').forEach((inp) => (inp.onchange = () => {
    P.setSetting(inp.dataset.set, inp.type === 'checkbox' ? inp.checked : Number(inp.value));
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
      toast('Code copied. On the other device: Profile → Paste a code.');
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
      toast('Progress added.');
      meScreen();
      renderTop();
    } else {
      sound('bad');
      toast('That code did not work. Copy the whole thing, starting with DOJO.');
    }
  };
  $('[data-act=reset]').onclick = () => {
    if (confirm('Reset ALL progress (XP, lessons, review queue, badges) on this device? This cannot be undone.')) {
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
    practice: practiceScreen,
    arcade: practiceScreen,
    speed: speedScreen,
    survival: survivalScreen,
    sim: simScreen,
    ref: () => refScreen(b || 'sheet'),
    sheet: () => refScreen('sheet'),
    me: meScreen,
  }[a] || home;
  renderTop();
  scr();
  window.scrollTo(0, 0);
}

window.dojo = { P, DRILLS, makeQ, specFromKey, route, _quiz: null, _sim: null };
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
    view.querySelectorAll('.q-options .opt')[Number(e.key) - 1]?.click();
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
