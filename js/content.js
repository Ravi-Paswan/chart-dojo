// Chart Dojo Pro — the course, loaded from content/*.json (the source of truth is content/units/*.json;
// content/curriculum.json is built from it by scripts/build.py). Uses top-level await, so every module that
// imports this one waits until the course is loaded.

const load = (p) => fetch(p).then((r) => {
  if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`);
  return r.json();
});

const [cur, eps, glossary, time, scenarios] = await Promise.all([
  load('content/curriculum.json'),
  load('content/episodes.json'),
  load('content/glossary.json'),
  load('content/time-windows.json'),
  load('content/scenarios.json'),
]);

export const COURSE_VERSION = cur.version;
export const UNITS = cur.units;
export const LESSONS = UNITS.flatMap((u) => u.lessons.map((l) => Object.assign(l, { unit: u.id })));
export const EPISODES = eps.episodes;
export const PLAYLIST = eps.playlist;
export const GLOSSARY = glossary;
export const TIME = time;
export const SCENARIOS = scenarios.templates;

export const lessonById = (id) => LESSONS.find((l) => l.id === id);
export const unitById = (id) => UNITS.find((u) => u.id === id);
export const episode = (n) => EPISODES.find((e) => e.ep === n);

/** Display names for the mastery buckets (`concept` on each lesson). */
const NAMES = {
  mindset: 'Mindset', time: 'Time & sessions basics', futures: 'Futures basics', candles: 'Candles', swings: 'Swing points',
  hierarchy: 'Swing hierarchy', mss: 'Market structure shift', displacement: 'Displacement', liquidity: 'Liquidity',
  sweep: 'Sweeps & runs', eq: 'Equal highs / lows', levels: 'Key levels', irl: 'Internal / external range liquidity',
  fvg: 'Fair value gap', pd: 'Premium & discount', ote: 'Optimal trade entry', fib: 'Fib anchoring', ob: 'Order blocks',
  orderflow: 'Order flow', breaker: 'Breakers', open: 'Opening prices', session: 'Sessions & killzones', news: 'News days',
  bias: 'Bias & narrative', po3: 'Power of 3', smt: 'SMT divergence', intermarket: 'Intermarket', model: 'The 2022 model',
  entry: 'Entries', risk: 'Risk', targets: 'Targets', management: 'Trade management', psych: 'Psychology', practice: 'Practice',
};
export const CONCEPTS = {};
for (const l of LESSONS) CONCEPTS[l.concept] ||= { name: NAMES[l.concept] || l.concept, lessons: [] };
for (const l of LESSONS) CONCEPTS[l.concept].lessons.push(l.id);

/** "Ep 6 · 11:00" for a ref {ep, t, url}. */
export function refLabel(ref) {
  const m = Math.floor(ref.t / 60);
  const h = Math.floor(m / 60);
  const mm = h ? `${h}:${String(m % 60).padStart(2, '0')}` : String(m);
  return `Ep ${ref.ep} · ${mm}:00`;
}
