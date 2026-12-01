import { getActivityCodes } from '../data/getActivityCodes.js';
import { getTaps } from './getTaps.js';

// How many times each code was tapped across the given rows.
export function countByCode(entries) {
  return getActivityCodes().map(({ code, label }) => ({
    code,
    label,
    logged: entries.reduce((n, e) => n + getTaps(e).filter((t) => t.code === code).length, 0),
  }));
}
