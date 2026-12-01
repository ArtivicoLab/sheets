export function previousOdometer(entries, id) {
  const sorted = [...entries].sort((a, b) => a.date.localeCompare(b.date));
  let i = sorted.findIndex((e) => e.id === id);
  if (i < 0) i = sorted.length;
  for (let j = i - 1; j >= 0; j--) {
    const digits = String(sorted[j].odometer || '').replace(/\D/g, '');
    if (digits) return Number(digits);
  }
  return null;
}
