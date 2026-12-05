// Chart Dojo — juice: tiny synthesized sounds, haptics and confetti. All optional (Profile → settings).

import { get } from './progress.js';

let ctx = null;
function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, at, dur, type = 'sine', vol = 0.12) {
  const a = audio();
  if (!a) return;
  const t0 = a.currentTime + at;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

const SOUNDS = {
  tap: () => tone(660, 0, 0.05, 'triangle', 0.05),
  good: () => {
    tone(784, 0, 0.12, 'triangle');
    tone(1175, 0.08, 0.18, 'triangle');
  },
  bad: () => {
    tone(196, 0, 0.18, 'sawtooth', 0.06);
    tone(147, 0.1, 0.22, 'sawtooth', 0.05);
  },
  win: () => [523, 659, 784, 1047].forEach((f, k) => tone(f, k * 0.09, 0.25, 'triangle', 0.1)),
  level: () => [392, 523, 659, 784, 1047, 1319].forEach((f, k) => tone(f, k * 0.07, 0.3, 'square', 0.05)),
  tick: () => tone(1200, 0, 0.03, 'square', 0.03),
};

export function sound(name) {
  if (!get().settings.sound) return;
  try {
    SOUNDS[name]?.();
  } catch {
    /* audio blocked */
  }
}

export function buzz(pattern) {
  if (!get().settings.haptics) return;
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* unsupported */
  }
}

export function confetti(n = 120) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas');
  c.className = 'confetti';
  document.body.appendChild(c);
  const dpr = devicePixelRatio || 1;
  c.width = innerWidth * dpr;
  c.height = innerHeight * dpr;
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  const colors = ['#22c55e', '#fbbf24', '#38bdf8', '#f472b6', '#a78bfa', '#f87171'];
  const parts = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 120,
    y: innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 12 - 4,
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    w: 6 + Math.random() * 6,
    h: 4 + Math.random() * 4,
    c: colors[Math.floor(Math.random() * colors.length)],
  }));
  const t0 = performance.now();
  (function frame(t) {
    const life = (t - t0) / 1800;
    g.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parts) {
      p.vy += 0.35;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      g.save();
      g.globalAlpha = Math.max(0, 1 - life);
      g.translate(p.x, p.y);
      g.rotate(p.r);
      g.fillStyle = p.c;
      g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      g.restore();
    }
    if (life < 1) requestAnimationFrame(frame);
    else c.remove();
  })(t0);
}
