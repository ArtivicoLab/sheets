import { nowTime } from './nowTime.js';
import { phoneZone } from './phoneZone.js';

// A new tap's time: Central wall time for display and payroll, plus the exact moment
// and the phone's zone at that moment for the record.
export function stampNow() {
  return { time: nowTime(), at: Date.now(), tz: phoneZone(), zone: 'CT' };
}
