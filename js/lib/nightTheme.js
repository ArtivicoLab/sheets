// The night version of a theme: same activity colors and accent, on a dark background.
// Themes that are already dark are returned as they are.
export function nightTheme(theme) {
  if (theme.dark) return theme;
  const v = theme.vars;
  const surface = '#171b22';
  const mix = (color, pct, base) => `color-mix(in srgb, ${color} ${pct}%, ${base})`;
  const vars = {
    ...v,
    bg: '#0e1116', surface, line: '#2a303a', text: '#eef1f5', muted: '#9aa3b0',
    key: '#1d222a', 'key-text': '#eef1f5',
    btn: '#e8ebf0', 'on-btn': '#0e1116',
    'active-bg': mix(v.focus || v.accent, 22, surface),
    // A dark Next/accent key would vanish on a dark screen: use the focus color or a lighter accent.
    accent: v.focus || mix(v.accent, 45, '#ffffff'),
    'on-accent': v.focus ? '#ffffff' : '#0e1116',
    'on-fg': '#0e1116',
  };
  for (const [key, value] of Object.entries(v)) {
    if (!value || typeof value !== 'string') continue;
    // Calm themes: group text colors get lighter, their pastel cards get dark tints.
    if (/^(arrive|load|layover|stop|breakdown)-fg$/.test(key)) vars[key] = mix(value, 62, '#ffffff');
    if (/^(arrive|load|layover|stop|breakdown)-bg$/.test(key)) vars[key] = mix(v[key.replace('-bg', '-fg')], 28, surface);
    // Color-coded themes: keep each code's solid color; dark tints and light ink for pastel styles.
    if (/^code-[A-Z]+-tint$/.test(key)) vars[key] = mix(v[key.replace('-tint', '')], 30, surface);
    if (/^code-[A-Z]+-ink$/.test(key)) vars[key] = mix(v[key.replace('-ink', '')], 55, '#ffffff');
  }
  return { ...theme, id: `${theme.id}-night`, name: `${theme.name} night`, dark: true, vars };
}
