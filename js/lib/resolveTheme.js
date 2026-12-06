import { nightTheme } from './nightTheme.js';

// The theme to show: the picked one, switched to its night version when night mode is on,
// or on auto while the phone is in dark mode.
export function resolveTheme(themes, id, night) {
  const theme = themes.find((t) => t.id === id) || themes[0];
  const dark = night === 'on' || (night !== 'off' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  return dark ? nightTheme(theme) : theme;
}
