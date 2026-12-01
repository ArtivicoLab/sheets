// True once the driver chose not to see the first-time tour again.
export function loadTourSeen() {
  return localStorage.getItem('activity_tour_seen') === '1';
}
