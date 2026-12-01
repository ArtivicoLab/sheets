import { getPayRates } from '../data/getPayRates.js';

// What each activity pays. Company rates are built in and the same for every driver.
export function loadRates() {
  return getPayRates().activity;
}
