const KEY = 'activity_entries';

export function saveEntries(entries) {
  localStorage.setItem(KEY, JSON.stringify(entries));
}
