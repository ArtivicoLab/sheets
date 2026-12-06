import { getPayRates } from '../data/getPayRates.js';

// The driver's own dollars per load mile, for the pay estimate. Starts at the stub's MILEAGE rate.
export function loadMileRate() {
  const saved = Number(localStorage.getItem('activity_mile_rate'));
  return Number.isFinite(saved) && saved > 0 ? saved : getPayRates().mile;
}
