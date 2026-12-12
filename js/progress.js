// Chart Dojo Pro — progress, XP, levels, streaks, badges, spaced repetition. Saved in this browser (localStorage).
//
// Counters are kept per device (xp[device][day], mastery[device][concept]) so combining two devices is exact:
// union the devices, take the max of each counter. Lesson stars merge by max, badges by union, review-queue
// cards by most recent answer. Moving devices: exportCode() gives a text code; importCode() merges it in.
//
// v1 (the original Chart Dojo) is migrated on first load: XP, streak, badges, mastery, arcade records and
// settings carry over; lesson stars and unit tests start fresh because the course itself is new. The v1 key
// is left untouched in storage.

import { LESSONS, UNITS } from './content.js';

const KEY = 'chartdojo.v2';
const V1_KEY = 'chartdojo.v1';
const DEV_KEY = 'chartdojo.device';

const pad = (n) => String(n).padStart(2, '0');
export const today = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(day, n) {
  const [y, m, d] = day.split('-').map(Number);
  return today(new Date(y, m - 1, d + n));
}

function deviceId() {
  let id = localStorage.getItem(DEV_KEY);
  if (!id) {
    id = Math.random().toString(36).slice(2, 10);
    localStorage.setItem(DEV_KEY, id);
  }
  return id;
}
export const DEVICE = deviceId();

function blank() {
  return {
    v: 2,
    lessons: {}, // id → {stars, at}
    tests: {}, // unit id → {score, at}
    xp: {}, // device → {day: xp}
    mastery: {}, // device → {concept: {r, w}}
    arcade: {}, // device → {speed, survival, simGain, simLoss, simN, simWaits}
    badges: {}, // id → first earned at
    daily: {}, // day → true when the daily challenge is done
    reviews: {}, // day → true when the daily review was finished
    srs: {}, // card key → {box 1–5, due 'YYYY-MM-DD', at ms, n answers}
    days: {}, // Trade the Day results: id → {at, template, setup, dir, decision, r, score, …}
    replays: {}, // market replays on real data: id → {symbol, origin, end, mission, trades, r, n, bias, verdict, at}
    journal: {}, // id → entry {…, updatedAt}; deleted entries stay as {deleted: true, updatedAt}
    tools: {}, // remembered tool inputs: {size, stop, drawdown, updatedAt}
    settings: { sound: false, haptics: true, goal: 50, unlockAll: false, theme: 'dark', look: 2, zone: '', updatedAt: 0 },
    updatedAt: 0,
  };
}

// old concept buckets → new ones (CHoCH and BOS fold into MSS; CE and Silver Bullet aren't in the playlist)
const CONCEPT_V1 = { choch: 'mss', bos: 'mss', structure: 'swings', killzones: 'session', ce: 'fvg', silverbullet: null };

function migrateV1(s) {
  const out = blank();
  out.xp = s.xp || {};
  out.arcade = s.arcade || {};
  out.badges = s.badges || {};
  out.daily = s.daily || {};
  out.settings = { ...out.settings, ...(s.settings || {}) };
  if (s.resetAt) out.resetAt = s.resetAt;
  for (const [dev, cs] of Object.entries(s.mastery || {})) {
    const o = (out.mastery[dev] = {});
    for (const [c, m] of Object.entries(cs)) {
      const to = c in CONCEPT_V1 ? CONCEPT_V1[c] : c;
      if (!to) continue;
      const t = (o[to] ||= { r: 0, w: 0 });
      t.r += m.r || 0;
      t.w += m.w || 0;
    }
  }
  out.migratedFrom = 1;
  return out;
}

function normalize(s) {
  const out = { ...blank(), ...s, settings: { ...blank().settings, ...(s.settings || {}) } };
  // the glass look made dark the default: an untouched 'match device' from before moves to dark once
  if (!s.settings?.look) {
    if (out.settings.theme === 'system') out.settings.theme = 'dark';
    out.settings.look = 2;
  }
  return out;
}

