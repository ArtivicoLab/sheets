// The date the driver marked as an off day (Off button on the Log screen), or ''.
export function loadOffDay() {
  return localStorage.getItem('activity_off_day') || '';
}
