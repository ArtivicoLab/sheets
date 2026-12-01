// Driver types only the last few digits; fill the rest from the last full reading.
export function completeOdometer(typed, last) {
  if (!typed) return null;
  const n = Number(typed);
  if (last == null || typed.length >= String(last).length) return n;
  const m = 10 ** typed.length;
  let full = Math.floor(last / m) * m + n;
  if (full < last) full += m;
  return full;
}