let state = load();
const listeners = new Set();
export const onChange = (fn) => listeners.add(fn);
const emit = () => listeners.forEach((fn) => fn(state));

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 2) return normalize(s);
  } catch {
    /* corrupt → try v1 / fresh */
  }
  try {
    const old = JSON.parse(localStorage.getItem(V1_KEY));
    if (old && old.v === 1) {
      const m = migrateV1(old);
      localStorage.setItem(KEY, JSON.stringify(m));
      return m;
    }
  } catch {
    /* fresh */
  }
  return blank();
}
function save() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full / blocked */
  }
  emit();
}
export const get = () => state;

// --------------------------------------------------------------------------------------------- derived

export function totalXp(s = state) {
  let t = 0;
  for (const dev of Object.values(s.xp)) for (const v of Object.values(dev)) t += v;
  return t;
}
export function xpOn(day, s = state) {
  let t = 0;
  for (const dev of Object.values(s.xp)) t += dev[day] || 0;
  return t;
}
export function streak(s = state) {
  const d = new Date();
  if (!xpOn(today(d), s)) d.setDate(d.getDate() - 1); // today not started yet: streak still counts until midnight
  let n = 0;
  while (xpOn(today(d), s) > 0) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
export function mastery(concept, s = state) {
  let r = 0;
  let w = 0;
  for (const dev of Object.values(s.mastery)) {
    r += dev[concept]?.r || 0;
    w += dev[concept]?.w || 0;
  }
  return { r, w, pct: r + w ? r / (r + w) : null };
}
export function arcadeSum(key, s = state) {
  return Object.values(s.arcade).reduce((t, a) => t + (a[key] || 0), 0);
}
/** Simulator P&L in R. Gains and losses are stored separately so every counter only grows (exact merges). */
export const simR = (s = state) => Math.round((arcadeSum('simGain', s) - arcadeSum('simLoss', s)) * 10) / 10;
export function arcadeMax(key, s = state) {
  return Object.values(s.arcade).reduce((t, a) => Math.max(t, a[key] || 0), 0);
}

const TITLES = ['Student', 'Chart Reader', 'Structure Mapper', 'Liquidity Reader', 'Gap Analyst', 'Range Planner', 'Session Timer', 'Narrative Builder', 'Model Trader', 'Disciplined Trader', 'Mentorship Graduate'];
export const levelStart = (L) => 50 * L * (L - 1);
export function level(xp = totalXp()) {
  let L = 1;
  while (xp >= levelStart(L + 1)) L++;
  const from = levelStart(L);
  const to = levelStart(L + 1);
  const title = L <= TITLES.length ? TITLES[L - 1] : `${TITLES[TITLES.length - 1]} ${L - TITLES.length + 1}`;
  return { L, title, from, to, pct: (xp - from) / (to - from) };
}

// ----------------------------------------------------------------------------------------- unlocking
// A unit opens when the previous unit's test is passed (≥ 80%). Inside a unit, lessons open in order.
// The unit test opens when every lesson in the unit is finished.

export const PASS = 0.8;
export const testPassed = (unitId, s = state) => (s.tests[unitId]?.score || 0) >= PASS;
export function unitUnlocked(unitId) {
  if (state.settings.unlockAll) return true;
  const k = UNITS.findIndex((u) => u.id === unitId);
  return k <= 0 || testPassed(UNITS[k - 1].id);
}
export function lessonUnlocked(id) {
  if (state.settings.unlockAll) return true;
  const l = LESSONS.find((x) => x.id === id);
  if (!l || !unitUnlocked(l.unit)) return false;
  const u = UNITS.find((x) => x.id === l.unit);
  const k = u.lessons.findIndex((x) => x.id === id);
  return k <= 0 || !!state.lessons[u.lessons[k - 1].id];
}
export function testUnlocked(unitId) {
  if (state.settings.unlockAll) return true;
  return unitUnlocked(unitId) && UNITS.find((u) => u.id === unitId).lessons.every((l) => state.lessons[l.id]);
}
/** What to do next: the first unfinished open lesson, else an open unit test that isn't passed yet. */
export function nextStep() {
  for (const u of UNITS) {
    if (!unitUnlocked(u.id)) break;
    const l = u.lessons.find((x) => !state.lessons[x.id]);
    if (l) return { type: 'lesson', lesson: l, unit: u };
    if (!testPassed(u.id)) return { type: 'test', unit: u };
  }
  return null;
}
export const nextLesson = () => {
  const n = nextStep();
  return n && n.type === 'lesson' ? n.lesson : null;
};

// ------------------------------------------------------------------------------------ spaced repetition
// Leitner boxes 1–5 with intervals of 1, 2, 4, 8 and 16 days. A right answer moves a card up a box, a wrong
// one sends it back to box 1 (due tomorrow). Card keys: 'q:<lesson>:<n>' (quiz item), 'd:<lesson>:<drill>'.

export const BOX_DAYS = [1, 2, 4, 8, 16];
export function srsRecord(key, ok) {
  if (!key) return;
  const c = state.srs[key] || { box: 1, n: 0 }; // a new card starts in box 1, so a right first answer moves it to box 2
  const box = ok ? Math.min(5, c.box + 1) : 1;
  state.srs[key] = { box, due: addDays(today(), BOX_DAYS[box - 1]), at: Date.now(), n: (c.n || 0) + 1 };
  save();
}
export function srsDue(day = today(), s = state) {
  return Object.entries(s.srs)
    .filter(([, c]) => c.due <= day)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : a[1].box - b[1].box))
    .map(([k]) => k);
}
export function srsStats(s = state) {
  const boxes = [0, 0, 0, 0, 0];
  for (const c of Object.values(s.srs)) boxes[c.box - 1]++;
  return { total: Object.keys(s.srs).length, boxes, due: srsDue(today(), s).length };
}

