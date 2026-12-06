import { el } from '../lib/el.js';
import { getThemes } from '../data/getThemes.js';

export function renderThemesView({ current, onPick, night = 'auto', onNight }) {
  const card = (t) => {
    const v = t.vars;
    const picked = t.id === current;
    const swatch = (fg, bg, text) =>
      el('span', { className: 'sw', style: `background:${bg};color:${fg};border-color:${v.line}`, textContent: text });
    return el('button', {
      type: 'button',
      className: 'theme-card',
      style: `background:${v.bg};color:${v.text};border-color:${picked ? v.accent : v.line}`,
      onclick: () => onPick(t.id),
    }, [
      el('div', { className: 'theme-top' }, [
        el('b', { textContent: t.name }),
        picked ? el('small', { textContent: 'In use', style: `background:${v.accent};color:${v['on-accent']}` }) : null,
      ]),
      el('div', { className: 'theme-sw' }, [
        ...(t.palette === 'code'
          ? ['AR', 'HK', 'LO', 'BD'].map((c) => (['solid', 'band', 'pill'].includes(t.mode)
            ? swatch(v[`code-${c}-on`], v[`code-${c}`], c)
            : swatch(t.mode === 'outline' ? v[`code-${c}`] : v[`code-${c}-ink`], t.mode === 'pastel' ? v[`code-${c}-tint`] : v.surface, c)))
          : [
              swatch(v['arrive-fg'], v['arrive-bg'], 'AR'),
              swatch(v['load-fg'], v['load-bg'], 'HK'),
              swatch(v['layover-fg'], v['layover-bg'], 'LO'),
              swatch(v['breakdown-fg'], v['breakdown-bg'], 'BD'),
            ]),
        el('span', { className: 'sw', style: `background:${v.key};color:${v['key-text']};border-color:${v.line}`, textContent: '1' }),
        el('span', { className: 'sw', style: `background:${v.accent};color:${v['on-accent']};border-color:${v.accent}`, textContent: 'Next' }),
      ]),
    ]);
  };
  return el('div', {}, [
    el('div', { className: 'appbar title' }, el('b', { textContent: 'Themes' })),
    el('h2', { textContent: 'Night mode' }),
    el('div', { className: 'segmented', role: 'radiogroup', 'aria-label': 'Night mode' }, [['auto', 'Auto'], ['on', 'On'], ['off', 'Off']].map(([mode, label]) =>
      el('button', { type: 'button', role: 'radio', 'aria-checked': String(night === mode), onclick: () => onNight(mode) }, label))),
    el('p', { className: 'muted', textContent: 'Auto follows your phone: dark at night if your phone is set to dark mode. Every theme has a night version.' }),
    el('h2', { textContent: 'Colors' }),
    el('p', { className: 'muted', textContent: 'Tap a theme to use it. Your pick is saved on this phone.' }),
    el('div', { className: 'theme-grid' }, getThemes().map(card)),
  ]);
}
