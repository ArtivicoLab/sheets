// Central "HH:MM" to Eastern "HH:MM". Eastern is always one hour ahead of Central
// (both switch for daylight saving on the same night), so this needs no location or network.
export function toEastern(hhmm) {
  if (!hhmm) return '';
  const total = (Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5)) + 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
