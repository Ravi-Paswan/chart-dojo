// Learning screens: Today, the course map, the lesson reader, unit tests, daily review, the daily challenge.

import { UNITS, LESSONS, TOPIC_UNITS, TOPIC_LESSONS, ALL_LESSONS, CONCEPTS, lessonById, unitById, trackUnits, trackHref, unitNo, unitLabel, PLAYLIST } from '../content.js';
import { drawChart } from '../chart.js';
import { md, inline } from '../md.js';
import * as P from '../progress.js';
import { runQuiz } from '../quiz.js';
import { makeRng } from '../market.js';
import { $, esc, icon, ring, srcChip, setChrome, go, view, plural, DISCLAIMER, onLeave } from '../ui.js';
import { makeQ, quizSpecs, drillSpecs, specFromKey, weighted, shuffle, sample, openLessons, drillPool, gainXp, badgeToasts, recordAnswer, hasDrill, rnd } from '../specs.js';
import { nyNow, nowLine, timelineHTML, deviceZone, zoneLabel } from '../session.js';

const quizOpts = (o) => ({ makeQ, onAnswer: recordAnswer, gainXp, ...o });

// --------------------------------------------------------------------------------------------- today

function greet() {
  const h = new Date().getHours();
  return h < 5 ? 'Late session' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

/** The course as one bar: a segment per unit, filled by lessons done. */
function courseMeter() {
  const s = P.get();
  return `<div class="meter" aria-label="Course progress">${UNITS.map((u) => {
    const d = u.lessons.filter((l) => s.lessons[l.id]).length;
    return `<a class="meter-seg ${P.testPassed(u.id) ? 'passed' : ''}" href="#/course/${u.id}" style="--u:${u.color};flex:${u.lessons.length}" title="${esc(u.title)}: ${d}/${u.lessons.length}"><i style="width:${(d / u.lessons.length) * 100}%"></i></a>`;
  }).join('')}</div>`;
}

function sessionCard() {
  const n = nyNow();
  const zone = P.get().settings.zone || deviceZone();
  const now = nowLine(n);
  return `<a class="session-card" href="#/tools/clock" data-live-session>
    <div class="sc-top">
      <div><div class="sc-clock">${n.hm}<small>New York</small></div></div>
      <div class="sc-now ${now.live ? 'live' : ''}"><b>${esc(now.title)}</b><span>${esc(now.sub)}</span></div>
    </div>
    ${timelineHTML({ zone, n, compact: false })}
  </a>`;
}

export function today() {
  setChrome('main', 'today');
  const s = P.get();
  const step = P.nextStep();
  const st = P.srsStats();
  const doneN = LESSONS.filter((l) => s.lessons[l.id]).length;
  const anyDone = ALL_LESSONS.some((l) => s.lessons[l.id]);
  const dailyDone = !!s.daily[P.today()];
  let title = 'Every unit passed';
  let meta = 'Keep it sharp with review, Trade the Day and your journal.';
  let cta = '<a class="btn primary big" href="#/day" data-testid="continue">Trade the Day ' + icon('arrow') + '</a>';
  if (step && step.type === 'lesson') {
    const u = step.unit;
    const k = u.lessons.indexOf(step.lesson);
    title = step.lesson.title;
    meta = `Unit ${unitNo(u)} · ${esc(u.title)} · lesson ${k + 1} of ${u.lessons.length}`;
    cta = `<a class="btn primary big" href="#/lesson/${step.lesson.id}" data-testid="continue">${doneN === 0 ? 'Start the course' : 'Continue lesson'} ${icon('arrow')}</a>`;
  } else if (step) {
    title = `${step.unit.title}: unit test`;
    meta = `Unit ${unitNo(step.unit)} · optional checkpoint, score 80% to pass`;
    cta = `<a class="btn primary big" href="#/test/${step.unit.id}" data-testid="continue">Take the unit test ${icon('arrow')}</a>`;
  }
  // last 7 days of activity
  const days = Array.from({ length: 7 }, (_, k) => P.addDays(P.today(), k - 6));
  const goal = s.settings.goal;
  const todayXp = P.xpOn(P.today());
  const weak = Object.entries(CONCEPTS)
    .map(([id, c]) => ({ id, c, m: P.mastery(id) }))
    .filter((x) => x.m.r + x.m.w >= 3)
    .sort((a, b) => a.m.pct - b.m.pct)
    .slice(0, 3);
  const lv = P.level();
  view().innerHTML = `
    <section class="today-hero">
      <div class="th-main">
        <div class="blob" aria-hidden="true"><div class="blob-in"></div></div>
        <p class="greet">${greet()}</p>
        <p class="eyebrow">${step && step.type === 'lesson' ? 'Up next' : step ? 'Checkpoint' : 'Course complete'}</p>
        <h1 class="display">${esc(title)}</h1>
        <p class="lede">${meta}</p>
        <div class="th-actions">${cta}
          <a class="btn ghost big ${anyDone ? '' : 'is-off'}" href="${anyDone ? '#/review' : '#/'}" data-testid="review">${icon('review')} Daily review${st.due ? ` <span class="count">${st.due}</span>` : ''}</a>
        </div>
        <div class="th-progress">${courseMeter()}<div class="muted small">${doneN} of ${LESSONS.length} lessons · ${UNITS.filter((u) => P.testPassed(u.id)).length} of ${UNITS.length} units passed</div></div>
      </div>
      ${sessionCard()}
    </section>

    <section class="tiles">
      <div class="tile">
        <div class="tile-h">${icon('flame')} Streak</div>
        <div class="tile-v">${P.streak()}<small>${P.streak() === 1 ? 'day' : 'days'}</small></div>
        <div class="week">${days.map((d) => `<i class="${P.xpOn(d) ? 'on' : ''} ${d === P.today() ? 'is-today' : ''}" title="${d}"></i>`).join('')}</div>
      </div>
      <div class="tile">
        <div class="tile-h">${icon('bolt')} Today</div>
        <div class="tile-row">${ring(todayXp / goal, 52, 5)}<div><div class="tile-v sm">${todayXp}<small>/ ${goal} XP</small></div><div class="muted small">Level ${lv.L} · ${esc(lv.title)}</div></div></div>
      </div>
      <a class="tile ${anyDone ? '' : 'is-off'}" href="${anyDone ? '#/review' : '#/'}">
        <div class="tile-h">${icon('memory')} Review queue</div>
        <div class="tile-v">${st.due}<small>due</small></div>
        <div class="boxes">${st.boxes.map((n, k) => `<i style="height:${st.total ? 6 + (n / st.total) * 30 : 6}px" title="Box ${k + 1}: ${n}"></i>`).join('')}</div>
      </a>
      <a class="tile ${dailyDone ? 'done' : ''}" href="#/daily" data-testid="daily">
        <div class="tile-h">${icon('target')} Daily challenge</div>
        <div class="tile-v sm">${dailyDone ? 'Done' : '5 questions'}</div>
        <div class="muted small">${dailyDone ? 'New one tomorrow' : '+30 XP bonus'}</div>
      </a>
    </section>

    <div class="two-col">
      <section class="panel">
        <header class="panel-h"><h2>Weak spots</h2><a href="#/me" class="muted small">All mastery ${icon('chevron')}</a></header>
        ${weak.length ? weak.map((w) => `<div class="weak-row"><span class="grow">${esc(w.c.name)}</span><span class="bar small weak"><i style="width:${Math.round(w.m.pct * 100)}%"></i></span><span class="muted small num">${Math.round(w.m.pct * 100)}%</span><a class="btn ghost small" href="#/drills/${w.id}">Practise</a></div>`).join('') : '<p class="muted small empty">Answer a few questions and the concepts you miss most show up here.</p>'}
      </section>
      <section class="panel">
        <header class="panel-h"><h2>Practice</h2><a href="#/practice" class="muted small">Everything ${icon('chevron')}</a></header>
        <a class="link-row" href="#/day">${icon('day')}<span class="grow"><b>Trade the Day</b><span class="muted small">A full session, candle by candle</span></span>${icon('chevron')}</a>
        <a class="link-row" href="#/sim">${icon('practice')}<span class="grow"><b>Setup simulator</b><span class="muted small">Long, short or no trade · scored in R</span></span>${icon('chevron')}</a>
        <a class="link-row" href="#/journal">${icon('journal')}<span class="grow"><b>Journal</b><span class="muted small">${plural(P.journalList().filter((e) => e.kind !== 'week').length, 'entry', 'entries')}</span></span>${icon('chevron')}</a>
      </section>
    </div>

    <section class="panel">
      <header class="panel-h"><h2>Course</h2><a href="#/course" class="muted small">Open the course map ${icon('chevron')}</a></header>
      <div class="unit-mini">${UNITS.map((u) => {
        const d = u.lessons.filter((l) => s.lessons[l.id]).length;
        const open = P.unitUnlocked(u.id);
        return `<a class="um ${open ? '' : 'locked'} ${P.testPassed(u.id) ? 'passed' : ''}" href="#/course/${u.id}" style="--u:${u.color}"><span class="um-no">${unitNo(u)}</span><span class="grow um-t">${esc(u.title)}</span><span class="muted small num">${open ? `${d}/${u.lessons.length}` : icon('lock')}</span></a>`;
      }).join('')}</div>
      <a class="link-row" href="#/topics">${icon('course')}<span class="grow"><b>Topics library</b><span class="muted small">${TOPIC_LESSONS.length} lessons organised by concept</span></span>${icon('chevron')}</a>
    </section>
    ${DISCLAIMER}
    <p class="foot-word" aria-hidden="true">Chart <em>Dojo</em></p>`;
  // keep the clock live
  const tick = setInterval(() => {
    const el = $('[data-live-session]');
    if (!el) return clearInterval(tick);
    el.outerHTML = sessionCard();
  }, 30000);
  onLeave(() => clearInterval(tick));
}

// -------------------------------------------------------------------------------------------- course

export function course(focusUnit) {
  setChrome('main', 'course');
  const s = P.get();
  const doneN = LESSONS.filter((l) => s.lessons[l.id]).length;
  const current = P.nextStep()?.unit?.id;
  view().innerHTML = `
    <header class="page-head"><div><h1>Course</h1><p class="lede">The ICT 2022 Mentorship, episode by episode: ${LESSONS.length} lessons in ${UNITS.length} units, one lesson per episode of the ${PLAYLIST?.episodes || 41}-episode playlist (28 and 29 share one). Every lesson is open: take them in any order. Each unit ends with an optional test.</p></div>
      <div class="head-stat">${ring(doneN / LESSONS.length, 64, 6, `${Math.round((doneN / LESSONS.length) * 100)}%`)}</div></header>
    <a class="track-link" href="#/topics" data-testid="topics-link">${icon('course')}<span class="grow"><b>Prefer to study one idea at a time?</b><span class="muted small">The Topics library has ${TOPIC_LESSONS.length} lessons in ${TOPIC_UNITS.length} topics, from swing points to risk. Your progress there is kept.</span></span>${icon('chevron')}</a>
    <div class="units">${UNITS.map((u) => unitBlock(u, (focusUnit || current) === u.id)).join('')}</div>
    ${DISCLAIMER}`;
  if (focusUnit) document.querySelector(`[data-unit="${focusUnit}"]`)?.scrollIntoView({ block: 'start' });
}

// -------------------------------------------------------------------------------------------- topics

/** The Topics library: the original concept-by-concept lessons. */
export function topics(focusUnit) {
  setChrome('main', 'course');
  const s = P.get();
  const doneN = TOPIC_LESSONS.filter((l) => s.lessons[l.id]).length;
  view().innerHTML = `
    <header class="page-head"><div><p class="eyebrow"><a href="#/course">${icon('back')} Course</a></p><h1>Topics</h1><p class="lede">The same material organised by concept: ${TOPIC_LESSONS.length} lessons in ${TOPIC_UNITS.length} topics, each drawing on every episode that covers it. Use it to revise one idea across the whole playlist. Every lesson is open and each topic has an optional test.</p></div>
      <div class="head-stat">${ring(doneN / TOPIC_LESSONS.length, 64, 6, `${Math.round((doneN / TOPIC_LESSONS.length) * 100)}%`)}</div></header>
    <div class="units">${TOPIC_UNITS.map((u) => unitBlock(u, focusUnit === u.id)).join('')}</div>
    ${DISCLAIMER}`;
  if (focusUnit) document.querySelector(`[data-unit="${focusUnit}"]`)?.scrollIntoView({ block: 'start' });
}

/** The next thing to do inside a topic unit after finishing a lesson: its next lesson, else its test. */
function nextInTopics(u) {
  const s = P.get();
  const units = trackUnits(u);
  for (const x of units.slice(units.indexOf(u))) {
    const l = x.lessons.find((y) => !s.lessons[y.id]);
    if (l) return { type: 'lesson', lesson: l, unit: x };
    if (!P.testPassed(x.id)) return { type: 'test', unit: x };
  }
  return null;
}

function unitBlock(u, open) {
  const s = P.get();
  const unlocked = P.unitUnlocked(u.id);
  const d = u.lessons.filter((l) => s.lessons[l.id]).length;
  const passed = P.testPassed(u.id);
  const t = s.tests[u.id];
  const testOpen = P.testUnlocked(u.id);
  const next = P.nextStep();
  return `<details class="unit ${unlocked ? '' : 'locked'} ${passed ? 'passed' : ''}" style="--u:${u.color}" data-unit="${u.id}" ${open ? 'open' : ''}>
    <summary>
      <span class="unit-no">${unitNo(u)}</span>
      <span class="grow"><span class="unit-title">${esc(u.title)}</span><span class="unit-sub">${esc(u.sub)}</span></span>
      <span class="unit-state">${passed ? `<span class="tag ok">${icon('check')} Passed</span>` : unlocked ? `<span class="num">${d}/${u.lessons.length}</span>` : `<span class="tag">${icon('lock')} Locked</span>`}</span>
      ${icon('down', 'caret')}
    </summary>
    <ol class="steps">
      ${u.lessons.map((l) => {
        const lo = P.lessonUnlocked(l.id);
        const stars = s.lessons[l.id]?.stars || 0;
        const isNext = next && next.type === 'lesson' && next.lesson.id === l.id;
        return `<li class="${stars ? 'done' : ''} ${isNext ? 'next' : ''} ${lo ? '' : 'locked'}"><a href="${lo ? `#/lesson/${l.id}` : '#/course'}" data-lesson="${l.id}" aria-label="${esc(l.title)}${lo ? '' : ' (locked)'}">
          <span class="dot">${stars ? icon('check') : lo ? '' : icon('lock')}</span>
          <span class="grow"><span class="st-title">${esc(l.title)}</span><span class="st-meta">${plural(l.cards.length, 'card')} · ${plural(l.quiz.length, 'question')}${l.drills.some((x) => hasDrill(x.d)) ? ` · ${plural(l.drills.filter((x) => hasDrill(x.d)).length, 'drill')}` : ''}</span></span>
          ${stars ? `<span class="stars">${[1, 2, 3].map((n) => `<i class="${n <= stars ? 'on' : ''}">${icon('star')}</i>`).join('')}</span>` : isNext ? '<span class="tag accent">Next</span>' : ''}
        </a></li>`;
      }).join('')}
      <li class="test ${passed ? 'done' : ''} ${testOpen ? '' : 'locked'}"><a href="${testOpen ? `#/test/${u.id}` : trackHref(u)}" data-test="${u.id}">
        <span class="dot">${passed ? icon('check') : icon('trophy')}</span>
        <span class="grow"><span class="st-title">${u.track === 'topics' ? 'Topic test' : 'Unit test'}</span><span class="st-meta">${t ? `Best ${Math.round(t.score * 100)}%` : '12 questions · pass with 80%'}</span></span>
      </a></li>
    </ol>
  </details>`;
}

// -------------------------------------------------------------------------------------------- lesson

export function lesson(id) {
  const L = lessonById(id);
  if (!L || !P.lessonUnlocked(id)) return go('#/course');
  setChrome('focus');
  const home = L.track === 'topics' ? '#/topics' : '#/course';
  const unit = unitById(L.unit);
  const pages = ['intro', ...L.cards.map((_, k) => k), 'rules'];
  const drills = drillSpecs(L);
  let k = 0;
  const draw = () => {
    const pg = pages[k];
    let body = '';
    if (pg === 'intro') {
      body = `<p class="eyebrow">${unitLabel(unit)} · ${esc(unit.title)}</p>
        <h1 class="display">${esc(L.title)}</h1>
        <div class="lesson-meta">${plural(L.cards.length, 'card')} · ${plural(L.quiz.length, 'quiz question')}${drills.length ? ` · ${plural(drills.length, 'drill type')}` : ''}</div>
        <section class="goals"><h3>In this lesson you will</h3><ul>${L.goals.map((g) => `<li>${icon('target')}<span>${inline(g)}</span></li>`).join('')}</ul></section>
        <section class="watch"><h3>Watch alongside</h3><p class="muted small">Each chip opens the episode on YouTube at that minute.</p><div class="src-strip" data-testid="sources">${L.src.map(srcChip).join('')}</div></section>`;
    } else if (pg === 'rules') {
      body = `<p class="eyebrow">${esc(L.title)} · summary</p>
        <h1 class="display">Before the quiz</h1>
        <div class="rm">
          <section class="callout rules"><h3>${icon('check')} Rules</h3><ul>${L.rules.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></section>
          <section class="callout mistakes"><h3>${icon('x')} Common mistakes</h3><ul>${L.mistakes.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></section>
        </div>
        <p class="muted small">Next: ${plural(L.quiz.length, 'quiz question')}${drills.length ? ' then chart drills' : ''}. Missed questions come back at the end.</p>`;
    } else {
      const c = L.cards[pg];
      const ex = c.ex && hasDrill(c.ex.d);
      body = `<p class="eyebrow">${esc(L.title)} · ${pg + 1} of ${L.cards.length}</p>
        <h1 class="display sm">${esc(c.h)}</h1>
        <div class="prose">${md(c.md)}</div>
        ${ex ? `<figure class="example"><div class="ex-chart chart-panel"></div><figcaption><span class="ex-cap muted small"></span><button class="btn ghost small ex-new" type="button">${icon('review')} New example</button></figcaption></figure>` : ''}`;
    }
    view().innerHTML = `
      <div class="focus reader">
        <header class="f-top">
          <a class="f-close" href="${home}" aria-label="Close lesson">${icon('x')}</a>
          <div class="f-title"><span>${esc(L.title)}</span></div>
          <div class="f-steps">${pages.map((_, j) => `<i class="${j < k ? 'done' : j === k ? 'on' : ''}"></i>`).join('')}</div>
          <span class="f-hud">${k + 1} / ${pages.length}</span>
        </header>
        <article class="f-body lesson-page" data-page="${pg}">${body}</article>
        <footer class="f-foot"><div class="f-actions">
          ${k > 0 ? `<button class="btn ghost" type="button" data-act="back">${icon('back')} Back</button>` : '<span></span>'}
          <button class="btn primary" type="button" data-act="next" data-testid="lesson-next">${pg === 'rules' ? 'Start the quiz' : 'Next'} ${icon('arrow')}</button>
        </div></footer>
      </div>`;
    const c = typeof pg === 'number' ? L.cards[pg] : null;
    if (c && c.ex && hasDrill(c.ex.d)) {
      const ex = () => {
        const q = makeQ({ d: c.ex.d, args: c.ex.args, lesson: L });
        if (!q.candles) {
          $('.example').hidden = true;
          return;
        }
        drawChart($('.ex-chart'), { candles: q.candles, inst: q.inst, levels: q.levels, times: q.times, ann: [...(q.ann || []).filter((a) => a.t !== 'zone'), ...(q.reveal || [])] });
        $('.ex-cap').innerHTML = q.answerLabel && q.kind === 'choice' ? `Worked example · ${q.answerLabel}` : 'Worked example, answer marked';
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
    const extra = drills.length ? Array.from({ length: Math.min(5, Math.max(3, drills.length * 2)) }, () => weighted(r, drills)) : [];
    runQuiz(quizOpts({
      title: L.title,
      showLesson: false,
      queue: [...shuffle(quizSpecs(L)), ...extra],
      retryWrong: true,
      exit: home,
      onFinish: (res) => {
        const stars = res.mistakes === 0 ? 3 : res.mistakes <= 2 ? 2 : 1;
        const first = !P.get().lessons[L.id];
        P.finishLesson(L.id, stars);
        const bonus = (first ? 20 : 5) + (stars === 3 ? 10 : 0);
        gainXp(bonus);
        badgeToasts();
        const nx = L.track === 'topics' ? nextInTopics(unit) : P.nextStep();
        return {
          stars,
          bonus,
          headline: stars === 3 ? 'Lesson complete, no mistakes' : 'Lesson complete',
          extra: '<p class="muted">Every question and drill from this lesson is now in your review queue.</p>',
          nextHref: nx ? (nx.type === 'lesson' ? `#/lesson/${nx.lesson.id}` : `#/test/${nx.unit.id}`) : home,
          nextLabel: nx ? (nx.type === 'lesson' ? `Next: ${nx.lesson.title}` : `Take the ${nx.unit.track === 'topics' ? 'topic' : 'unit'} test`) : 'Done',
        };
      },
    }));
  };
  draw();
}

