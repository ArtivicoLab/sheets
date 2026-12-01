export function recentLocations(entries) {
  const seen = new Set();
  for (let i = entries.length - 1; i >= 0 && seen.size < 20; i--) {
    if (entries[i].location) seen.add(entries[i].location);
  }
  return [...seen];
}
