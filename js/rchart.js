// The replay chart: a canvas candlestick chart with pan and zoom (mouse, wheel, touch, pinch), a crosshair, ICT
// session shading in New York time, key levels, draggable order lines and drawing tools (horizontal line, trend
// line, zone, OTE fib). Drawings are anchored to time and price, so they survive a timeframe change.

import { nyMinute, nyDay, nyHm, sessionAt } from './replay.js';

const AXIS = 66;
const TAXIS = 22;
const PAD_R = 8;
const MIN = 60000;
const FIB = [0, 0.5, 0.62, 0.705, 0.79, 1];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function createReplayChart(host, opts = {}) {
  const cv = document.createElement('canvas');
  cv.className = 'rp-canvas';
  cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', 'Replay chart');
  host.append(cv);
  const ctx = cv.getContext('2d');
  const S = {
    bars: [],
    tf: 5,
    dp: 2,
    barW: 9,
    offset: 0,
    tool: 'cursor',
    drawings: opts.drawings || [],
    sel: null,
    lines: [],
    marks: [], // scheduled news releases: { t, label, color }, drawn as vertical lines, also ahead of the clock
    sessions: true,
    hover: null,
    draft: null,
    drag: null,
    title: '',
    W: 0,
    H: 0,
  };
  let raf = 0;
  let col = {};
  const ptrs = new Map();
  let pinch = null;

  // ------------------------------------------------------------------------------------------ geometry
  const plotW = () => S.W - AXIS;
  const plotH = () => S.H - TAXIS;
  const last = () => S.bars.length - 1;
  const rightSlot = () => last() + PAD_R - S.offset;
  const xOf = (i) => plotW() - (rightSlot() - i + 0.5) * S.barW;
  const iAt = (x) => rightSlot() + 0.5 - (plotW() - x) / S.barW;
  const tfMs = () => S.tf * MIN;
  function idxOfT(t) {
    const b = S.bars;
    if (!b.length) return 0;
    if (t >= b[b.length - 1].t) return b.length - 1 + (t - b[b.length - 1].t) / tfMs();
    if (t <= b[0].t) return (t - b[0].t) / tfMs();
    let lo = 0;
    let hi = b.length - 1;
    while (lo < hi) {
      const m = (lo + hi + 1) >> 1;
      if (b[m].t <= t) lo = m;
      else hi = m - 1;
    }
    return lo + Math.min(0.999, (t - b[lo].t) / tfMs());
  }
  function tOfIdx(fi) {
    const b = S.bars;
    if (!b.length) return 0;
    const k = Math.round(fi);
    if (k >= 0 && k <= b.length - 1) return b[k].t;
    if (k > b.length - 1) return b[b.length - 1].t + (k - (b.length - 1)) * tfMs();
    return b[0].t + k * tfMs();
  }
  let lo = 0;
  let hi = 1;
  const yOf = (p) => 12 + ((hi - p) / (hi - lo)) * (plotH() - 24);
  const pAt = (y) => hi - ((y - 12) / (plotH() - 24)) * (hi - lo);
  const fmt = (p) => p.toFixed(S.dp);

  function scale() {
    const i0 = Math.max(0, Math.floor(iAt(0)));
    const i1 = Math.min(last(), Math.ceil(iAt(plotW())));
    let a = Infinity;
    let b = -Infinity;
    for (let i = i0; i <= i1; i++) {
      const c = S.bars[i];
      if (c.l < a) a = c.l;
      if (c.h > b) b = c.h;
    }
    // keep order lines (entry, stop, target) in view; key levels only when they are near
    for (const l of S.lines) {
      if (!Number.isFinite(l.p)) continue;
      if (l.kind !== 'level' || (l.p > a - (b - a) * 0.35 && l.p < b + (b - a) * 0.35)) {
        a = Math.min(a, l.p);
        b = Math.max(b, l.p);
      }
    }
    if (!Number.isFinite(a)) {
      const ps = S.lines.map((l) => l.p);
      a = Math.min(...ps, 0);
      b = Math.max(...ps, 1);
    }
    if (b - a < 1e-9) {
      a -= 1;
      b += 1;
    }
    const pad = (b - a) * 0.08;
    lo = a - pad;
    hi = b + pad;
    return [i0, i1];
  }

  // --------------------------------------------------------------------------------------------- paint
  function colors() {
    const cs = getComputedStyle(host);
    const v = (n) => cs.getPropertyValue(n).trim();
    col = {
      up: v('--c-up'), dn: v('--c-dn'), grid: v('--c-grid'), axis: v('--c-axis'), text: v('--c-text'), gold: v('--c-gold'), blue: v('--c-blue'),
      violet: v('--c-violet'), muted: v('--c-muted'), halo: v('--c-halo'), bg: v('--c-halo'), ink: v('--ink'), accent: v('--accent'),
    };
  }
  const C = (name) => col[name] || name;
  function alpha(c, a) {
    if (!c) return `rgba(128,128,128,${a})`;
    if (c.startsWith('#')) {
      const h = c.length === 4 ? c.slice(1).split('').map((x) => x + x).join('') : c.slice(1, 7);
      const n = parseInt(h, 16);
      return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
    }
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const [r, g, b] = m[1].split(',').map((x) => parseFloat(x));
      return `rgba(${r},${g},${b},${a})`;
    }
    return c;
  }

  function niceStep(range, target) {
    const raw = range / target;
    const mag = 10 ** Math.floor(Math.log10(raw));
    const n = raw / mag;
    return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag;
  }

  function tag(y, text, bg, fg = '#fff') {
    ctx.font = '600 11px Inter, system-ui, sans-serif';
    const w = AXIS - 4;
    ctx.fillStyle = bg;
    roundRect(plotW() + 2, y - 9, w, 18, 4);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, plotW() + 7, y + 0.5);
  }
  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function paint() {
    raf = 0;
    if (!S.W) return;
    colors();
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, S.W, S.H);
    if (!S.bars.length) return;
    const [i0, i1] = scale();
    const PW = plotW();
    const PH = plotH();

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, PW, PH);
    ctx.clip();

    // sessions
    if (S.sessions && S.tf <= 60) {
      let run = null;
      const flush = () => {
        if (!run) return;
        const x0 = xOf(run.i0) - S.barW / 2;
        const x1 = xOf(run.i1) + S.barW / 2;
        const c = { asia: C('blue'), london: C('violet'), nyam: C('gold'), nypm: C('up') }[run.s.id];
        ctx.fillStyle = alpha(c, 0.07);
        ctx.fillRect(x0, 0, x1 - x0, PH);
        if (x1 - x0 > 34) {
          ctx.fillStyle = alpha(c, 0.75);
          ctx.font = '600 10px Inter, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(run.s.name, Math.max(4, x0 + 4), 6);
        }
        run = null;
      };
      for (let i = i0; i <= i1; i++) {
        const s = sessionAt(S.bars[i].t);
        if (s && run && run.s.id === s.id && run.i1 === i - 1) run.i1 = i;
        else {
          flush();
          if (s) run = { s, i0: i, i1: i };
        }
      }
      flush();
      // New York midnight
      ctx.strokeStyle = alpha(C('muted'), 0.45);
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      for (let i = Math.max(1, i0); i <= i1; i++) {
        if (nyDay(S.bars[i].t) !== nyDay(S.bars[i - 1].t)) {
          const x = Math.round(xOf(i) - S.barW / 2) + 0.5;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, PH);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
    }

    // scheduled news releases: the calendar is known in advance, so the line shows before the bar prints
    if (S.tf < 1440) {
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      let row = 0;
      for (const m of S.marks) {
        const x = Math.round(xOf(idxOfT(m.t)) - S.barW / 2) + 0.5;
        if (x < 0 || x > PW) continue;
        const c = C(m.color);
        ctx.strokeStyle = alpha(c, 0.85);
        ctx.lineWidth = 1.25;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, PH);
        ctx.stroke();
        ctx.setLineDash([]);
        const w = ctx.measureText(m.label).width + 10;
        const lx = x + w + 4 > PW ? x - w - 3 : x + 3;
        const y = PH - 14 - 19 * (row++ % 2); // along the bottom, clear of the price readout
        ctx.fillStyle = alpha(c, 0.18);
        roundRect(lx, y - 8, w, 16, 8);
        ctx.fill();
        ctx.fillStyle = c;
        ctx.fillText(m.label, lx + 5, y + 0.5);
      }
    }

    // grid
    const step = niceStep(hi - lo, Math.max(3, Math.floor(PH / 70)));
    ctx.strokeStyle = C('grid');
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let p = Math.ceil(lo / step) * step; p <= hi; p += step) {
      const y = Math.round(yOf(p)) + 0.5;
      ctx.moveTo(0, y);
      ctx.lineTo(PW, y);
    }
    ctx.stroke();

    // volume
    let vmax = 0;
    for (let i = i0; i <= i1; i++) vmax = Math.max(vmax, S.bars[i].v);
    if (vmax > 0) {
      const vh = PH * 0.16;
      for (let i = i0; i <= i1; i++) {
        const b = S.bars[i];
        const h = (b.v / vmax) * vh;
        ctx.fillStyle = alpha(b.c >= b.o ? C('up') : C('dn'), 0.16);
        ctx.fillRect(xOf(i) - S.barW * 0.36, PH - h, S.barW * 0.72, h);
      }
    }

    // candles
    const bw = Math.max(1, Math.round(S.barW * 0.72));
    for (let i = i0; i <= i1; i++) {
      const b = S.bars[i];
      const x = Math.round(xOf(i));
      const up = b.c >= b.o;
      ctx.strokeStyle = ctx.fillStyle = up ? C('up') : C('dn');
      ctx.beginPath();
      ctx.moveTo(x + 0.5, Math.round(yOf(b.h)));
      ctx.lineTo(x + 0.5, Math.round(yOf(b.l)));
      ctx.stroke();
      const yt = Math.round(yOf(Math.max(b.o, b.c)));
      const yb = Math.round(yOf(Math.min(b.o, b.c)));
      ctx.fillRect(x - Math.floor(bw / 2) + 0.5 - 0.5, yt, bw, Math.max(1, yb - yt));
    }

    // drawings
    for (const d of S.drawings) drawShape(d, d.id === S.sel);
    if (S.draft) drawShape(S.draft, true);

    // levels and order lines
    for (const l of S.lines) {
      const y = Math.round(yOf(l.p)) + 0.5;
      const c = C(l.color);
      ctx.strokeStyle = c;
      ctx.lineWidth = l.kind === 'level' ? 1 : 1.5;
      ctx.setLineDash(l.kind === 'level' ? [2, 4] : l.dash ? [6, 4] : []);
      ctx.beginPath();
      ctx.moveTo(l.from != null ? Math.max(0, xOf(idxOfT(l.from))) : 0, y);
      ctx.lineTo(PW, y);
      ctx.stroke();
      ctx.setLineDash([]);
      if (l.label) {
        ctx.font = `${l.kind === 'level' ? 500 : 650} 10.5px Inter, system-ui, sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.lineWidth = 3;
        ctx.strokeStyle = C('halo');
        ctx.strokeText(l.label, PW - 6, y - 3);
        ctx.fillStyle = c;
        ctx.fillText(l.label, PW - 6, y - 3);
      }
    }

    // last price
    const lb = S.bars[last()];
    const ly = Math.round(yOf(lb.c)) + 0.5;
    const lc = lb.c >= lb.o ? C('up') : C('dn');
    ctx.strokeStyle = alpha(lc, 0.8);
    ctx.setLineDash([1, 3]);
    ctx.beginPath();
    ctx.moveTo(0, ly);
    ctx.lineTo(PW, ly);
    ctx.stroke();
    ctx.setLineDash([]);

    // crosshair
    const hv = S.hover;
    if (hv && hv.x < PW && hv.y < PH && !S.drag) {
      ctx.strokeStyle = alpha(C('axis'), 0.8);
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      const hx = Math.round(xOf(Math.round(iAt(hv.x)))) + 0.5;
      ctx.moveTo(hx, 0);
      ctx.lineTo(hx, PH);
      ctx.moveTo(0, Math.round(hv.y) + 0.5);
      ctx.lineTo(PW, Math.round(hv.y) + 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();

    // price axis
    ctx.fillStyle = C('axis');
    ctx.font = '500 11px Inter, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (let p = Math.ceil(lo / step) * step; p <= hi; p += step) {
      const y = yOf(p);
      if (y > 8 && y < PH - 6) ctx.fillText(fmt(p), PW + 7, y);
    }
    for (const l of S.lines) if (l.kind !== 'level') tag(yOf(l.p), fmt(l.p), C(l.color));
    for (const d of S.drawings) if (d.type === 'hline') tag(yOf(d.a.p), fmt(d.a.p), alpha(C(d.color || 'blue'), 0.85));
    tag(ly, fmt(lb.c), lc);
    if (hv && hv.x < PW && hv.y < PH) tag(hv.y, fmt(pAt(hv.y)), C('ink'), C('halo'));

    // time axis
    ctx.fillStyle = C('axis');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 10.5px Inter, system-ui, sans-serif';
    const every = Math.max(1, Math.ceil(84 / S.barW));
    const unit = niceMin(every * S.tf);
    const date = (t) => {
      const d = new Date(nyDay(t) * 86400000);
      return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
    };
    // a label wherever the bar crosses a round New York time (or every few bars on the daily)
    const slot = (t) => Math.floor((nyDay(t) * 1440 + nyMinute(t)) / unit);
    let lastX = -1e9;
    for (let i = Math.max(1, i0); i <= i1; i++) {
      const t = S.bars[i].t;
      let txt = null;
      if (S.tf >= 1440) {
        if (i % every === 0) txt = date(t);
      } else if (slot(t) !== slot(S.bars[i - 1].t)) txt = nyDay(t) !== nyDay(S.bars[i - 1].t) ? date(t) : nyHm(t);
      if (!txt) continue;
      const x = xOf(i);
      if (x - lastX < 56 || x < 26 || x > PW - 20) continue;
      lastX = x;
      ctx.fillText(txt, x, PH + TAXIS / 2);
    }
    if (hv && hv.x < PW) {
      const fi = Math.round(iAt(hv.x));
      const t = tOfIdx(fi);
      const d = new Date(nyDay(t) * 86400000);
      const txt = S.tf >= 1440 ? `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` : `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${nyHm(t)}`;
      ctx.font = '600 10.5px Inter, system-ui, sans-serif';
      const w = ctx.measureText(txt).width + 14;
      ctx.fillStyle = C('ink');
      roundRect(xOf(fi) - w / 2, PH + 2, w, TAXIS - 4, 4);
      ctx.fill();
      ctx.fillStyle = C('halo');
      ctx.fillText(txt, xOf(fi), PH + TAXIS / 2);
    }

    // legend
    const hb = hv && hv.x < PW ? S.bars[Math.max(0, Math.min(last(), Math.round(iAt(hv.x))))] : lb;
    if (hb) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      let x = 10;
      const y = 22;
      ctx.fillStyle = C('text');
      ctx.fillText(S.title, x, y);
      x += ctx.measureText(S.title).width + 12;
      ctx.font = '500 11px Inter, system-ui, sans-serif';
      const c = hb.c >= hb.o ? C('up') : C('dn');
      for (const [k, v] of [['O', hb.o], ['H', hb.h], ['L', hb.l], ['C', hb.c]]) {
        ctx.fillStyle = C('muted');
        ctx.fillText(k, x, y);
        x += 10;
        ctx.fillStyle = c;
        const s = fmt(v);
        ctx.fillText(s, x, y);
        x += ctx.measureText(s).width + 9;
      }
    }
  }

  function niceMin(m) {
    for (const u of [5, 15, 30, 60, 120, 180, 240, 360, 720, 1440]) if (u >= m) return u;
    return 1440;
  }

  function drawShape(d, selected) {
    const c = C(d.color || (d.type === 'rect' ? 'gold' : d.type === 'fib' ? 'violet' : 'blue'));
    const ax = xOf(idxOfT(d.a.t));
    const ay = yOf(d.a.p);
    const bx = d.b ? xOf(idxOfT(d.b.t)) : ax;
    const by = d.b ? yOf(d.b.p) : ay;
    ctx.lineWidth = selected ? 2 : 1.5;
    ctx.strokeStyle = c;
    ctx.fillStyle = c;
    if (d.type === 'hline') {
      ctx.beginPath();
      ctx.moveTo(0, Math.round(ay) + 0.5);
      ctx.lineTo(plotW(), Math.round(ay) + 0.5);
      ctx.stroke();
    } else if (d.type === 'trend') {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    } else if (d.type === 'rect') {
      ctx.fillStyle = alpha(c, 0.14);
      ctx.fillRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
      ctx.strokeRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
    } else if (d.type === 'fib') {
      const x0 = Math.min(ax, bx);
      const x1 = Math.max(ax, bx, x0 + 40);
      const pl = (lv) => d.b.p + (d.a.p - d.b.p) * lv;
      ctx.fillStyle = alpha(c, 0.1);
      ctx.fillRect(x0, Math.min(yOf(pl(0.62)), yOf(pl(0.79))), x1 - x0, Math.abs(yOf(pl(0.79)) - yOf(pl(0.62))));
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      for (const lv of FIB) {
        const y = Math.round(yOf(pl(lv))) + 0.5;
        ctx.strokeStyle = alpha(c, lv === 0.5 || lv === 0.705 ? 1 : 0.7);
        ctx.setLineDash(lv === 0.5 ? [4, 3] : []);
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = c;
        ctx.fillText(`${lv} · ${fmt(pl(lv))}`, x1 + 4, y);
      }
      ctx.strokeStyle = alpha(c, 0.5);
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (selected) {
      ctx.fillStyle = C('halo');
      ctx.strokeStyle = c;
      for (const [x, y] of d.b ? [[ax, ay], [bx, by]] : [[Math.min(plotW() - 12, Math.max(12, ax)), ay]]) {
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  // ------------------------------------------------------------------------------------------- hit test
  function hitShape(x, y) {
    for (let k = S.drawings.length - 1; k >= 0; k--) {
      const d = S.drawings[k];
      const ax = xOf(idxOfT(d.a.t));
      const ay = yOf(d.a.p);
      const bx = d.b ? xOf(idxOfT(d.b.t)) : ax;
      const by = d.b ? yOf(d.b.p) : ay;
      if (d.b) {
        if (Math.hypot(x - ax, y - ay) < 9) return { d, part: 'a' };
        if (Math.hypot(x - bx, y - by) < 9) return { d, part: 'b' };
      }
      if (d.type === 'hline' && Math.abs(y - ay) < 6) return { d, part: 'body' };
      if (d.type === 'trend') {
        const L = Math.hypot(bx - ax, by - ay) || 1;
        const tt = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (L * L)));
        if (Math.hypot(x - (ax + tt * (bx - ax)), y - (ay + tt * (by - ay))) < 6) return { d, part: 'body' };
      }
      if (d.type === 'rect' && x >= Math.min(ax, bx) - 4 && x <= Math.max(ax, bx) + 4 && y >= Math.min(ay, by) - 4 && y <= Math.max(ay, by) + 4) return { d, part: 'body' };
      if (d.type === 'fib' && x >= Math.min(ax, bx) - 4 && x <= Math.max(ax, bx, Math.min(ax, bx) + 40) + 4) {
        for (const lv of FIB) if (Math.abs(y - yOf(d.b.p + (d.a.p - d.b.p) * lv)) < 6) return { d, part: 'body' };
      }
    }
    return null;
  }
  const hitLine = (y) => S.lines.find((l) => l.drag && Math.abs(yOf(l.p) - y) < 8);

  /** Snap an anchor to the nearest OHLC of the bar under the pointer when close (a magnet). */
  function anchor(x, y) {
    const fi = Math.round(iAt(x));
    const t = tOfIdx(fi);
    let p = pAt(y);
    const b = S.bars[fi];
    if (b) {
      let best = null;
      for (const v of [b.h, b.l, b.o, b.c]) {
        const dy = Math.abs(yOf(v) - y);
        if (dy < 10 && (!best || dy < best.dy)) best = { v, dy };
      }
      if (best) p = best.v;
    }
    return { t, p };
  }

  // ----------------------------------------------------------------------------------------- pointers
  const pos = (e) => {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const changed = () => opts.onDrawings?.(S.drawings);

  cv.addEventListener('pointerdown', (e) => {
    cv.setPointerCapture(e.pointerId);
    const p = pos(e);
    ptrs.set(e.pointerId, p);
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), w: S.barW };
      S.drag = null;
      S.draft = null;
      return;
    }
    S.hover = e.pointerType === 'mouse' ? p : null;
    if (p.x > plotW()) {
      S.drag = { kind: 'yaxis' };
      return;
    }
    if (S.tool !== 'cursor') {
      const a = anchor(p.x, p.y);
      if (S.tool === 'hline') {
        const d = { id: `d${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, type: 'hline', a };
        S.drawings.push(d);
        S.sel = d.id;
        setTool('cursor');
        changed();
      } else if (!S.draft) {
        S.draft = { id: `d${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, type: S.tool, a, b: { ...a } };
        S.drag = { kind: 'draft', moved: false, x: p.x, y: p.y };
      } else finishDraft(p);
      draw();
      return;
    }
    const line = hitLine(p.y);
    if (line && p.x < plotW()) {
      S.drag = { kind: 'line', line };
      return;
    }
    const hit = hitShape(p.x, p.y);
    if (hit) {
      S.sel = hit.d.id;
      S.drag = { kind: 'shape', hit, start: anchor(p.x, p.y), a0: { ...hit.d.a }, b0: hit.d.b ? { ...hit.d.b } : null, i0: iAt(p.x), p0: pAt(p.y) };
      opts.onSelect?.(S.sel);
      draw();
      return;
    }
    if (S.sel) {
      S.sel = null;
      opts.onSelect?.(null);
    }
    S.drag = { kind: 'pan', x: p.x, off: S.offset };
    draw();
  });

  function finishDraft(p) {
    const d = S.draft;
    d.b = anchor(p.x, p.y);
    S.draft = null;
    S.drag = null;
    if (d.b.t === d.a.t && Math.abs(d.b.p - d.a.p) < 1e-12) return;
    S.drawings.push(d);
    S.sel = d.id;
    setTool('cursor');
    changed();
    opts.onSelect?.(S.sel);
  }

  cv.addEventListener('pointermove', (e) => {
    const p = pos(e);
    if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, p);
    if (pinch && ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt((a.x + b.x) / 2, (pinch.w * d) / pinch.d);
      return;
    }
    S.hover = e.pointerType === 'mouse' || S.drag?.kind === 'draft' ? p : null;
    const dg = S.drag;
    if (S.draft && (!dg || dg.kind === 'draft')) {
      S.draft.b = anchor(p.x, p.y);
      if (dg && Math.hypot(p.x - dg.x, p.y - dg.y) > 6) dg.moved = true;
    } else if (dg?.kind === 'pan') {
      S.offset = clampOff(dg.off + (p.x - dg.x) / S.barW);
    } else if (dg?.kind === 'line') {
      dg.line.p = pAt(p.y);
      opts.onLine?.(dg.line, false);
    } else if (dg?.kind === 'shape') {
      const d = dg.hit.d;
      if (dg.hit.part === 'a') d.a = anchor(p.x, p.y);
      else if (dg.hit.part === 'b') d.b = anchor(p.x, p.y);
      else {
        const di = Math.round(iAt(p.x) - dg.i0);
        const dp = pAt(p.y) - dg.p0;
        d.a = { t: tOfIdx(Math.round(idxOfT(dg.a0.t)) + di), p: dg.a0.p + dp };
        if (dg.b0) d.b = { t: tOfIdx(Math.round(idxOfT(dg.b0.t)) + di), p: dg.b0.p + dp };
      }
    } else if (!dg && e.pointerType === 'mouse') {
      cv.style.cursor = S.tool !== 'cursor' ? 'crosshair' : p.x > plotW() ? 'ns-resize' : hitLine(p.y) ? 'ns-resize' : hitShape(p.x, p.y) ? 'move' : 'crosshair';
    }
    draw();
  });

  const up = (e) => {
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch = null;
    const dg = S.drag;
    if (dg?.kind === 'draft') {
      // drag-to-draw finishes on release; a plain click waits for the second click
      if (dg.moved) finishDraft(pos(e));
      else S.drag = null;
    } else if (dg?.kind === 'line') {
      opts.onLine?.(dg.line, true);
      S.drag = null;
    } else if (dg?.kind === 'shape') {
      S.drag = null;
      changed();
    } else S.drag = null;
    draw();
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !S.drag) {
      S.hover = null;
      draw();
    }
  });
  cv.addEventListener('wheel', (e) => {
    e.preventDefault();
    const p = pos(e);
    if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      S.offset = clampOff(S.offset + (e.deltaX || e.deltaY) / S.barW / 2);
    } else zoomAt(p.x, S.barW * Math.exp(-e.deltaY * 0.0015));
    draw();
  }, { passive: false });
  cv.addEventListener('dblclick', () => {
    S.offset = 0;
    S.barW = 9;
    draw();
  });

  function zoomAt(x, w) {
    const fi = iAt(x);
    S.barW = Math.max(2, Math.min(42, w));
    const rs = fi - 0.5 + (plotW() - x) / S.barW;
    S.offset = clampOff(last() + PAD_R - rs);
    draw();
  }
  const clampOff = (o) => Math.max(-(plotW() / S.barW) * 0.5 + PAD_R, Math.min(Math.max(0, last() - 10), o));

  // ------------------------------------------------------------------------------------------- public
  function draw() {
    if (!raf) raf = requestAnimationFrame(paint);
  }
  function resize() {
    const r = host.getBoundingClientRect();
    S.W = Math.max(200, Math.floor(r.width));
    S.H = Math.max(180, Math.floor(r.height));
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.floor(S.W * dpr);
    cv.height = Math.floor(S.H * dpr);
    cv.style.width = `${S.W}px`;
    cv.style.height = `${S.H}px`;
    paint();
  }
  const onTheme = () => draw();
  window.addEventListener('themechange', onTheme);
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  function setTool(t) {
    S.tool = t;
    S.draft = null;
    opts.onTool?.(t);
    draw();
  }

  return {
    S,
    draw,
    setTool,
    /** New bars; keeps the view pinned to the right edge unless the user scrolled back. */
    setBars(bars, tf) {
      const tfChanged = tf !== S.tf;
      S.bars = bars;
      S.tf = tf;
      if (tfChanged) S.offset = 0;
      draw();
    },
    set(patch) {
      Object.assign(S, patch);
      draw();
    },
    deleteSelected() {
      if (!S.sel) return false;
      S.drawings = S.drawings.filter((d) => d.id !== S.sel);
      S.sel = null;
      changed();
      draw();
      return true;
    },
    clearDrawings() {
      S.drawings = [];
      S.sel = null;
      changed();
      draw();
    },
    cancel() {
      S.draft = null;
      S.sel = null;
      setTool('cursor');
    },
    /** Test hooks: screen position of a bar index / price, and the reverse. */
    geo: { xOf, yOf, iAt, pAt, idxOfT },
    destroy() {
      ro.disconnect();
      window.removeEventListener('themechange', onTheme);
      cancelAnimationFrame(raf);
      cv.remove();
    },
  };
}
