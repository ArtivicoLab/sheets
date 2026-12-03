import { tapMinutes } from '../lib/tapMinutes.js';

// What one tap earns: its rate, or for timed codes the rate per hour times the time it ran.
export function tapPay(tap, rate, timed) {
  if (!rate) return 0;
  if (!timed) return rate;
  return ((tapMinutes(tap) || 0) / 60) * rate;
}
