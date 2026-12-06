import { isWeekend } from '../lib/isWeekend.js';
import { getPayRates } from '../data/getPayRates.js';

export function mileTotals(entries) {
  const t = { load: 0, driven: 0, weekendLoad: 0, weekendDriven: 0 };
  for (const e of entries) {
    const weekend = isWeekend(e.date);
    t.load += e.tripMiles || 0;
    const driven = e.miles > 0 ? e.miles : 0; // a flagged reading (end lower than start) is left out
    t.driven += driven;
    if (weekend) {
      t.weekendLoad += e.tripMiles || 0;
      t.weekendDriven += driven;
    }
  }
  t.weekendBonus = Math.round(t.weekendLoad * getPayRates().weekendMileBonus * 100) / 100;
  return t;
}
