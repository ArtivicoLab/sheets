export function saveTourSeen(seen) {
  if (seen) localStorage.setItem('activity_tour_seen', '1');
  else localStorage.removeItem('activity_tour_seen');
}
