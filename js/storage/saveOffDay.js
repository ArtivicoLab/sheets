// Mark a date as an off day, or pass '' to go back to work.
export function saveOffDay(date) {
  if (date) localStorage.setItem('activity_off_day', date);
  else localStorage.removeItem('activity_off_day');
}
