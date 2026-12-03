// True when the driver chose to track activities only (no location, load, miles, or odometer boxes).
export function loadSimpleMode() {
  return localStorage.getItem('activity_simple') === '1';
}
