// Payroll runs on Central time. Every stamped time, day, and week in the app is in this zone,
// no matter where the phone is (Georgia is Eastern, Alabama is Central, and so on).
export function getPayrollZone() {
  return 'America/Chicago';
}
