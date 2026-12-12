// The question runner. Kinds: choice, zone, candle, point (chart taps), number, order, multi.
//
// runQuiz({ title, queue: [spec] | next: () => spec, makeQ, retryWrong, mode, seconds, lives, xpEach, exit,
//           onAnswer(q, ok), onFinish(res) → {stars?, bonus?, headline, extra?, nextHref?, nextLabel?, retry?} })

import { drawChart } from './chart.js';
import { $, $$, esc, icon, srcChip, setChrome, go, onLeave, view } from './ui.js';
import { sound, buzz } from './fx.js';

const isTap = (k) => k === 'candle' || k === 'point' || k === 'zone';

/** Render a question into `host` and wire its inputs. Returns {getSel, reveal(res), chart}. Used by the runner
 * and by multi-step screens (Trade the Day, the model scene). */
export function mountQuestion(host, q, { onSelect = () => {}, wide = true } = {}) {
  const hasChart = !!q.candles;
  let sel = null;
  let locked = false;
  let order = q.kind === 'order' ? q.items.map((x) => x.id) : null;
  const picks = new Set();
  host.innerHTML = `
    <div class="qz ${hasChart && wide && !['candle', 'point'].includes(q.kind) ? 'qz-split' : hasChart ? 'qz-wide' : ''}" data-kind="${q.kind}">
      <div class="qz-main">
        <p class="q-prompt">${q.prompt}</p>
        ${q.context ? `<div class="q-context">${q.context}</div>` : ''}
        ${hasChart ? '<div class="q-chart chart-panel"></div>' : ''}
        ${q.kind === 'candle' || q.kind === 'point' ? `<div class="q-nudge"><span class="muted small">${q.kind === 'candle' ? 'Tap a candle · fine-tune with ← →' : 'Tap a price · fine-tune with the arrows'}</span>
          <div class="nudge-btns">
            <button type="button" data-n="-1,0" aria-label="Left">${icon('back')}</button><button type="button" data-n="1,0" aria-label="Right">${icon('arrow')}</button>
            ${q.kind === 'point' ? `<button type="button" data-n="0,1" aria-label="Up">${icon('arrow', 'up')}</button><button type="button" data-n="0,-1" aria-label="Down">${icon('arrow', 'dn')}</button>` : ''}
          </div></div>` : ''}
      </div>
      <div class="qz-side">
        ${q.kind === 'choice' ? `<div class="q-options">${q.options.map((o, k) => `<button type="button" class="opt" data-choice="${esc(o.id)}"><span class="key">${k + 1}</span><span class="opt-t">${o.label}</span></button>`).join('')}</div>` : ''}
        ${q.kind === 'multi' ? `<p class="muted small">Select all that apply.</p><div class="q-options">${q.options.map((o) => `<button type="button" class="opt multi" data-pick="${esc(o.id)}" aria-pressed="false"><span class="box">${icon('check')}</span><span class="opt-t">${o.label}</span></button>`).join('')}</div>` : ''}
        ${q.kind === 'zone' ? `<div class="q-options zones">${q.zones.map((z) => `<button type="button" class="opt" data-zone="${z}">Zone ${z}</button>`).join('')}</div>` : ''}
        ${q.kind === 'order' ? `<p class="muted small">Put these in order, ${esc(q.orderHint || 'first at the top')}.</p><ol class="q-order"></ol>` : ''}
        ${q.kind === 'number' ? `<label class="q-number"><span class="sr">Your answer</span><input id="q-num" type="text" inputmode="decimal" autocomplete="off" placeholder="${esc(q.placeholder || 'Your answer')}"><span class="unit">${esc(q.unit || '')}</span></label>${q.hint ? `<p class="muted small">${q.hint}</p>` : ''}` : ''}
      </div>
    </div>`;
  const set = (s) => {
    sel = s;
    onSelect(s);
  };
  let chart = null;
  if (hasChart) {
    chart = drawChart($('.q-chart', host), {
      candles: q.candles,
      inst: q.inst,
      levels: q.levels,
      times: q.times,
      ann: [...(q.ann || [])],
      tap: isTap(q.kind) ? q.kind : null,
      onSelect: (s) => {
        sound('tap');
        set(s);
        syncZones();
      },
    });
  }
  const syncZones = () => $$('.q-options [data-zone]', host).forEach((b) => b.classList.toggle('is-selected', !!sel && sel.zone === b.dataset.zone));
  $$('[data-choice]', host).forEach((b) => (b.onclick = () => {
    if (locked) return;
    sound('tap');
    $$('[data-choice]', host).forEach((x) => x.classList.toggle('is-selected', x === b));
    set({ choice: b.dataset.choice });
  }));
  $$('[data-pick]', host).forEach((b) => (b.onclick = () => {
    if (locked) return;
    const id = b.dataset.pick;
    if (picks.has(id)) picks.delete(id);
    else picks.add(id);
    b.classList.toggle('is-selected', picks.has(id));
    b.setAttribute('aria-pressed', picks.has(id));
    set(picks.size ? { choices: [...picks] } : null);
  }));
  $$('.q-options [data-zone]', host).forEach((b) => (b.onclick = () => {
    if (locked) return;
    chart.select({ zone: b.dataset.zone });
  }));
  $$('[data-n]', host).forEach((b) => (b.onclick = () => {
    if (locked || !chart) return;
    const [dx, dy] = b.dataset.n.split(',').map(Number);
    if (!chart.selection) {
      const n = q.candles.length - 1;
      chart.select(q.kind === 'point' ? { i: n, p: (chart.range.lo + chart.range.hi) / 2 } : { i: n });
    } else chart.nudge(dx, dy);
  }));
  const num = $('#q-num', host);
  if (num) num.oninput = () => {
    const v = parseFloat(num.value.replace(/[,\s$₹]/g, ''));
    set(Number.isFinite(v) ? { value: v } : null);
  };
  const drawOrder = () => {
    const ol = $('.q-order', host);
    const lab = Object.fromEntries(q.items.map((x) => [x.id, x.label]));
    ol.innerHTML = order.map((id, k) => `<li data-id="${esc(id)}"><span class="ord-n">${k + 1}</span><span class="opt-t">${lab[id]}</span>
      <span class="ord-btns"><button type="button" data-mv="-1" aria-label="Move up" ${k === 0 ? 'disabled' : ''}>${icon('arrow', 'up')}</button><button type="button" data-mv="1" aria-label="Move down" ${k === order.length - 1 ? 'disabled' : ''}>${icon('arrow', 'dn')}</button></span></li>`).join('');
    $$('[data-mv]', ol).forEach((b) => (b.onclick = () => {
      if (locked) return;
      const id = b.closest('li').dataset.id;
      const i = order.indexOf(id);
      const j = i + Number(b.dataset.mv);
      [order[i], order[j]] = [order[j], order[i]];
      drawOrder();
      set({ order: order.slice() });
    }));
  };
  if (order) {
    drawOrder();
    set({ order: order.slice() }); // any arrangement can be checked
  }
  return {
    chart,
    get sel() {
      return sel;
    },
    select(s) {
      if (s && (s.i != null || s.zone) && chart) chart.select(s, false);
      if (s && s.choice) $$('[data-choice]', host).forEach((x) => x.classList.toggle('is-selected', x.dataset.choice === s.choice));
      if (s && s.choices) {
        picks.clear();
        s.choices.forEach((c) => picks.add(c));
        $$('[data-pick]', host).forEach((b) => b.classList.toggle('is-selected', picks.has(b.dataset.pick)));
      }
      if (s && s.order && order) {
        order = s.order.slice();
        drawOrder();
      }
      if (s && s.value != null && num) num.value = s.value;
      sel = s;
      syncZones();
      onSelect(s);
    },
    /** Lock inputs and paint right / wrong. */
    reveal() {
      locked = true;
      if (num) num.disabled = true;
      $$('.q-order button', host).forEach((b) => (b.disabled = true));
      if (chart) {
        chart.lock();
        chart.addAnn(q.reveal || []);
      }
      const good = q.solve();
      $$('[data-choice]', host).forEach((b) => {
        if (b.dataset.choice === good.choice) b.classList.add('is-right');
        else if (sel && sel.choice === b.dataset.choice) b.classList.add('is-wrong');
      });
      $$('[data-pick]', host).forEach((b) => {
        const want = good.choices.includes(b.dataset.pick);
        const got = picks.has(b.dataset.pick);
        if (want) b.classList.add(got ? 'is-right' : 'is-missed');
        else if (got) b.classList.add('is-wrong');
      });
      $$('.q-options [data-zone]', host).forEach((b) => {
        if (b.dataset.zone === good.zone) b.classList.add('is-right');
        else if (sel && sel.zone === b.dataset.zone) b.classList.add('is-wrong');
      });
      if (order) {
        $$('.q-order li', host).forEach((li, k) => li.classList.add(li.dataset.id === good.order[k] ? 'is-right' : 'is-wrong'));
      }
    },
  };
}

