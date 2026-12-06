import { estimatePay } from './estimatePay.js';
import { mileTotals } from './mileTotals.js';

// Estimated pay for the given lines: activities at company rates plus load miles at the
// driver's own dollars per mile. { byCode, activities, loadMiles, perMile, miles, total }
export function estimateEarnings(entries, rates, perMile) {
  const acts = estimatePay(entries, rates);
  const loadMiles = mileTotals(entries).load;
  const miles = Math.round(loadMiles * (perMile || 0) * 100) / 100;
  return { byCode: acts.byCode, activities: acts.total, loadMiles, perMile, miles, total: Math.round((acts.total + miles) * 100) / 100 };
}
