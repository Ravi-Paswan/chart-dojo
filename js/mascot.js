// Chart Dojo — "Wick", the mascot: a chubby candlestick with a wick on top. Pure SVG, no assets.
// mood: 'happy' | 'cheer' | 'wow' | 'sad' | 'think'

const BODY = { happy: '#22c55e', cheer: '#22c55e', wow: '#22c55e', think: '#22c55e', sad: '#fb7185' };
const DARK = { happy: '#15803d', cheer: '#15803d', wow: '#15803d', think: '#15803d', sad: '#be123c' };

export function wick(mood = 'happy', size = 96, extraClass = '') {
  const b = BODY[mood] || BODY.happy;
  const d = DARK[mood] || DARK.happy;
  const mouth = {
    happy: '<path d="M40 70 Q50 80 60 70" fill="none" stroke="#1f2937" stroke-width="3.5" stroke-linecap="round"/>',
    cheer: '<path d="M38 68 Q50 86 62 68 Z" fill="#1f2937"/><path d="M44 76 Q50 81 56 76" fill="#fb7185"/>',
    wow: '<ellipse cx="50" cy="73" rx="5.5" ry="7" fill="#1f2937"/>',
    sad: '<path d="M40 77 Q50 68 60 77" fill="none" stroke="#1f2937" stroke-width="3.5" stroke-linecap="round"/>',
    think: '<path d="M42 74 L58 72" fill="none" stroke="#1f2937" stroke-width="3.5" stroke-linecap="round"/>',
  }[mood];
  const look = mood === 'think' ? -3 : 0;
  const arms = mood === 'cheer'
    ? `<path d="M22 58 L8 36" stroke="${d}" stroke-width="7" stroke-linecap="round"/><path d="M78 58 L92 36" stroke="${d}" stroke-width="7" stroke-linecap="round"/>`
    : mood === 'think'
      ? `<path d="M22 66 L12 76" stroke="${d}" stroke-width="7" stroke-linecap="round"/><path d="M78 66 L64 78" stroke="${d}" stroke-width="7" stroke-linecap="round"/>`
      : `<path d="M22 64 L10 74" stroke="${d}" stroke-width="7" stroke-linecap="round"/><path d="M78 64 L90 74" stroke="${d}" stroke-width="7" stroke-linecap="round"/>`;
  const extra = mood === 'wow'
    ? '<path d="M86 14 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#facc15"/><path d="M12 22 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#38bdf8"/>'
    : mood === 'sad'
      ? '<path d="M74 34 q4 7 0 10 q-4 -3 0 -10z" fill="#38bdf8"/>'
      : '';
  return `<svg class="mascot mascot-${mood} ${extraClass}" viewBox="0 0 100 120" width="${size}" height="${size * 1.2}" aria-hidden="true">
    <ellipse cx="50" cy="115" rx="24" ry="4" fill="#000" opacity=".08"/>
    <path d="M50 4 L50 24" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 2 q6 6 0 12 q-6 -6 0 -12z" fill="#facc15" class="wick-flame"/>
    ${arms}
    <rect x="22" y="22" width="56" height="76" rx="22" fill="${b}" stroke="${d}" stroke-width="3"/>
    <rect x="30" y="28" width="12" height="30" rx="6" fill="#fff" opacity=".28"/>
    <path d="M42 98 L40 112" stroke="${d}" stroke-width="6" stroke-linecap="round"/>
    <path d="M58 98 L60 112" stroke="${d}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="39" cy="${54 + look}" rx="7" ry="8" fill="#fff"/><ellipse cx="61" cy="${54 + look}" rx="7" ry="8" fill="#fff"/>
    <circle cx="${40 + (mood === 'think' ? 2 : 0)}" cy="${55 + look * 1.5}" r="3.8" fill="#1f2937"/><circle cx="${62 + (mood === 'think' ? 2 : 0)}" cy="${55 + look * 1.5}" r="3.8" fill="#1f2937"/>
    <circle cx="41.5" cy="${53 + look * 1.5}" r="1.2" fill="#fff"/><circle cx="63.5" cy="${53 + look * 1.5}" r="1.2" fill="#fff"/>
    <ellipse cx="31" cy="66" rx="4.5" ry="3" fill="#fb7185" opacity=".55"/><ellipse cx="69" cy="66" rx="4.5" ry="3" fill="#fb7185" opacity=".55"/>
    ${mouth}
    ${extra}
  </svg>`;
}

export const TIPS_GOOD = ['Nice one!', 'Nailed it!', 'Sharp eyes!', 'Smart money move!', 'Boom! 💥', 'You’re on fire!', 'Textbook!'];
export const TIPS_BAD = ['Oops, close one!', 'Not quite, let’s see why.', 'Tricky! Read this 👇', 'Happens to the best of us.'];
