import { odometerStart } from './odometerStart.js';

// After an odometer or truck changes on one line, later lines that carried their start from it
// need their miles worked out again. Miles = end - start; an end below the start is flagged.
export function recomputeMiles(entries) {
  let out = entries;
  for (const e of entries) {
    const end = String(e.odometer || '').replace(/\D/g, '');
    if (!end) continue;
    const start = odometerStart(out, e);
    const miles = start != null ? Number(end) - start : null;
    if (miles === e.miles && Boolean(e.odoCheck) === (miles != null && miles < 0)) continue;
    out = out.map((x) => (x.id === e.id ? { ...x, miles, odoCheck: miles != null && miles < 0 } : x));
  }
  return out;
}
