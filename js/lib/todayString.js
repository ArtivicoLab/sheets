import { zonedParts } from './zonedParts.js';
import { getPayrollZone } from '../data/getPayrollZone.js';

// Today's date "YYYY-MM-DD" on the payroll clock (Central). Days and weeks start at midnight Central.
export function todayString() {
  return zonedParts(Date.now(), getPayrollZone()).date;
}
