import { zonedParts } from './zonedParts.js';
import { getPayrollZone } from '../data/getPayrollZone.js';

// Current time "HH:MM" on the payroll clock (Central), wherever the phone is.
export function nowTime() {
  return zonedParts(Date.now(), getPayrollZone()).time;
}
