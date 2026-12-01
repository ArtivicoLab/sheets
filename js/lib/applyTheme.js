export function applyTheme(theme) {
  const root = document.documentElement;
  root.removeAttribute('style');
  for (const [key, value] of Object.entries(theme.vars)) root.style.setProperty(`--${key}`, value);
  root.dataset.codes = theme.mode;
  root.dataset.palette = theme.palette || 'group';
  root.dataset.icons = theme.icons ? 'on' : 'off';
  root.style.colorScheme = theme.dark ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme.vars.bg;
}