// --------------------------------------------------------------------------------------------- writes

export function addXp(n) {
  const day = today();
  const mine = (state.xp[DEVICE] ||= {});
  const before = level();
  mine[day] = (mine[day] || 0) + n;
  save();
  const after = level();
  return after.L > before.L ? after : null;
}
export function record(concept, ok) {
  if (!concept) return;
  const mine = (state.mastery[DEVICE] ||= {});
  const m = (mine[concept] ||= { r: 0, w: 0 });
  if (ok) m.r++;
  else m.w++;
  save();
}
export function finishLesson(id, stars) {
  const prev = state.lessons[id];
  state.lessons[id] = { stars: Math.max(stars, prev?.stars || 0), at: prev?.at || Date.now() };
  save();
}
export function finishTest(unitId, score) {
  const prev = state.tests[unitId];
  if (!prev || score > prev.score) state.tests[unitId] = { score, at: Date.now() };
  save();
}
export function arcadeRecord(patch) {
  const mine = (state.arcade[DEVICE] ||= {});
  for (const [k, v] of Object.entries(patch)) {
    if (k === 'speed' || k === 'survival') mine[k] = Math.max(mine[k] || 0, v);
    else mine[k] = Math.round(((mine[k] || 0) + v) * 100) / 100;
  }
  save();
}
export function markDaily() {
  state.daily[today()] = true;
  save();
}
export function setTool(k, v) {
  state.tools = { ...(state.tools || {}), [k]: v, updatedAt: Date.now() };
  save();
}
export function recordDay(id, result) {
  state.days[id] = { ...result, at: result.at || Date.now() };
  save();
}
export function recordReplay(id, result) {
  state.replays[id] = { ...result, at: result.at || Date.now() };
  save();
}
/** Totals across every recorded market replay. */
export function replayStats(s = state) {
  const all = Object.values(s.replays || {});
  const trades = all.flatMap((r) => r.trades || []);
  const wins = trades.filter((t) => t.r > 0).length;
  return { sessions: all.length, trades: trades.length, wins, winRate: trades.length ? wins / trades.length : null, totalR: Math.round(trades.reduce((a, t) => a + t.r, 0) * 10) / 10 };
}
export const replayList = (s = state) => Object.entries(s.replays || {}).map(([id, r]) => ({ id, ...r })).sort((a, b) => b.at - a.at);
export const daySum = (key, s = state) => Object.values(s.days || {}).reduce((t, d) => t + (d[key] || 0), 0);
export function saveJournal(entry) {
  const id = entry.id || `j${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  state.journal[id] = { ...entry, id, updatedAt: Date.now(), createdAt: entry.createdAt || Date.now() };
  save();
  return id;
}
export function deleteJournal(id) {
  state.journal[id] = { id, deleted: true, updatedAt: Date.now() };
  save();
}
export const journalList = (s = state) => Object.values(s.journal || {}).filter((e) => !e.deleted).sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.createdAt - a.createdAt);
export function markReview() {
  state.reviews[today()] = true;
  save();
}
export function setSetting(k, v) {
  state.settings[k] = v;
  state.settings.updatedAt = Date.now();
  save();
}
export function resetAll() {
  const keepSettings = state.settings;
  state = blank();
  state.settings = keepSettings;
  // a reset must also win when an older export code is imported later
  state.resetAt = Date.now();
  save();
}

// ---------------------------------------------------------------------------------------------- badges

const passedTests = (s) => UNITS.filter((u) => testPassed(u.id, s)).length;
export const BADGES = [
  { id: 'first', icon: 'grad', name: 'First lesson', desc: 'Finish your first lesson', test: (s) => Object.keys(s.lessons).length >= 1 },
  { id: 'perfect', icon: 'star', name: 'Flawless', desc: 'Finish a lesson with no mistakes', test: (s) => Object.values(s.lessons).some((l) => l.stars >= 3) },
  { id: 'streak3', icon: 'flame', name: 'Three days', desc: '3-day streak', test: (s) => streak(s) >= 3 },
  { id: 'streak7', icon: 'flame', name: 'Weekly ritual', desc: '7-day streak', test: (s) => streak(s) >= 7 },
  { id: 'streak30', icon: 'trophy', name: 'Unbroken', desc: '30-day streak', test: (s) => streak(s) >= 30 },
  { id: 'review5', icon: 'review', name: 'Spaced out', desc: 'Finish 5 daily reviews', test: (s) => Object.keys(s.reviews || {}).length >= 5 },
  { id: 'box5', icon: 'memory', name: 'Long-term memory', desc: 'Move 25 review cards to the top box', test: (s) => Object.values(s.srs || {}).filter((c) => c.box >= 5).length >= 25 },
  { id: 'gaps', icon: 'gap', name: 'Gap reader', desc: 'Spot 25 fair value gaps', test: (s) => mastery('fvg', s).r >= 25 },
  { id: 'sweeps', icon: 'broom', name: 'Liquidity reader', desc: 'Read 20 liquidity runs', test: (s) => mastery('sweep', s).r >= 20 },
  { id: 'ote', icon: 'target', name: 'Sniper', desc: '15 correct OTE entries', test: (s) => mastery('ote', s).r >= 15 },
  { id: 'units', icon: 'map', name: 'Map maker', desc: 'Pass 3 unit tests', test: (s) => passedTests(s) >= 3 },
  { id: 'graduate', icon: 'grad', name: 'Graduate', desc: 'Pass every unit test', test: (s) => passedTests(s) === UNITS.length },
  { id: 'day1', icon: 'day', name: 'First session', desc: 'Finish a Trade the Day session', test: (s) => Object.keys(s.days || {}).length >= 1 },
  { id: 'day20', icon: 'day', name: 'Twenty sessions', desc: 'Finish 20 Trade the Day sessions', test: (s) => Object.keys(s.days || {}).length >= 20 },
  { id: 'replay1', icon: 'replay', name: 'Real tape', desc: 'Finish a market replay on real data', test: (s) => Object.keys(s.replays || {}).length >= 1 },
  { id: 'replay25', icon: 'replay', name: 'Screen time', desc: 'Take 25 trades in market replay', test: (s) => replayStats(s).trades >= 25 },
  { id: 'standaside', icon: 'pause', name: 'Patience pays', desc: 'Correctly stand aside on 5 no-setup days', test: (s) => Object.values(s.days || {}).filter((d) => !d.setup && d.decision === 'none').length + arcadeSum('simWaits', s) / 2 >= 5 },
  { id: 'journal5', icon: 'journal', name: 'Record keeper', desc: 'Write 5 journal entries', test: (s) => Object.values(s.journal || {}).filter((e) => !e.deleted && e.kind !== 'week').length >= 5 },
  { id: 'sim10', icon: 'trend', name: 'In the green', desc: 'Reach +10R total in the simulators', test: (s) => simR(s) + daySum('r', s) >= 10 },
  { id: 'speed15', icon: 'bolt', name: 'Quick eyes', desc: 'Score 15 in Speed spot', test: (s) => arcadeMax('speed', s) >= 15 },
  { id: 'survive20', icon: 'heart', name: 'Survivor', desc: 'Reach 20 in Survival', test: (s) => arcadeMax('survival', s) >= 20 },
  { id: 'xp5000', icon: 'medal', name: 'Committed', desc: 'Earn 5,000 XP', test: (s) => totalXp(s) >= 5000 },
];

/** Award any newly-earned badges; returns the new ones. */
export function checkBadges() {
  const fresh = [];
  for (const b of BADGES) {
    if (!state.badges[b.id] && b.test(state)) {
      state.badges[b.id] = Date.now();
      fresh.push(b);
    }
  }
  if (fresh.length) save();
  return fresh;
}

// --------------------------------------------------------------------------------------- export / import

function merge(a, b) {
  const out = blank();
  // a reset on one device wipes everything earned before it
  const resetAt = Math.max(a.resetAt || 0, b.resetAt || 0);
  const srcs = [a, b].filter((x) => (x.resetAt || 0) >= resetAt);
  if (resetAt) out.resetAt = resetAt;
  for (const s of srcs) {
    for (const [id, l] of Object.entries(s.lessons || {})) {
      const p = out.lessons[id];
      out.lessons[id] = { stars: Math.max(l.stars, p?.stars || 0), at: Math.min(l.at || Infinity, p?.at || Infinity) };
    }
    for (const [id, t] of Object.entries(s.tests || {})) if (!out.tests[id] || t.score > out.tests[id].score) out.tests[id] = t;
    for (const [dev, days] of Object.entries(s.xp || {})) {
      const o = (out.xp[dev] ||= {});
      for (const [d, v] of Object.entries(days)) o[d] = Math.max(o[d] || 0, v);
    }
    for (const [dev, cs] of Object.entries(s.mastery || {})) {
      const o = (out.mastery[dev] ||= {});
      for (const [c, m] of Object.entries(cs)) o[c] = { r: Math.max(o[c]?.r || 0, m.r), w: Math.max(o[c]?.w || 0, m.w) };
    }
    for (const [dev, ar] of Object.entries(s.arcade || {})) {
      const o = (out.arcade[dev] ||= {});
      for (const [k, v] of Object.entries(ar)) o[k] = Math.max(o[k] || 0, v);
    }
    for (const [id, at] of Object.entries(s.badges || {})) out.badges[id] = Math.min(out.badges[id] || Infinity, at);
    for (const [k, c] of Object.entries(s.srs || {})) if (!out.srs[k] || c.at > out.srs[k].at) out.srs[k] = c;
    Object.assign(out.days, s.days || {});
    for (const [k, r] of Object.entries(s.replays || {})) if (!out.replays[k] || (r.at || 0) > (out.replays[k].at || 0)) out.replays[k] = r;
    for (const [k, e] of Object.entries(s.journal || {})) if (!out.journal[k] || (e.updatedAt || 0) > (out.journal[k].updatedAt || 0)) out.journal[k] = e;
    if ((s.tools?.updatedAt || 0) > (out.tools?.updatedAt || 0)) out.tools = s.tools;
    Object.assign(out.daily, s.daily || {});
    Object.assign(out.reviews, s.reviews || {});
  }
  const newer = (a.settings?.updatedAt || 0) >= (b.settings?.updatedAt || 0) ? a : b;
  out.settings = { ...blank().settings, ...newer.settings };
  return out;
}

/** A copy-paste code holding all progress (base64 of the JSON, prefixed so we can recognise it). */
export function exportCode() {
  const bytes = new TextEncoder().encode(JSON.stringify(state));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return `DOJO2:${btoa(bin)}`;
}

/** Merge a code from another device into this one (DOJO2, or DOJO1 from the original app). True on success. */
export function importCode(code) {
  const m = String(code || '').trim().match(/^DOJO([12]):([A-Za-z0-9+/=\s]+)$/);
  if (!m) return false;
  try {
    const bin = atob(m[2].replace(/\s+/g, ''));
    let data = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    if (data && data.v === 1) data = migrateV1(data);
    if (!data || data.v !== 2) return false;
    state = merge(state, normalize(data));
    save();
    checkBadges();
    return true;
  } catch {
    return false;
  }
}

export const _test = { merge, blank, migrateV1 };
