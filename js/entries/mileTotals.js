import { isWeekend } from '../lib/isWeekend.js';
import { getPayRates } from '../data/getPayRates.js';

export function mileTotals(entries) {
  const t = { load: 0, driven: 0, weekendLoad: 0, weekendDriven: 0 };
  for (const e of entries) {
    const weekend = isWeekend(e.date);
    t.load += e.tripMiles || 0;
    t.driven += e.miles || 0;
    if (weekend) {
      t.weekendLoad += e.tripMiles || 0;
      t.weekendDriven += e.miles || 0;
    }
  }
  t.weekendBonus = Math.round(t.weekendLoad * getPayRates().weekendMileBonus * 100) / 100;
  return t;
}
