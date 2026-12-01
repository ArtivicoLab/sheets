// Erase everything this app keeps on the phone: rows, the line in progress, and the theme pick.
export function clearAll() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith('activity_'))
    .forEach((key) => localStorage.removeItem(key));
}
