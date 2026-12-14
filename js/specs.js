// Question specs shared by every screen. A spec is a quiz item {quiz, lesson, n, key} or a drill
// {d, args, lesson, key}. Keys feed the Leitner review queue: 'q:<lesson>:<n>' and 'd:<lesson>:<drill>'.

import { DRILLS, quizQ } from './drills.js';
import { LESSONS, ALL_LESSONS, lessonById } from './content.js';
import { makeRng } from './market.js';
import * as P from './progress.js';
import { toast, esc, icon } from './ui.js';
import { sound } from './fx.js';
import { deviceZone } from './time.js';

export const rnd = () => (Math.random() * 2 ** 31) >>> 0;
export const hasDrill = (d) => typeof DRILLS[d] === 'function';

export function makeQ(spec, seed = rnd()) {
  const q = spec.quiz ? quizQ(spec.quiz, seed, spec.lesson.concept) : DRILLS[spec.d](seed, spec.d === 'tzConvert' ? { zone: (P.get().settings || {}).zone || deviceZone(), ...(spec.args || {}) } : spec.args || {});
  if (spec.lesson && !q.concept) q.concept = spec.lesson.concept;
  if (spec._retry) q._retry = true; // second tries don't count twice in the review queue
  return q;
}
export const quizSpecs = (l) => l.quiz.map((quiz, n) => ({ quiz, lesson: l, n, key: `q:${l.id}:${n}` }));
export const drillSpecs = (l) => l.drills.filter((d) => hasDrill(d.d)).map((d) => ({ ...d, lesson: l, key: `d:${l.id}:${d.d}` }));

/** Review-queue key → spec (null if the item no longer exists or its drill isn't built). */
export function specFromKey(key) {
  const [t, id, x] = key.split(':');
  const l = lessonById(id);
  if (!l) return null;
  if (t === 'q') return l.quiz[+x] ? { quiz: l.quiz[+x], lesson: l, n: +x, key } : null;
  const d = l.drills.find((dd) => dd.d === x);
  return d && hasDrill(x) ? { ...d, lesson: l, key } : null;
}

export function weighted(r, list) {
  const tot = list.reduce((t, x) => t + (x.w || 1), 0);
  let k = r() * tot;
  for (const x of list) if ((k -= x.w || 1) < 0) return x;
  return list[list.length - 1];
}
export const shuffle = (a) => makeRng(rnd()).shuffle(a);
export const sample = (a, n) => shuffle(a).slice(0, n);

export function openLessons() {
  const s = P.get();
  const done = ALL_LESSONS.filter((l) => s.lessons[l.id]);
  const next = P.nextLesson();
  const list = next ? [...done, next] : done;
  return list.length ? list : [LESSONS[0]];
}
export function drillPool(lessons) {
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

export function gainXp(n) {
  const up = P.addXp(n);
  if (up) {
    sound('level');
    toast(`${icon('trophy')}<span>Level ${up.L} · <b>${esc(up.title)}</b></span>`, 'gold');
  }
}
export function badgeToasts() {
  for (const b of P.checkBadges()) toast(`${icon(b.icon)}<span>Badge earned · <b>${esc(b.name)}</b></span>`, 'violet');
}
/** Record an answer: mastery always; the review queue unless timed or a second try. */
export function recordAnswer(q, ok, timed) {
  P.record(q.concept, ok);
  if (q._spec && q._spec.key && !q._retry && !timed) P.srsRecord(q._spec.key, ok);
}