// --------------------------------------------------------------------------------------- unit test

export function unitTest(unitId) {
  const u = unitById(unitId);
  if (!u || !P.testUnlocked(unitId)) return go('#/course');
  const home = trackHref(u);
  const kind = u.track === 'topics' ? 'Topic' : 'Unit';
  const r = makeRng(rnd());
  const quiz = sample(u.lessons.flatMap(quizSpecs), 8);
  const drills = u.lessons.flatMap(drillSpecs);
  const items = drills.length ? Array.from({ length: 4 }, () => weighted(r, drills)) : sample(u.lessons.flatMap(quizSpecs).filter((x) => !quiz.includes(x)), 4);
  runQuiz(quizOpts({
    title: `${unitLabel(u)} test`,
    queue: shuffle([...quiz, ...items]),
    mode: 'test',
    exit: home,
    onFinish: (res) => {
      const score = res.correct / Math.max(1, res.answered);
      const pass = score >= P.PASS;
      const first = !P.testPassed(u.id);
      P.finishTest(u.id, score);
      if (pass && first) gainXp(50);
      badgeToasts();
      const units = trackUnits(u);
      const nu = units[units.indexOf(u) + 1];
      return {
        fail: !pass,
        icon: 'trophy',
        headline: pass ? `${kind} passed · ${Math.round(score * 100)}%` : `${Math.round(score * 100)}% · you need 80%`,
        bonus: pass && first ? 50 : 0,
        extra: `<p class="muted">${pass ? (nu ? `Next up: ${unitLabel(nu)}, ${esc(nu.title)}.` : `That was the last ${kind.toLowerCase()}.`) : `Revisit the lessons in this ${kind.toLowerCase()} or run a daily review, then try again.`}</p>`,
        nextHref: pass && nu ? `#/lesson/${nu.lessons[0].id}` : home,
        nextLabel: pass && nu ? `Start ${unitLabel(nu).toLowerCase()}` : (u.track === 'topics' ? 'Back to topics' : 'Back to the course'),
      };
    },
  }));
}

