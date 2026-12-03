// Taps saved before the app ran on Central time hold the phone's Eastern clock time.
// Shift them back one hour to Central and mark them (zone: 'CT') so this happens only once.
const oneHourBack = (hhmm) => {
  if (!hhmm) return hhmm;
  const total = (Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5)) - 60 + 24 * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};

export function migrateToCentral(row) {
  if (!row || !Array.isArray(row.taps) || row.taps.every((t) => t.zone)) return row;
  return {
    ...row,
    taps: row.taps.map((t) => (t.zone ? t : {
      ...t,
      time: oneHourBack(t.time),
      ...('end' in t ? { end: oneHourBack(t.end) } : {}),
      zone: 'CT',
    })),
  };
}
