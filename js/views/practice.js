// Practice: the hub, the drill library, the setup simulator, Speed and Survival.

import { DRILLS } from '../drills.js';
import { drawChart } from '../chart.js';
import { ALL_LESSONS, CONCEPTS, lessonById } from '../content.js';
import * as P from '../progress.js';
import { runQuiz } from '../quiz.js';
import { makeRng } from '../market.js';
import { $, $$, esc, icon, setChrome, view, fmtR, pageHead, onLeave, plural, toast } from '../ui.js';
import { SYMBOLS, symbolById, MISSIONS, randomDate, nyHm } from '../replay.js';
import { savedSession, sessionHash, missionHash, findMission, dateLabel } from './replay.js';
import { NEWS_MISSIONS, NEWS_DAYS, KINDS, daysOf } from '../news.js';

const GLYPH = { nyam: '8:30', london: 'Asia', bias: 'Bias', one: '×1', 'news-cpi': 'CPI', 'news-ppi': 'PPI', 'news-nfp': 'NFP', 'news-fomc': 'FOMC' };
import { makeQ, drillSpecs, weighted, openLessons, drillPool, gainXp, badgeToasts, recordAnswer, hasDrill, rnd } from '../specs.js';
import { sound } from '../fx.js';

const quizOpts = (o) => ({ makeQ, onAnswer: recordAnswer, gainXp, ...o });

/** Every built drill type, with the lessons that use it. */
export function drillCatalog() {
  const map = new Map();
  for (const l of ALL_LESSONS) for (const d of l.drills) {
    if (!hasDrill(d.d)) continue;
    if (!map.has(d.d)) map.set(d.d, { id: d.d, concept: l.concept, lessons: [], specs: [] });
    const e = map.get(d.d);
    if (!e.lessons.includes(l)) e.lessons.push(l);
    e.specs.push({ ...d, lesson: l, key: `d:${l.id}:${d.d}` });
  }
  return [...map.values()];
}
const DRILL_NAMES = {
  candleAnatomy: 'Candle anatomy', swingTap: 'Swing points', dispZones: 'Spot displacement', liqZones: 'Where is the liquidity', eqTap: 'Equal highs / lows',
  sweepTap: 'Tap the sweep', fvgTap: 'Find the FVG', obTap: 'Order block series', pdMC: 'Premium or discount', oteTap: 'OTE zone', amdMC: 'Power of 3',
  setupMC: 'Valid setup?', mssTap: 'Market structure shift', killzoneMC: 'Session windows', sessionMC: 'Which session?', trendMC: 'Read the structure',
  bodyRespect: 'Bodies vs wicks', hierarchyTap: 'Short / intermediate / long term', hierarchyMC: 'Swing hierarchy', mssValidMC: 'Real shift or not?', drawMC: 'Draw on liquidity',
  orderOfLiquidityMC: 'Order of liquidity', sweepOrRun: 'Sweep or run?', levelMapTap: 'Map the levels', irlErlTap: 'Internal vs external', threeDrivesTap: 'Three drives',
  purgeRevertMC: 'Purge and revert', fvgEdgesMC: 'FVG edges', fvgFillMC: 'FVG fills', twoFvgMC: 'Two gaps', topDownMC: 'Top-down scan', premiumFilterMC: 'Premium / discount filter',
  anchorMC: 'Anchor the range', rangePickMC: 'Pick the range', pdArrayMC: 'PD arrays', meanThresholdTap: 'Mean threshold', obValidMC: 'Valid order block?', orderFlowMC: 'Order flow',
  breakerTap: 'Breakers', tzConvert: 'Time zone convert', sessionClock: 'Session clock', openingPriceMC: 'Opening prices', lunchMC: 'Lunch hour', consolidationDayMC: 'Consolidation days',
  newsDayMC: 'News days', sundayGapMC: 'Sunday gap', weekPlanMC: 'Plan the week', londonMC: 'London session', weeklyDrawMC: 'Weekly draw', openingRangeMC: 'Opening range',
  dailyBiasMC: 'Daily bias', standAsideMC: 'When to stand aside', changeGearsMC: 'Change gears', tandemMC: 'ES and NQ in tandem', smtMC: 'SMT divergence', riskOnMC: 'Risk on / off',
  pairPickMC: 'Pick the index', checklistOrder: 'Model checklist', modelScene: 'Full model scene', twoStrategiesMC: 'Two strategies', entryMenuMC: 'Entry menu', stopPlaceMC: 'Stop placement',
  validSetupMC: 'What is missing?', sessionPlanMC: 'Session plan', starterMathMC: 'Starter objective', contractMath: 'Contract maths', targetLadderMC: 'Target ladder', fluffMC: 'Fluff the exit',
  projectionMC: 'SD projections', partialsMC: 'Partials', stopRuleCalc: 'Stop rule', pyramidMC: 'Stable pyramid', sizingCalc: 'Position size', drawdownSim: 'Drawdown protocol',
  compoundCalc: 'Compounding check', disciplineMC: 'Discipline', journalTemplate: 'Journal notes',
};
export const drillName = (id) => DRILL_NAMES[id] || id.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()).replace(/ M C$| Tap$| Calc$/, '');

