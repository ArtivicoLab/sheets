import { getActivityCodes } from '../data/getActivityCodes.js';
import { minutesBetween } from '../lib/minutesBetween.js';
import { getTaps } from './getTaps.js';

// Total minutes per timed code (Breakdown, Wait time) across the given rows.
export function timedTotals(entries) {
  return getActivityCodes().filter((c) => c.timed).map((c) => ({
    code: c.code,
    label: c.label,
    minutes: entries.reduce((sum, e) => sum + getTaps(e)
      .filter((t) => t.code === c.code)
      .reduce((s, t) => s + (minutesBetween(t.time, t.end) || 0), 0), 0),
  }));
}
