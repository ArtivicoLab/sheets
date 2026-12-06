// Night mode: 'auto' (follow the phone's dark mode), 'on', or 'off'.
export function loadNight() {
  return localStorage.getItem('activity_night') || 'auto';
}
