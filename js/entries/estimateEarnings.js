import { estimatePay } from './estimatePay.js';
import { mileTotals } from './mileTotals.js';

// Estimated pay for the given lines: activities at company rates, load miles at the driver's own
// dollars per mile, and the weekend extra ($0.07 per load mile on Saturday and Sunday, WE MILEAGE).
// { byCode, activities, loadMiles, perMile, miles, weekendLoad, weekend, total }
export function estimateEarnings(entries, rates, perMile) {
  const acts = estimatePay(entries, rates);
  const t = mileTotals(entries);
  const miles = Math.round(t.load * (perMile || 0) * 100) / 100;
  return {
    byCode: acts.byCode,
    activities: acts.total,
    loadMiles: t.load,
    perMile,
    miles,
    weekendLoad: t.weekendLoad,
    weekend: t.weekendBonus,
    total: Math.round((acts.total + miles + t.weekendBonus) * 100) / 100,
  };
}
