export function saveSimpleMode(on) {
  if (on) localStorage.setItem('activity_simple', '1');
  else localStorage.removeItem('activity_simple');
}
