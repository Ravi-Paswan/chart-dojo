// Chart Dojo — SVG candlestick chart with annotations and tap-to-select.
//
// const ch = drawChart(host, { candles, ann, inst, tap: 'candle'|'point'|'zone'|null, onSelect, show })
//   ann: [{t:'hline', p, label, color, dash, from}, {t:'box', i1, i2, p1, p2, color, label},
//         {t:'zone', id, i1, i2, p1, p2}, {t:'region', i1, i2, color, label}, {t:'label', i, p, text, color, pos},
//         {t:'mark', i, color}, {t:'dot', i, p, color}, {t:'vline', i, label}, {t:'series', ps:[p per candle], label}]
//   ch.setAnn(list)  ch.addAnn(list)  ch.show(n) (reveal only the first n candles)  ch.nudge(dx, dy)  ch.selection

const NS = 'http://www.w3.org/2000/svg';
const W0 = 400; // viewBox width; opts.width widens it for big charts so labels keep their size
const AXIS = 50;
const COLORS = {
  bull: 'var(--bull)',
  bear: 'var(--bear)',
  gold: 'var(--gold)',
  blue: 'var(--blue)',
  violet: 'var(--violet)',
  muted: 'var(--muted)',
  text: 'var(--text)',
};
const col = (c) => COLORS[c] || c || COLORS.gold;

function el(name, attrs = {}, parent) {
  const e = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
}

