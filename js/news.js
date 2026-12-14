// Real US news days for News replay: CPI, PPI and non-farm payrolls at 08:30 New York, the FOMC statement at 14:00
// (press conference 14:30). The dates are in content/news.json, built from official sources by scripts/build_news.py.
// Each kind has a guided mission built from the course's news rules (Episodes 15, 23, 37 and 40).

const NEWS = await fetch('content/news.json').then((r) => {
  if (!r.ok) throw new Error(`content/news.json: HTTP ${r.status}`);
  return r.json();
});

export const KINDS = NEWS.kinds;
export const KIND_IDS = Object.keys(KINDS);
export const NEWS_BUILT = NEWS.built;
/** Every news day, oldest first: { d: 'YYYY-MM-DD', k: ['CPI', 'FOMC'] }. */
export const NEWS_DAYS = NEWS.days.map(([d, ...k]) => ({ d, k }));
const BY_DATE = new Map(NEWS_DAYS.map((x) => [x.d, x.k]));
export const kindsOn = (ymd) => BY_DATE.get(ymd) || [];
export const daysOf = (kind) => NEWS_DAYS.filter((x) => x.k.includes(kind));

/** The scheduled releases on a day, in time order: { hm, kind, label, impact }. */
export function releasesOn(ymd) {
  const out = [];
  for (const k of kindsOn(ymd)) {
    const K = KINDS[k];
    out.push({ hm: K.time, kind: k, label: K.name, impact: K.impact });
    if (K.also) out.push({ hm: K.also, kind: k, label: `${K.name} press conference`, impact: K.impact, follow: true });
  }
  return out.sort((a, b) => a.hm.localeCompare(b.hm));
}

/** A random day with this kind of release, on or after the symbol's first date. */
export function randomNewsDay(kind, sym, rnd = Math.random) {
  const pool = daysOf(kind).filter((x) => x.d >= sym.from);
  return pool.length ? pool[Math.floor(rnd() * pool.length)].d : null;
}

const AM_CHECKS = (name) => [
  'Before 08:30: mark the midnight open, the previous day\'s high and low, and the overnight range',
  'Decide the draw on liquidity: which side is the target?',
  `No entry before ${name} comes out`,
  'At 08:30: note which side gets run first',
  'Displacement through a short-term swing (a shift) that leaves a gap',
  'Enter on the retrace into the gap, stop beyond the swing, target the draw',
  'Most of it off by the London close (10:00–11:00)',
];

/** One guided mission per kind. Same shape as the replay MISSIONS, plus kind, study and rules. */
export const NEWS_MISSIONS = [
  {
    id: 'news-cpi', kind: 'CPI', title: 'CPI day', icon: 'bolt', from: '07:00', to: '11:00',
    desc: 'CPI comes out at 08:30 New York. Price often runs one side into the release; the conservative entry waits for the release, then displacement, a shift and a gap.',
    checklist: AM_CHECKS('CPI'),
  },
  {
    id: 'news-ppi', kind: 'PPI', title: 'PPI day', icon: 'bolt', from: '07:00', to: '11:00',
    desc: 'PPI comes out at 08:30 New York. Same plan as CPI: let the release run the stops, then trade the shift and the gap toward the draw.',
    checklist: AM_CHECKS('PPI'),
  },
  {
    id: 'news-nfp', kind: 'NFP', title: 'NFP day', icon: 'bolt', from: '07:00', to: '11:00', study: true,
    desc: 'Non-farm payrolls, 08:30 New York on a Friday. It can be wild or a dud. While you are learning, study it rather than trade it.',
    checklist: [
      'Before 08:30: mark the midnight open, the previous day\'s high and low',
      'Note which liquidity was taken before 08:30',
      'At 08:30: watch the first run on the 1-minute and 5-minute',
      'Mark the shift and the gap after the run, if one forms',
      'Write down the trade you would take, and where it would have gone',
    ],
  },
  {
    id: 'news-fomc', kind: 'FOMC', title: 'FOMC day', icon: 'bolt', from: '13:00', to: '16:00', study: true,
    desc: 'The FOMC statement comes out at 14:00 New York and the press conference starts at 14:30. Expect an initial leg, another leg and a fake-out before the real setup.',
    checklist: [
      'Before 14:00: mark the day\'s high and low and the liquidity on both sides',
      'No trade into the statement',
      'Watch the sequence: initial leg, another leg, a fake-out',
      'Wait until about 14:30 for the real setup',
      'Anchor the fib to the wicks: the 14:00 extreme to the extreme after 14:30',
      'Then the model: run on liquidity, shift, gap, entry',
    ],
  },
];
export const newsMissionById = (id) => NEWS_MISSIONS.find((m) => m.id === id);
export const newsMissionFor = (kind) => NEWS_MISSIONS.find((m) => m.kind === kind);

/** The course's rules for news days, with the episode and minute they come from. */
export const NEWS_RULES = [
  { t: 'Trade only high-impact (red) or medium-impact (orange) news, inside your kill zone. Skip the yellow ones.', src: '40@08' },
  { t: 'The pre-news run is often the manipulation. The conservative entry waits for the release, then displacement, a shift and a gap.', src: '40@08' },
  { t: 'At 08:30 the news embargo lifts. Price often builds up or drops before the report and makes the real move after it.', src: '10@01' },
  { t: 'Take most of the position off by the London close, 10:00–11:00 New York.', src: '40@17' },
  { t: 'FOMC: an initial leg, another leg, a fake-out, then the real setup, often around 14:30.', src: '23@01' },
  { t: 'On FOMC days, anchor the fib to the wicks, not the bodies.', src: '23@12' },
  { t: 'For a learner, FOMC and NFP days are for study, not for trading.', src: '37@02' },
  { t: 'On an FOMC day you can trade the morning, but be done early.', src: '15@06' },
  { t: 'NFP week: aim to be done by Wednesday\'s New York session.', src: '37@11' },
];
