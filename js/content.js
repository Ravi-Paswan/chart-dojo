// Chart Dojo Pro — the course, loaded from content/*.json. Two tracks: the main course, one lesson per
// episode (source content/course/*.json), and the Topics library (content/units/*.json). Both are built into
// content/curriculum.json by scripts/build.py. Uses top-level await, so every module that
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
const tag = (units, track) => units.flatMap((u) => (u.track = track, u.lessons.map((l) => Object.assign(l, { unit: u.id, track }))));
/** The main course: one unit per block of episodes, one lesson per episode. */
export const UNITS = cur.units;
export const LESSONS = tag(UNITS, 'course');
/** The Topics library: the same material organised by concept. */
export const TOPIC_UNITS = cur.topics || [];
export const TOPIC_LESSONS = tag(TOPIC_UNITS, 'topics');
export const ALL_UNITS = [...UNITS, ...TOPIC_UNITS];
export const ALL_LESSONS = [...LESSONS, ...TOPIC_LESSONS];
export const EPISODES = eps.episodes;
export const PLAYLIST = eps.playlist;
export const GLOSSARY = glossary;
export const TIME = time;
export const SCENARIOS = scenarios.templates;

export const lessonById = (id) => ALL_LESSONS.find((l) => l.id === id);
export const unitById = (id) => ALL_UNITS.find((u) => u.id === id);
/** The units in the same track as u (or as the unit of lesson l). */
export const trackUnits = (u) => (u.track === 'topics' ? TOPIC_UNITS : UNITS);
/** Where a track lives: #/course or #/topics. */
export const trackHref = (u) => (u.track === 'topics' ? '#/topics' : '#/course');
/** "01".."06" for course units; "00".."11" for topic units (as before). */
export const unitNo = (u) => String(trackUnits(u).indexOf(u) + (u.track === 'topics' ? 0 : 1)).padStart(2, '0');
/** "Unit 03" or "Topic 05". */
export const unitLabel = (u) => `${u.track === 'topics' ? 'Topic' : 'Unit'} ${unitNo(u)}`;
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
for (const l of ALL_LESSONS) CONCEPTS[l.concept] ||= { name: NAMES[l.concept] || l.concept, lessons: [] };
for (const l of ALL_LESSONS) CONCEPTS[l.concept].lessons.push(l.id);

/** "Ep 6 · 11:00" for a ref {ep, t, url}. */
export function refLabel(ref) {
  const m = Math.floor(ref.t / 60);
  const h = Math.floor(m / 60);
  const mm = h ? `${h}:${String(m % 60).padStart(2, '0')}` : String(m);
  return `Ep ${ref.ep} · ${mm}:00`;
}
