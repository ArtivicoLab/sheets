// Minutes from start to end ("HH:MM"); an end earlier than the start means it ran past midnight.
export function minutesBetween(start, end) {
  if (!start || !end) return null;
  const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  let diff = toMin(end) - toMin(start);
  if (diff < 0) diff += 24 * 60;
  return diff;
}
