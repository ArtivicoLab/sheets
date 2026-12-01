// Color top band is the main theme. The key changed so every phone starts on it.
export function loadTheme() {
  return localStorage.getItem('activity_theme_v2') || 'header-band';
}
