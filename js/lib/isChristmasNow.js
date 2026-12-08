import { todayString } from './todayString.js';

// December 1 to 26 on the payroll clock (Central). Add ?christmas=1 to the address to preview it.
export function isChristmasNow() {
  const flag = new URLSearchParams(location.search).get('christmas');
  if (flag === '1') return true;
  if (flag === '0') return false;
  const [, month, day] = todayString().split('-').map(Number);
  return month === 12 && day <= 26;
}
