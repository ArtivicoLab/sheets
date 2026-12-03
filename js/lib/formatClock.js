import { zonedParts } from './zonedParts.js';
import { toEastern } from './toEastern.js';
import { getPayrollZone } from '../data/getPayrollZone.js';

// Live clocks with seconds, Central (payroll) and Eastern: "4:42:15 PM CT, 5:42:15 PM ET".
export function formatClock(ms = Date.now()) {
  const p = zonedParts(ms, getPayrollZone());
  const fmt = (hhmm) => {
    const h = Number(hhmm.slice(0, 2));
    return `${h % 12 || 12}:${hhmm.slice(3)}:${p.seconds} ${h < 12 ? 'AM' : 'PM'}`;
  };
  return `${fmt(p.time)} CT, ${fmt(toEastern(p.time))} ET`;
}