export function practice() {
  setChrome('main', 'practice');
  const cat = drillCatalog();
  const byConcept = {};
  for (const d of cat) (byConcept[d.concept] ||= []).push(d);
  const rs = P.replayStats();
  const saved = savedSession();
  const recent = P.replayList().slice(0, 5);
  const maxDate = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);
  const sym0 = SYMBOLS[0];
  view().innerHTML = `
    ${pageHead('Practice', 'Replay real markets candle by candle, then sharpen single skills with drills.')}
    <section class="rp-hero" data-testid="replay-hero">
      <div class="rp-hero-main">
        <p class="eyebrow">Market replay · real data</p>
        <h2>Replay any day since 2020</h2>
        <p>Real Binance candles revealed one bar at a time, in New York time with the ICT sessions shaded. Mark the chart, place bracket orders and get every trade scored in R.</p>
        <form class="rp-form" id="rp-form">
          <label><span>Market</span><select id="rf-sym">${SYMBOLS.map((s) => `<option value="${s.id}">${esc(s.short)}/USDT · ${esc(s.name)}</option>`).join('')}</select></label>
          <label><span>Day</span><input id="rf-date" type="date" min="${sym0.from}" max="${maxDate}" value="${randomDate(sym0)}" required></label>
          <label><span>Start at (NY)</span><select id="rf-hm">${[['00:00', '00:00 · midnight'], ['02:00', '02:00 · London'], ['07:00', '07:00 · before NY'], ['08:30', '08:30 · NY AM'], ['09:30', '09:30 · NY open'], ['13:30', '13:30 · NY PM']].map(([v, l]) => `<option value="${v}" ${v === '07:00' ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <div class="rp-form-btns">
            <button class="btn primary big" type="submit" data-testid="replay-start">${icon('play')} Start replay</button>
            <button class="btn ghost big" type="button" data-act="rand" title="Pick another random weekday">${icon('review')} Random day</button>
          </div>
        </form>
      </div>
      <div class="rp-hero-side">
        ${saved ? `<a class="rp-resume" href="#/replay/resume" data-testid="replay-resume">${icon('replay')}<span><b>Resume replay</b><span>${esc(symbolById(saved.symbol).short)}/USDT · ${dateLabel(saved.origin)} · ${nyHm(saved.at)} NY${saved.mission ? ` · ${esc(findMission(saved.mission)?.title || '')}` : ''}</span></span>${icon('chevron')}</a>` : ''}
        <div class="rp-stats">
          <div><b>${rs.sessions}</b><span>sessions</span></div>
          <div><b>${rs.trades}</b><span>trades</span></div>
          <div><b>${rs.winRate == null ? '—' : `${Math.round(rs.winRate * 100)}%`}</b><span>win rate</span></div>
          <div><b class="${rs.totalR > 0 ? 't-bull' : rs.totalR < 0 ? 't-bear' : ''}">${fmtR(rs.totalR)}</b><span>total</span></div>
        </div>
        <ul class="rp-keys muted small">
          <li><kbd>Space</kbd> play / pause · <kbd>→</kbd> one candle</li>
          <li><kbd>H</kbd> line · <kbd>T</kbd> trend · <kbd>R</kbd> zone · <kbd>F</kbd> OTE fib</li>
        </ul>
      </div>
    </section>

    <header class="sec-h"><h2>Guided missions</h2><span class="muted small">a random real day, a time window and the playlist checklist</span></header>
    <div class="mission-grid" data-testid="missions">${MISSIONS.map((m) => `<a class="mission m-${m.id}" href="${missionHash(m.id)}" data-mission="${m.id}">
        <span class="art" aria-hidden="true"><span class="glyph">${GLYPH[m.id] || ''}</span></span>
        <b>${esc(m.title)}</b><span class="mission-t">${m.from}–${m.to} New York</span>
        <span class="muted small">${esc(m.desc)}</span>
        <span class="mission-go">Start ${icon('arrow')}</span></a>`).join('')}</div>

    <header class="sec-h"><h2>News days</h2><a class="muted small" href="#/news" data-testid="news-all">All ${NEWS_DAYS.length} real news days ${icon('chevron')}</a></header>
    <div class="mission-grid news-grid" data-testid="news-missions">${NEWS_MISSIONS.map((m) => `<a class="mission m-${m.id}" href="${missionHash(m.id)}" data-news="${m.kind}">
        <span class="art" aria-hidden="true"><span class="glyph">${GLYPH[m.id]}</span></span>
        <b>${esc(m.title)}</b><span class="mission-t">${KINDS[m.kind].time} New York · ${plural(daysOf(m.kind).length, 'real day')}</span>
        <span class="muted small">${esc(m.desc)}</span>
        <span class="mission-go">Random ${esc(KINDS[m.kind].name)} day ${icon('arrow')}</span></a>`).join('')}</div>

    ${recent.length ? `<header class="sec-h"><h2>Recent replays</h2></header>
    <div class="j-list rp-recent">${recent.map((r) => {
      const s = symbolById(r.symbol);
      const m = findMission(r.mission);
      return `<a class="j-item" href="#/replay/${r.symbol}/${r.origin}${r.mission ? `/${r.mission}` : ''}">
        <span class="j-date"><b>${dateLabel(r.origin, { day: 'numeric' })}</b><span>${dateLabel(r.origin, { month: 'short' })}</span></span>
        <span class="j-main"><span class="j-title">${esc(s?.short || r.symbol)}/USDT ${m ? `<span class="tag accent">${esc(m.title)}</span>` : ''}</span><span class="muted small">${dateLabel(r.origin, { year: 'numeric' })} · ${plural(r.n || 0, 'trade')}${r.verdict && r.bias ? ` · bias ${r.bias === r.verdict ? 'right' : 'wrong'}` : ''}</span></span>
        <span class="j-r ${r.r > 0 ? 't-bull' : r.r < 0 ? 't-bear' : ''}">${r.n ? fmtR(r.r) : '—'}</span></a>`;
    }).join('')}</div>` : ''}

    <header class="sec-h"><h2>Simulated practice</h2><span class="muted small">generated NQ charts, graded against the model</span></header>
    <div class="sim-grid">
      <a class="link-card" href="#/day" data-testid="day">${icon('day')}<div><b>Trade the Day</b><span>A full synthetic NQ session, graded on plan and execution</span></div>${icon('chevron')}</a>
      <a class="link-card" href="#/sim" data-testid="sim">${icon('practice')}<div><b>Setup simulator</b><span>10 charts · long, short or no trade · ${fmtR(P.simR())} all-time</span></div>${icon('chevron')}</a>
      <a class="link-card" href="#/speed">${icon('bolt')}<div><b>Speed spot</b><span>60 seconds of recognition · best ${P.arcadeMax('speed')}</span></div>${icon('chevron')}</a>
      <a class="link-card" href="#/survival">${icon('heart')}<div><b>Survival</b><span>Mixed drills, three misses · best ${P.arcadeMax('survival')}</span></div>${icon('chevron')}</a>
    </div>

    <header class="sec-h"><h2>Skill drills</h2><span class="muted small">${plural(cat.length, 'drill type')} · open a topic, pick a drill, run 8 in a row</span></header>
    <div class="search-box drill-search">${icon('search')}<input type="search" id="drill-q" placeholder="Find a drill: FVG, sweep, OTE…" aria-label="Find a drill"></div>
    <div class="drill-grid">${Object.entries(byConcept).map(([c, list]) => {
      const m = P.mastery(c);
      return `<details class="drill-group" data-concept="${c}"><summary><span class="dg-name">${esc(CONCEPTS[c]?.name || c)}</span><span class="dg-meta">${m.pct != null ? `<span class="tag ${m.pct < 0.6 ? 'bad' : m.pct >= 0.85 ? 'ok' : ''}">${Math.round(m.pct * 100)}%</span>` : ''}<span class="muted small">${list.length}</span>${icon('down', 'caret')}</span></summary>
        ${list.map((d) => `<a class="drill-item" href="#/drill/${d.id}">${esc(drillName(d.id))}${icon('chevron')}</a>`).join('')}</details>`;
    }).join('')}</div>`;

  const symSel = $('#rf-sym');
  const dateIn = $('#rf-date');
  symSel.onchange = () => {
    const s = symbolById(symSel.value);
    dateIn.min = s.from;
    if (dateIn.value < s.from) dateIn.value = randomDate(s);
  };
  $('[data-act=rand]').onclick = () => (dateIn.value = randomDate(symbolById(symSel.value)));
  $('#rp-form').onsubmit = (e) => {
    e.preventDefault();
    const s = symbolById(symSel.value);
    const d = dateIn.value;
    if (!d || d < s.from || d > maxDate) {
      toast(`${icon('x')}<span>Pick a day between ${s.from} and ${maxDate}.</span>`);
      return;
    }
    location.hash = sessionHash(s.id, d, $('#rf-hm').value);
  };
  $('#drill-q').oninput = (e) => {
    const q = e.target.value.trim().toLowerCase();
    $$('.drill-group').forEach((g) => {
      let any = false;
      $$('.drill-item', g).forEach((it) => {
        const hit = !q || it.textContent.toLowerCase().includes(q) || g.querySelector('.dg-name').textContent.toLowerCase().includes(q);
        it.hidden = !hit;
        any ||= hit;
      });
      g.hidden = !any;
      g.open = !!q && any;
    });
  };
}

/** Run 8 of one drill type: #/drill/<id>. */
export function drillRun(id) {
  const cat = drillCatalog().find((d) => d.id === id);
  if (!cat) return location.replace('#/practice');
  const r = makeRng(rnd());
  runQuiz(quizOpts({
    title: drillName(id),
    queue: Array.from({ length: 8 }, () => weighted(r, cat.specs)),
    exit: '#/practice',
    onFinish: (res) => {
      badgeToasts();
      return { icon: 'target', headline: `${res.correct} of ${res.answered} right`, extra: `<p class="muted">${esc(drillName(id))} · used in ${cat.lessons.map((l) => esc(l.title)).join(', ')}</p>` };
    },
  }));
}

/** Practise one concept: all its built drills. #/drills/<concept>. */
export function conceptRun(concept) {
  const pool = drillCatalog().filter((d) => d.concept === concept).flatMap((d) => d.specs);
  const lessons = ALL_LESSONS.filter((l) => l.concept === concept);
  const quiz = lessons.flatMap((l) => l.quiz.map((quiz, n) => ({ quiz, lesson: l, n, key: `q:${l.id}:${n}`, w: 0.6 })));
  const all = [...pool, ...quiz];
  if (!all.length) return location.replace('#/practice');
  const r = makeRng(rnd());
  runQuiz(quizOpts({
    title: CONCEPTS[concept]?.name || concept,
    queue: Array.from({ length: 8 }, () => weighted(r, all)),
    exit: '#/',
    onFinish: (res) => ({ icon: 'target', headline: `${res.correct} of ${res.answered} right` }),
  }));
}

const SPEED = ['swingTap', 'fvgTap', 'sweepTap', 'eqTap', 'liqZones', 'pdMC', 'obTap', 'mssTap', 'dispZones', 'bodyRespect', 'sweepOrRun', 'fvgEdgesMC', 'hierarchyTap', 'threeDrivesTap', 'irlErlTap'];
function arcadePool(filter) {
  let pool = drillPool(openLessons());
  if (filter) pool = pool.filter((d) => filter.includes(d.d));
  if (pool.length < 3) pool = drillPool(ALL_LESSONS).filter((d) => !filter || filter.includes(d.d)).slice(0, 10);
  return pool;
}

export function speed() {
  const pool = arcadePool(SPEED);
  const r = makeRng(rnd());
  runQuiz(quizOpts({
    title: 'Speed spot',
    mode: 'speed',
    seconds: 60,
    xpEach: 3,
    exit: '#/practice',
    next: () => weighted(r, pool),
    onFinish: (res) => {
      const best = P.arcadeMax('speed');
      P.arcadeRecord({ speed: res.correct });
      badgeToasts();
      return { icon: 'bolt', headline: `${res.correct} in 60 seconds`, extra: `<p class="muted">${res.correct > best ? 'New personal best.' : `Best: ${best}`}</p>` };
    },
  }));
}

export function survival() {
  const pool = arcadePool();
  const r = makeRng(rnd());
  runQuiz(quizOpts({
    title: 'Survival',
    mode: 'survival',
    lives: 3,
    xpEach: 3,
    exit: '#/practice',
    next: () => weighted(r, pool),
    onFinish: (res) => {
      const best = P.arcadeMax('survival');
      P.arcadeRecord({ survival: res.correct });
      badgeToasts();
      return { icon: 'heart', headline: `${res.correct} right before three misses`, extra: `<p class="muted">${res.correct > best ? 'New personal best.' : `Best: ${best}`}</p>` };
    },
  }));
}

// ------------------------------------------------------------------------------------- setup simulator

export function sim() {
  setChrome('focus');
  const ROUNDS = 10;
  let round = 0;
  let totalR = 0;
  let decisionsRight = 0;
  let waits = 0;
  const equity = [0];
  let ended = false;
  let anim = null;
  const host = view();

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
      if (side === 'long' ? c.l <= stop : c.h >= stop) return { R: -1, at: k, entry, stop, target };
      if (side === 'long' ? c.h >= target : c.l <= target) return { R: Math.round((Math.abs(target - entry) / risk) * 10) / 10, at: k, entry, stop, target };
    }
    const last = fut[fut.length - 1].c;
    return { R: Math.round((((side === 'long' ? 1 : -1) * (last - entry)) / risk) * 10) / 10, at: fut.length - 1, entry, stop, target };
  };

  const top = () => `<header class="f-top">
      <a class="f-close" href="#/practice" aria-label="Quit simulator">${icon('x')}</a>
      <div class="f-title"><span>Setup simulator</span></div>
      <div class="f-bar"><i style="width:${(round / ROUNDS) * 100}%"></i></div>
      <span class="f-hud">${Math.min(ROUNDS, round + 1)}/${ROUNDS} · <b class="${totalR >= 0 ? 't-bull' : 't-bear'}">${fmtR(totalR)}</b></span>
    </header>`;

  function play() {
    if (ended) return;
    if (round >= ROUNDS) return summary();
    const q = DRILLS.setupMC(rnd(), { hints: false });
    host.innerHTML = `
      <div class="focus quiz">
        ${top()}
        <div class="f-body"><div class="qz qz-split"><div class="qz-main">
          <p class="q-prompt">${q.prompt}</p>
          <div class="q-chart chart-panel"></div>
        </div><div class="qz-side">
          <div class="q-options sim-opts">
            <button type="button" class="opt long" data-side="long">${icon('trend')} Long</button>
            <button type="button" class="opt short" data-side="short">${icon('drop')} Short</button>
            <button type="button" class="opt" data-side="wait">${icon('pause')} No trade</button>
          </div>
          <p class="muted small">Checklist: liquidity run → displacement through the short-term swing → FVG in the right half of the leg.</p>
        </div></div></div>
        <footer class="f-foot"><div class="q-feedback" aria-live="assertive"></div><div class="f-actions"><button class="btn primary q-check" type="button" hidden>Next chart</button></div></footer>
      </div>`;
    drawChart($('.q-chart'), { candles: q.candles, inst: q.inst, ann: [] });
    $$('[data-side]').forEach((b) => (b.onclick = () => decide(q, b.dataset.side)));
    window.dojo._sim = { q, decide: (s) => decide(q, s) };
  }

  function decide(q, side) {
    $$('[data-side]').forEach((b) => {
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
      drawChart($('.q-chart'), { candles: q.full.slice(0, k), inst: q.inst, ann, levels, xSlots: q.full.length });
      if (k >= end) {
        clearInterval(anim);
        settle(q, side, res, right);
      }
    }, 80);
  }

  function settle(q, side, res, right) {
    const R = res ? res.R : 0;
    totalR = Math.round((totalR + R) * 10) / 10;
    equity.push(totalR);
    if (side === 'wait' && right) waits++;
    P.arcadeRecord({ simGain: Math.max(0, R), simLoss: Math.max(0, -R), simN: 1, simWaits: side === 'wait' && right ? 1 : 0 });
    round++;
    $('.f-foot').classList.add(right ? 'good' : 'bad');
    const idea = q.setupKind === 'valid' ? `This was a valid <b>${q.trade.side}</b>.` : 'There was <b>no valid setup</b>.';
    const result = res ? `Result <b class="${R >= 0 ? 't-bull' : 't-bear'}">${fmtR(R)}</b>.` : 'You stayed flat: <b>0R</b>.';
    let note = '';
    if (right && R < 0) note = 'Right decision, losing trade. The edge shows over many trades, not one.';
    else if (!right && R > 0) note = 'It paid this time, but it was not the model. Lucky trades build bad habits.';
    $('.q-feedback').innerHTML = `<div class="fb-head">${icon(right ? 'check' : 'x')}<b>${right ? 'On model' : 'Off model'}</b>${right ? '<span class="xp">+15 XP</span>' : ''}</div><div>${idea} ${result}</div>${note ? `<div class="why">${note}</div>` : ''}<div class="why">${q.why}</div>`;
    $('.f-hud').innerHTML = `${round}/${ROUNDS} · <b class="${totalR >= 0 ? 't-bull' : 't-bear'}">${fmtR(totalR)}</b>`;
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
    host.innerHTML = `
      <div class="focus result">
        <div class="result-card">
          <h1>${fmtR(totalR)} this session</h1>
          ${equityCurve(equity)}
          <div class="result-stats">
            <div><b>${decisionsRight}/${ROUNDS}</b><span>on-model decisions</span></div>
            <div><b>${waits}</b><span>correct no-trades</span></div>
            <div><b>${fmtR(P.simR())}</b><span>all-time</span></div>
          </div>
          <p class="muted small">Judge yourself on decisions, not on one session's P&amp;L.</p>
          <div class="result-actions"><a class="btn primary big" href="#/practice">Done</a><button class="btn ghost big" type="button" data-act="again">Go again</button></div>
        </div>
      </div>`;
    $('[data-act=again]').onclick = () => window.dispatchEvent(new HashChangeEvent('hashchange'));
  }

  onLeave(() => {
    ended = true;
    clearInterval(anim);
  });
  play();
}

/** A small equity curve in R (values per step). */
export function equityCurve(eq, { W = 320, H = 96, cls = '' } = {}) {
  const lo = Math.min(0, ...eq);
  const hi = Math.max(0.5, ...eq);
  const pts = eq.map((v, i) => `${(i / Math.max(1, eq.length - 1)) * W},${H - 6 - ((v - lo) / (hi - lo)) * (H - 12)}`).join(' ');
  const zeroY = H - 6 - ((0 - lo) / (hi - lo)) * (H - 12);
  const last = eq[eq.length - 1] || 0;
  return `<svg class="equity ${cls}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><line x1="0" x2="${W}" y1="${zeroY}" y2="${zeroY}" class="eq-zero"/><polyline points="${pts}" class="${last >= 0 ? 'eq-up' : 'eq-dn'}"/></svg>`;
}

export { lessonById, drillSpecs };
