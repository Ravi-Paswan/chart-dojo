// Time zones without fixed offsets: every conversion goes through Intl with IANA zones, so US daylight saving
// (and the user's own zone, whatever it is) is handled automatically.

export const NY = 'America/New_York';
export const IST = 'Asia/Kolkata';
export const deviceZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
};

const fmtCache = new Map();
function parts(date, tz) {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short' });
    fmtCache.set(tz, f);
  }
  const o = {};
  for (const p of f.formatToParts(date)) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second, dow: o.weekday };
}

/** Minutes the zone is ahead of UTC at that instant (NY: −300 in winter, −240 in summer). */
export function offsetMin(date, tz) {
  const p = parts(date, tz);
  const asUtc = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s);
  return Math.round((asUtc - Math.floor(date.getTime() / 1000) * 1000) / 60000);
}

/** The instant when the wall clock in `tz` reads `ymd` ('2026-01-15') `hm` ('08:30'). */
export function zonedInstant(ymd, hm, tz = NY) {
  const [y, mo, d] = ymd.split('-').map(Number);
  const [h, mi] = hm.split(':').map(Number);
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  let t = wall - offsetMin(new Date(wall), tz) * 60000;
  t = wall - offsetMin(new Date(t), tz) * 60000; // second pass settles DST edges
  return new Date(t);
}

export const pad = (n) => String(n).padStart(2, '0');
export const hm = (date, tz) => {
  const p = parts(date, tz);
  return `${pad(p.h)}:${pad(p.mi)}`;
};
export const ymd = (date, tz) => {
  const p = parts(date, tz);
  return `${p.y}-${pad(p.mo)}-${pad(p.d)}`;
};
export const wallParts = parts;

/** Convert a New York wall time on a date to another zone: {hm, dayShift} (dayShift −1/0/+1). */
export function nyTo(ymdStr, hmStr, tz) {
  const t = zonedInstant(ymdStr, hmStr, NY);
  const other = ymd(t, tz);
  const shift = Math.round((Date.parse(other) - Date.parse(ymdStr)) / 86400000);
  return { hm: hm(t, tz), dayShift: shift, at: t };
}

/** Is New York on daylight time on that date? */
export const nyIsDst = (ymdStr) => offsetMin(zonedInstant(ymdStr, '12:00', NY), NY) === -240;

/** "08:30" → minutes after midnight. */
export const toMin = (s) => {
  const [h, m] = s.split(':').map(Number);
  return h * 60 + m;
};
export const fromMin = (m) => `${pad(Math.floor((((m % 1440) + 1440) % 1440) / 60))}:${pad((((m % 1440) + 1440) % 1440) % 60)}`;

/** Short zone label like "IST" or "GMT+5:30" for display. */
export function zoneLabel(tz, date = new Date()) {
  if (tz === IST) return 'IST';
  if (tz === NY) return nyIsDst(ymd(date, NY)) ? 'EDT' : 'EST';
  try {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' }).formatToParts(date).find((x) => x.type === 'timeZoneName');
    return p ? p.value : tz;
  } catch {
    return tz;
  }
}
