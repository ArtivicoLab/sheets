// The last odometer reading (end of the previous trip) before this line, on the same truck.
// If the previous reading was on a different truck, there is nothing to carry over: returns null.
export function previousOdometer(entries, id, truck = '') {
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  let i = sorted.findIndex((e) => e.id === id);
  if (i < 0) i = sorted.length;
  for (let j = i - 1; j >= 0; j--) {
    const digits = String(sorted[j].odometer || '').replace(/\D/g, '');
    if (!digits) continue;
    if (truck && sorted[j].truck && sorted[j].truck !== truck) return null;
    return Number(digits);
  }
  return null;
}