// -------------------------------------------------------------------------------- review and daily

/** Daily review: due cards first (up to 15), then weak spots from finished lessons. */
export function review() {
  const done = ALL_LESSONS.filter((l) => P.get().lessons[l.id]);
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
  runQuiz(quizOpts({
    title: 'Daily review',
    queue,
    mode: 'review',
    onFinish: () => {
      const first = !P.get().reviews[P.today()];
      P.markReview();
      if (first) gainXp(20);
      badgeToasts();
      const st = P.srsStats();
      return {
        icon: 'memory',
        headline: 'Review complete',
        bonus: first ? 20 : 0,
        extra: `<p class="muted">${due.length ? `${plural(due.length, 'due card')} reviewed.` : 'Nothing was due, so you practised weak spots.'} ${st.due ? `${st.due} still due.` : 'Your queue is clear for today.'}</p>`,
      };
    },
  }));
}

export function daily() {
  const day = P.today();
  const seed = [...day].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
  const r = makeRng(seed);
  const lessons = openLessons();
  const pool = [...drillPool(lessons), ...lessons.flatMap(quizSpecs).map((x) => ({ ...x, w: 0.5 }))];
  runQuiz(quizOpts({
    title: 'Daily challenge',
    queue: Array.from({ length: 5 }, () => weighted(r, pool)),
    mode: 'daily',
    onFinish: () => {
      const first = !P.get().daily[day];
      if (first) {
        P.markDaily();
        gainXp(30);
      }
      badgeToasts();
      return { icon: 'target', headline: first ? 'Daily challenge done' : 'Done again', bonus: first ? 30 : 0, extra: '<p class="muted">A new one unlocks tomorrow.</p>', retry: false };
    },
  }));
}

export { zoneLabel };