/** The answer line shown after a miss. */
export function answerLine(q) {
  if (q.answerLabel) return `<div class="ans">Answer: <b>${q.answerLabel}</b></div>`;
  return '';
}

export function runQuiz(opts) {
  setChrome('focus');
  const host = view();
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
  let mq = null;
  let checked = false;

  const total = () => (opts.queue ? queue.length : 0);
  function hud() {
    if (mode === 'speed') return `<span class="${timeLeft <= 10 ? 't-bear' : ''}">${timeLeft}s</span> · ${correct}`;
    if (mode === 'survival') return `${'<i class="life on"></i>'.repeat(lives)}${'<i class="life"></i>'.repeat(Math.max(0, (opts.lives || 0) - lives))} <span>${correct}</span>`;
    return `${Math.min(idx + 1, total())} / ${total()}`;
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
      q = opts.makeQ(spec);
    } catch (err) {
      console.error(err);
      q = opts.makeQ(spec, (Math.random() * 2 ** 31) >>> 0);
    }
    q._spec = spec;
    checked = false;
    draw();
  }

  function draw() {
    const spec = q._spec;
    const tag = spec.quiz ? 'Quiz' : 'Drill';
    host.innerHTML = `
      <div class="focus quiz" data-kind="${q.kind}">
        <header class="f-top">
          <button class="f-close" type="button" aria-label="Quit">${icon('x')}</button>
          <div class="f-title"><span>${esc(opts.title || '')}</span></div>
          <div class="f-bar"><i style="width:${barPct()}%"></i></div>
          <span class="f-hud" aria-live="polite">${hud()}</span>
        </header>
        <div class="f-body">
          <div class="q-tag"><span class="pill-s">${tag}</span>${spec.lesson && opts.showLesson !== false ? `<span class="muted small">${esc(spec.lesson.title)}</span>` : ''}${spec._retry ? '<span class="muted small">· second try</span>' : ''}</div>
          <div class="q-host"></div>
        </div>
        <footer class="f-foot">
          <div class="q-feedback" aria-live="assertive"></div>
          <div class="f-actions"><button class="btn primary q-check" type="button" disabled data-testid="check">Check</button></div>
        </footer>
      </div>`;
    mq = mountQuestion($('.q-host', host), q, { onSelect: (s) => { $(".q-check").disabled = !s; } });
    $('.f-close').onclick = () => {
      if (timed || answered === 0 || confirm('Quit this session? XP you earned stays.')) {
        ended = true;
        clearInterval(timer);
        go(opts.exit || '#/');
      }
    };
    $('.q-check').onclick = () => (checked ? next() : check());
  }

  function check() {
    if (!mq.sel || checked) return;
    checked = true;
    answered++;
    const res = q.check(mq.sel) || { ok: false };
    if (opts.onAnswer) opts.onAnswer(q, res.ok, timed);
    mq.reveal();
    const foot = $('.f-foot');
    const fb = $('.q-feedback');
    const src = q.src || (q._spec.quiz && q._spec.quiz.src);
    const why = `${q.why ? `<div class="why">${q.why}</div>` : ''}${src ? `<div class="why-src">${srcChip(src)}</div>` : ''}`;
    if (res.ok) {
      correct++;
      combo++;
      bestCombo = Math.max(bestCombo, combo);
      const gain = opts.xpEach ?? 10;
      xpEarned += gain;
      opts.gainXp?.(gain);
      sound('good');
      buzz(12);
      foot.classList.add('good');
      fb.innerHTML = `<div class="fb-head">${icon('check')}<b>Correct</b><span class="xp">+${gain} XP</span></div>${res.msg ? `<div>${res.msg}</div>` : ''}${why}`;
    } else {
      mistakes++;
      combo = 0;
      sound('bad');
      buzz([25, 30, 25]);
      foot.classList.add('bad');
      fb.innerHTML = `<div class="fb-head">${icon('x')}<b>Not quite</b></div>${res.msg ? `<div>${res.msg}</div>` : ''}${answerLine(q)}${why}`;
      if (mode === 'survival') lives--;
      if (mode === 'speed') timeLeft = Math.max(0, timeLeft - 5);
      if (opts.retryWrong && !retried.has(q._spec)) {
        retried.add(q._spec);
        queue.push({ ...q._spec, _retry: true });
      }
    }
    idx++;
    $('.f-hud').innerHTML = hud();
    $('.f-bar i').style.width = `${barPct()}%`;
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
    sound('win');
    const acc = answered ? Math.round((correct / answered) * 100) : 0;
    host.innerHTML = `
      <div class="focus result">
        <div class="result-card">
          <div class="result-mark ${out.fail ? 'fail' : ''}">${icon(out.fail ? 'review' : out.icon || 'check')}</div>
          ${out.stars ? `<div class="big-stars" aria-label="${out.stars} of 3 stars">${[1, 2, 3].map((n) => `<i class="${n <= out.stars ? 'on' : ''}">${icon('star')}</i>`).join('')}</div>` : ''}
          <h1>${esc(out.headline || 'Done')}</h1>
          ${out.extra || ''}
          <div class="result-stats">
            <div><b>+${xpEarned + (out.bonus || 0)}</b><span>XP</span></div>
            <div><b>${acc}%</b><span>accuracy</span></div>
            <div><b>${correct}/${answered}</b><span>correct</span></div>
          </div>
          <div class="result-actions">
            <a class="btn primary big" href="${out.nextHref || opts.exit || '#/'}" data-testid="result-continue">${esc(out.nextLabel || 'Continue')} ${icon('arrow')}</a>
            ${out.retry !== false ? '<button class="btn ghost big" type="button" data-act="retry">Go again</button>' : ''}
          </div>
        </div>
      </div>`;
    const rb = $('[data-act=retry]');
    if (rb) rb.onclick = () => window.dispatchEvent(new HashChangeEvent('hashchange'));
  }

  if (mode === 'speed') {
    timer = setInterval(() => {
      if (ended) return;
      timeLeft--;
      const h = $('.f-hud');
      if (h) h.innerHTML = hud();
      const b = $('.f-bar i');
      if (b) b.style.width = `${barPct()}%`;
      if (timeLeft <= 5 && timeLeft > 0) sound('tick');
      if (timeLeft <= 0) finish();
    }, 1000);
  }
  onLeave(() => {
    ended = true;
    clearInterval(timer);
  });
  window.dojo._quiz = {
    get q() {
      return q;
    },
    select: (s) => mq.select(s),
    check,
    next: () => $('.q-check').click(),
  };
  next();
}
