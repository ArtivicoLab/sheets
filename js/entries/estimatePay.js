import { getActivityCodes } from '../data/getActivityCodes.js';
import { getTaps } from './getTaps.js';
import { tapPay } from './tapPay.js';

// Estimated pay for activities only, from the company rates (miles are not counted).
// byCode: { SD: { count: 2, amount: 25.5 }, ... } for codes tapped at least once.
export function estimatePay(entries, rates) {
  const timed = new Set(getActivityCodes().filter((c) => c.timed).map((c) => c.code));
  const byCode = {};
  let total = 0;
  for (const e of entries) {
    for (const t of getTaps(e)) {
      const amount = tapPay(t, rates[t.code], timed.has(t.code));
      byCode[t.code] = byCode[t.code] || { count: 0, amount: 0 };
      byCode[t.code].count += 1;
      byCode[t.code].amount += amount;
      total += amount;
    }
  }
  for (const k of Object.keys(byCode)) byCode[k].amount = Math.round(byCode[k].amount * 100) / 100;
  return { byCode, total: Math.round(total * 100) / 100 };
}