export function drawChart(host, opts) {
  const { candles, inst, tap = null, onSelect = () => {}, height = 250 } = opts;
  let ann = opts.ann || [];
  let shown = opts.show ?? candles.length;
  const H = height;
  const W = opts.width || W0;
  const n = candles.length;
  const slots = Math.max(n, opts.xSlots || 0); // playback: keep spacing fixed while candles appear
  const plotW = W - AXIS;
  const step = plotW / (slots + 1);
  const cw = Math.max(2, Math.min(11, step * 0.66));
  const x = (i) => step * (i + 0.8);

  // price range: candles + annotation levels (+ any extra levels the caller wants visible)
  let lo = Infinity;
  let hi = -Infinity;
  for (const c of candles) {
    lo = Math.min(lo, c.l);
    hi = Math.max(hi, c.h);
  }
  for (const p of opts.levels || []) {
    lo = Math.min(lo, p);
    hi = Math.max(hi, p);
  }
  const padP = (hi - lo) * 0.1 || 1;
  lo -= padP;
  hi += padP;
  if (opts.range) ({ lo, hi } = opts.range); // fixed price range (playback)
  const times = opts.times || null; // NY 'HH:MM' per candle → x-axis labels
  const TOP = 22;
  const BOT = times ? 20 : 8;
  const y = (p) => TOP + ((hi - p) / (hi - lo)) * (H - TOP - BOT);
  const invY = (py) => hi - ((py - TOP) / (H - TOP - BOT)) * (hi - lo);

  host.innerHTML = '';
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img', 'aria-label': `${inst.name} price chart` }, host);
  if (tap) svg.classList.add('is-tappable');
  const gGrid = el('g', { class: 'ch-grid' }, svg);
  const gBack = el('g', { class: 'ch-back' }, svg);
  const gCandles = el('g', { class: 'ch-candles' }, svg);
  const gFront = el('g', { class: 'ch-front' }, svg);
  const gSel = el('g', { class: 'ch-sel' }, svg);

  // grid + price axis
  for (let k = 0; k <= 4; k++) {
    const p = lo + ((hi - lo) * (k + 0.5)) / 5;
    el('line', { x1: 0, x2: plotW, y1: y(p), y2: y(p) }, gGrid);
    const t = el('text', { x: W - 4, y: y(p) + 3, 'text-anchor': 'end', class: 'ch-axis' }, gGrid);
    t.textContent = inst.fmt(p);
  }
  const title = el('text', { x: 6, y: 14, class: 'ch-title' }, gGrid);
  title.textContent = `${inst.name} · ${inst.tf}${times ? ' · New York time' : ''}`;
  if (times) {
    const every = Math.max(1, Math.ceil(times.length / 7));
    const hourly = times.map((t, i) => (t.endsWith(':00') ? i : -1)).filter((i) => i >= 0);
    const ticks = hourly.length >= 3 ? hourly.filter((_, k) => k % Math.max(1, Math.ceil(hourly.length / 7)) === 0) : times.map((_, i) => i).filter((i) => i % every === 0);
    for (const i of ticks) {
      el('line', { x1: x(i), x2: x(i), y1: TOP, y2: H - BOT, class: 'ch-vgrid' }, gGrid);
      const t = el('text', { x: Math.max(x(i), 2), y: H - 6, 'text-anchor': x(i) < 14 ? 'start' : 'middle', class: 'ch-axis' }, gGrid);
      t.textContent = times[i];
    }
  }

  function drawCandles() {
    gCandles.innerHTML = '';
    for (let i = 0; i < Math.min(shown, n); i++) {
      const c = candles[i];
      const cls = c.c >= c.o ? 'up' : 'dn';
      el('line', { x1: x(i), x2: x(i), y1: y(c.h), y2: y(c.l), class: `wick ${cls}` }, gCandles);
      const top = y(Math.max(c.o, c.c));
      const bh = Math.max(1, y(Math.min(c.o, c.c)) - top);
      el('rect', { x: x(i) - cw / 2, y: top, width: cw, height: bh, class: `body ${cls}`, rx: 0.6 }, gCandles);
    }
  }

  function xr(i1, i2) {
    const a = i1 == null ? 0 : x(i1) - step / 2;
    const b = i2 == null || i2 === 'end' ? plotW : x(i2) + step / 2;
    return [a, Math.max(a + 2, b)];
  }

  function drawAnn() {
    gBack.innerHTML = '';
    gFront.innerHTML = '';
    // tappable zones: draw bigger ones first so a zone nested inside another stays on top and tappable
    const area = (a) => (a.t === 'zone' ? Math.abs(a.p1 - a.p2) * ((a.i2 === 'end' ? n : a.i2 ?? n) - (a.i1 ?? 0) + 1) : 0);
    const ordered = ann.filter((a) => a.t !== 'zone').concat(ann.filter((a) => a.t === 'zone').sort((p, q) => area(q) - area(p)));
    for (const a of ordered) {
      const c = col(a.color);
      if (a.t === 'box' || a.t === 'zone') {
        const [x1, x2] = xr(a.i1, a.i2);
        const y1 = y(Math.max(a.p1, a.p2));
        const y2 = y(Math.min(a.p1, a.p2));
        const g = el('g', a.t === 'zone' ? { class: 'ch-zone', 'data-zone': a.id, tabindex: 0, role: 'button', 'aria-label': `Zone ${a.id}` } : {}, a.t === 'zone' ? gFront : gBack);
        el('rect', { x: x1, y: y1, width: x2 - x1, height: Math.max(3, y2 - y1), fill: c, 'fill-opacity': a.op ?? (a.t === 'zone' ? 0.12 : 0.18), stroke: c, 'stroke-opacity': 0.7, 'stroke-width': a.t === 'zone' ? 1.2 : 0.6, 'stroke-dasharray': a.t === 'zone' ? '4 3' : null, rx: 2 }, g);
        const label = a.t === 'zone' ? a.id : a.label;
        if (label) {
          const t = el('text', { x: a.t === 'zone' ? (x1 + x2) / 2 : x1 + 3, y: a.t === 'zone' ? (y1 + y2) / 2 + 5 : y1 - 3, class: a.t === 'zone' ? 'ch-zone-id' : 'ch-label', 'text-anchor': a.t === 'zone' ? 'middle' : 'start', fill: c }, a.t === 'zone' ? g : gFront);
          t.textContent = label;
        }
      } else if (a.t === 'region') {
        const [x1, x2] = xr(a.i1, a.i2);
        el('rect', { x: x1, y: TOP - 4, width: x2 - x1, height: H - TOP - BOT + 4, fill: c, 'fill-opacity': a.op ?? 0.1, rx: 3 }, gBack);
        if (a.label) {
          const t = el('text', { x: (x1 + x2) / 2, y: H - BOT - 3, class: 'ch-label', 'text-anchor': 'middle', fill: c }, gFront);
          t.textContent = a.label;
        }
      } else if (a.t === 'hline') {
        if (a.p < lo || a.p > hi) continue;
        const x1 = a.from == null ? 0 : x(a.from);
        const x2 = a.to == null ? plotW : x(a.to);
        el('line', { x1, x2, y1: y(a.p), y2: y(a.p), stroke: c, 'stroke-width': a.w || 1, 'stroke-dasharray': a.dash === false ? null : '5 3' }, gFront);
        if (a.label) {
          const t = el('text', { x: x2 - 2, y: y(a.p) - 3, class: 'ch-label', 'text-anchor': 'end', fill: c }, gFront);
          t.textContent = a.label;
        }
      } else if (a.t === 'label') {
        const below = a.pos === 'below';
        const t = el('text', { x: x(a.i), y: below ? y(a.p) + 11 : y(a.p) - 4, class: 'ch-label ch-tag', 'text-anchor': 'middle', fill: c }, gFront);
        t.textContent = a.text;
      } else if (a.t === 'mark') {
        const cd = candles[a.i];
        if (!cd) continue;
        el('rect', { x: x(a.i) - cw / 2 - 2.5, y: y(cd.h) - 3, width: cw + 5, height: y(cd.l) - y(cd.h) + 6, fill: 'none', stroke: c, 'stroke-width': 1.6, rx: 3 }, gFront);
      } else if (a.t === 'dot') {
        el('circle', { cx: x(a.i), cy: y(a.p), r: 3.2, fill: c }, gFront);
      } else if (a.t === 'series') {
        // a second market drawn as a line on the same scale (TradingView's compare tool)
        const pts = a.ps.map((p, i) => (p == null || i >= shown ? null : `${x(i).toFixed(1)},${y(p).toFixed(1)}`)).filter(Boolean);
        el('polyline', { points: pts.join(' '), fill: 'none', stroke: c, 'stroke-width': 1.4, 'stroke-linejoin': 'round', opacity: 0.9 }, gFront);
        if (a.label && pts.length) {
          const last = a.ps.slice(0, shown).reduce((k, p, i) => (p == null ? k : i), 0);
          const t = el('text', { x: x(last) - 2, y: y(a.ps[last]) + (a.below ? 11 : -5), class: 'ch-label', 'text-anchor': 'end', fill: c }, gFront);
          t.textContent = a.label;
        }
      } else if (a.t === 'vline') {
        el('line', { x1: x(a.i), x2: x(a.i), y1: TOP - 4, y2: H - BOT, stroke: c, 'stroke-width': 0.8, 'stroke-dasharray': '2 2' }, gBack);
        if (a.label) {
          const t = el('text', { x: x(a.i) + 3, y: TOP + 4, class: 'ch-label', fill: c }, gFront);
          t.textContent = a.label;
        }
      } else if (a.t === 'arrow') {
        // small pointer at the right edge: "price is here"
        const yy = y(a.p);
        el('path', { d: `M${plotW + 1} ${yy} l6 -4 v8 z`, fill: c }, gFront);
        if (a.label) {
          const t = el('text', { x: plotW - 2, y: yy - 4, class: 'ch-label', 'text-anchor': 'end', fill: c }, gFront);
          t.textContent = a.label;
        }
      }
    }
  }

  // --- selection (tap, then nudge, then Check)
  let selection = null;
  function drawSel() {
    gSel.innerHTML = '';
    if (!selection) return;
    if (tap === 'candle') {
      const cd = candles[selection.i];
      el('rect', { x: x(selection.i) - step / 2, y: TOP - 4, width: step, height: H - TOP - BOT + 4, class: 'ch-sel-col' }, gSel);
      el('rect', { x: x(selection.i) - cw / 2 - 3, y: y(cd.h) - 4, width: cw + 6, height: y(cd.l) - y(cd.h) + 8, class: 'ch-sel-box', rx: 3 }, gSel);
    } else if (tap === 'point') {
      el('line', { x1: 0, x2: plotW, y1: y(selection.p), y2: y(selection.p), class: 'ch-sel-line' }, gSel);
      el('circle', { cx: x(selection.i), cy: y(selection.p), r: 5, class: 'ch-sel-dot' }, gSel);
      const t = el('text', { x: W - 4, y: y(selection.p) + 3, 'text-anchor': 'end', class: 'ch-sel-price' }, gSel);
      t.textContent = inst.fmt(selection.p);
    }
  }
  function setSelection(s, fire = true) {
    selection = s;
    drawSel();
    svg.querySelectorAll('.ch-zone').forEach((z) => z.classList.toggle('is-selected', !!s && s.zone === z.dataset.zone));
    if (fire) onSelect(s);
  }

  function toSvg(evt) {
    const pt = svg.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;
    const m = svg.getScreenCTM();
    return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
  }
  const clampI = (i) => Math.max(0, Math.min(Math.min(shown, n) - 1, i));

  if (tap) {
    svg.addEventListener('click', (evt) => {
      if (svg.classList.contains('is-locked')) return;
      const z = evt.target.closest && evt.target.closest('[data-zone]');
      if (tap === 'zone') {
        if (z) setSelection({ zone: z.dataset.zone });
        return;
      }
      const p = toSvg(evt);
      if (p.x > plotW + 4) return;
      const i = clampI(Math.round(p.x / step - 0.8));
      if (tap === 'candle') setSelection({ i });
      else setSelection({ i, p: Math.max(lo, Math.min(hi, invY(p.y))) });
    });
    svg.addEventListener('keydown', (evt) => {
      const z = evt.target.closest && evt.target.closest('[data-zone]');
      if (z && (evt.key === 'Enter' || evt.key === ' ')) {
        evt.preventDefault();
        setSelection({ zone: z.dataset.zone });
      }
    });
  }

  drawAnn();
  drawCandles();

  return {
    svg,
    get selection() {
      return selection;
    },
    select: setSelection,
    /** Move the selection by whole candles (dx) and by small price steps (dy, in tenths of the visible range / 20). */
    nudge(dx, dy) {
      if (!selection || selection.zone) return;
      const s = { ...selection, i: clampI(selection.i + dx) };
      if (tap === 'point') s.p = Math.max(lo, Math.min(hi, s.p + (dy * (hi - lo)) / 60));
      setSelection(s);
    },
    lock() {
      svg.classList.add('is-locked');
    },
    setAnn(list) {
      ann = list;
      drawAnn();
      setSelection(selection, false);
    },
    addAnn(list) {
      ann = ann.concat(list);
      drawAnn();
      setSelection(selection, false);
    },
    show(k) {
      shown = k;
      drawCandles();
    },
    get range() {
      return { lo, hi };
    },
  };
}
