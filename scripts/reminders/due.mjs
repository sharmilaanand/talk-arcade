// Decides whether one device should get its daily practice reminder now.
// A device is due once its local time reaches the chosen time, at most once a day,
// not if the app was already opened that day, and not more than 3 hours late
// (so a delayed run never sends a 6 PM reminder at bedtime).
export const LATE_LIMIT_MIN = 180;

export function localNow(tz, now = new Date()) {
  let parts;
  try {
    parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  } catch (e) {
    return localNow('UTC', now);
  }
  const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}

export function isDue(d, now = new Date()) {
  if (!d || d.on !== true || !d.token || !/^\d\d:\d\d$/.test(d.time || '')) return false;
  const { day, min } = localNow(d.tz, now);
  const [h, m] = d.time.split(':').map(Number), at = h * 60 + m;
  if (min < at || min - at > LATE_LIMIT_MIN) return false;
  if (d.sent === day || d.seen === day) return false;
  return day;
}

export function message(d) {
  const kid = (d.kid || '').trim();
  return {
    title: kid ? `Time to talk with ${kid}! 🗣️` : 'Time to talk! 🗣️',
    body: 'Five minutes of Speech Mantra together today. Tap to open the app.',
  };
}
