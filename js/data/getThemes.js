// The 10 Log page designs, as color sets. mode = how activity codes are drawn:
// tint (pastel card), dot (colored dot), plain (neutral, Breakdown colored), underline (colored bar).
const g = (arrive, load, layover, stop, breakdown) => ({
  'arrive-fg': arrive[0], 'arrive-bg': arrive[1],
  'load-fg': load[0], 'load-bg': load[1],
  'layover-fg': layover[0], 'layover-bg': layover[1],
  'stop-fg': stop[0], 'stop-bg': stop[1],
  'breakdown-fg': breakdown[0], 'breakdown-bg': breakdown[1],
});

// Color-coded themes: every activity code has its own color.
const CODES = ['AR', 'AD', 'HK', 'LL', 'LO', 'LU', 'SD', 'ST', 'BD', 'WT', 'TR'];
const SOLID = ['#2f6fdb', '#0b8299', '#0f8466', '#3a8030', '#e2a11f', '#c8571b', '#b8306e', '#6e46c1', '#c62a2a', '#55657a', '#4b5aa8'];
const TINT = ['#dce8fb', '#d2eef3', '#d4efe5', '#e0f0d8', '#fcefc8', '#fbe2d2', '#f8dbe7', '#e6dcf8', '#f8dada', '#e2e7ee', '#e3e6f6'];
const INK = ['#1f4fa8', '#0a6170', '#0b6650', '#2c6324', '#7a5208', '#9a3f10', '#8e2155', '#5333a0', '#9e1f1f', '#3a4656', '#323f8a'];
const BRIGHT = ['#8fb4f8', '#6fd0e0', '#6fd9be', '#96d67c', '#f2bf5e', '#f5a06a', '#f09cc8', '#c3a8f5', '#f2958f', '#b3c0d1', '#a5b1f0'];
const ON_SOLID = CODES.map((c) => (c === 'LO' ? '#1a1300' : '#fff'));
const codeVars = (fg, tint, ink, on) => Object.fromEntries(CODES.flatMap((c, i) => [
  [`code-${c}`, fg[i]], [`code-${c}-tint`, tint[i]], [`code-${c}-ink`, ink[i]], [`code-${c}-on`, Array.isArray(on) ? on[i] : on],
]));
const LIGHT = {
  bg: '#eff1f4', surface: '#fff', line: '#e1e4ea', text: '#1b1f27', muted: '#6b7280', key: '#fff', 'key-text': '#1b1f27',
  accent: '#1d2129', 'on-accent': '#fff', focus: '#2f6fdb', 'on-focus': '#fff', 'active-bg': '#eaf0fb', btn: '#1d2129', 'on-btn': '#fff', 'on-fg': '#fff', radius: '14px',
};
const WARM = {
  ...LIGHT, bg: '#f2efe9', surface: '#fdfbf6', line: '#e8e2d8', text: '#2b2420', muted: '#6f655c', key: '#fdfbf6', 'key-text': '#2b2420',
  accent: '#2b2420', btn: '#2b2420', 'active-bg': '#f7efe2',
};
const NIGHT = {
  bg: '#111418', surface: '#1b1f26', line: '#2b3039', text: '#eef0f3', muted: '#9aa3ad', key: '#1b1f26', 'key-text': '#eef0f3',
  accent: '#e6e9ee', 'on-accent': '#111418', focus: '#8fb4f8', 'on-focus': '#0b1220', 'active-bg': '#1c2533', btn: '#e6e9ee', 'on-btn': '#111418', 'on-fg': '#111418', radius: '14px',
};
const NAVY = { ...NIGHT, bg: '#0f1a2b', surface: '#17233a', line: '#26344d', key: '#17233a', 'active-bg': '#1d2c48' };

const COLOR_CODED = [
  { id: 'header-band', name: 'Color top band', mode: 'band', icons: true, dark: false, vars: { ...LIGHT, ...codeVars(SOLID, TINT, INK, ON_SOLID) } },
  { id: 'bold', name: 'Bold colors', mode: 'solid', icons: true, dark: false, vars: { ...LIGHT, ...codeVars(SOLID, TINT, INK, ON_SOLID) } },
  { id: 'bold-night', name: 'Bold night', mode: 'solid', icons: true, dark: true, vars: { ...NIGHT, ...codeVars(SOLID, TINT, INK, ON_SOLID) } },
  { id: 'pastel-icons', name: 'Pastel icons', mode: 'pastel', icons: true, dark: false, vars: { ...LIGHT, ...codeVars(SOLID, TINT, INK, ON_SOLID) } },
  { id: 'icon-circle', name: 'Icon circles', mode: 'circle', icons: true, dark: false, vars: { ...WARM, ...codeVars(SOLID, TINT, INK, ON_SOLID) } },
  { id: 'bright-night', name: 'Bright night', mode: 'solid', icons: true, dark: true, vars: { ...NAVY, ...codeVars(BRIGHT, TINT, INK, '#10192b') } },
  { id: 'outline-night', name: 'Outline night', mode: 'outline', icons: true, dark: true, vars: { ...NIGHT, ...codeVars(BRIGHT, TINT, BRIGHT, '#10192b') } },
  { id: 'pastel-bold', name: 'Pastel bold', mode: 'pastel', icons: false, dark: false, vars: { ...LIGHT, ...codeVars(SOLID, TINT, INK, ON_SOLID) } },
  { id: 'pills', name: 'Pills', mode: 'pill', icons: true, dark: false, vars: { ...WARM, radius: '999px', ...codeVars(SOLID, TINT, INK, ON_SOLID) } },
].map((t) => ({ ...t, palette: 'code' }));

export function getThemes() {
  return [
    ...COLOR_CODED,
    { id: 'slate', name: 'Slate', mode: 'tint', dark: false, vars: {
      bg: '#eef1f5', surface: '#fff', line: '#dde2ea', text: '#1f2933', muted: '#6b7684', key: '#fff', 'key-text': '#1f2933',
      accent: '#2f55a4', 'on-accent': '#fff', 'active-bg': '#e8eef9', btn: '#1f2933', 'on-btn': '#fff', 'on-fg': '#fff', radius: '14px',
      ...g(['#2f55a4', '#e4e9f4'], ['#276749', '#e1eee8'], ['#8a5a12', '#f5e8d6'], ['#5f3f97', '#ebe5f3'], ['#b23b3b', '#f6e0df']) } },
    { id: 'night-amber', name: 'Night amber', mode: 'dot', dark: true, vars: {
      bg: '#111418', surface: '#1a1d23', line: '#2b3039', text: '#eef0f3', muted: '#9aa3ad', key: '#1a1d23', 'key-text': '#eef0f3',
      accent: '#e8b46a', 'on-accent': '#1a1205', 'active-bg': '#24261f', btn: '#2a333d', 'on-btn': '#eef0f3', 'on-fg': '#111418', radius: '14px',
      ...g(['#8fb0f0', '#1a1d23'], ['#6fcfa6', '#1a1d23'], ['#e8b46a', '#1a1d23'], ['#b9a3f0', '#1a1d23'], ['#f08a8a', '#1a1d23']) } },
    { id: 'sage', name: 'Sage', mode: 'dot', dark: false, vars: {
      bg: '#eef1ec', surface: '#f8f9f6', line: '#dfe3dc', text: '#22302a', muted: '#6a756e', key: '#f8f9f6', 'key-text': '#22302a',
      accent: '#3b7350', 'on-accent': '#fff', 'active-bg': '#e3ede4', btn: '#23302a', 'on-btn': '#fff', 'on-fg': '#fff', radius: '16px',
      ...g(['#3f6f96', '#f8f9f6'], ['#3b7350', '#f8f9f6'], ['#8a6a2a', '#f8f9f6'], ['#6a5a95', '#f8f9f6'], ['#a8443a', '#f8f9f6']) } },
    { id: 'sand', name: 'Sand', mode: 'tint', dark: false, vars: {
      bg: '#f3eee8', surface: '#fdfaf5', line: '#e7ddd0', text: '#2f2722', muted: '#7a6e64', key: '#fdfaf5', 'key-text': '#2f2722',
      accent: '#8f5413', 'on-accent': '#fff', 'active-bg': '#f7ecdf', btn: '#2f2722', 'on-btn': '#fff', 'on-fg': '#fff', radius: '16px',
      ...g(['#3d6496', '#e6ecf3'], ['#3f6f52', '#e5eee6'], ['#8f5413', '#f6e7d3'], ['#6b4c8c', '#ece5f0'], ['#a8443a', '#f3e1dd']) } },
    { id: 'mono', name: 'Mono blue', mode: 'plain', dark: false, vars: {
      bg: '#f2f2f5', surface: '#fff', line: '#e1e1e6', text: '#18181b', muted: '#6b6b73', key: '#fff', 'key-text': '#18181b',
      accent: '#2457d6', 'on-accent': '#fff', 'active-bg': '#eaf0fc', btn: '#18181b', 'on-btn': '#fff', 'on-fg': '#fff', radius: '14px',
      ...g(['#2457d6', '#fff'], ['#2457d6', '#fff'], ['#2457d6', '#fff'], ['#2457d6', '#fff'], ['#b42318', '#fff']) } },
    { id: 'navy-night', name: 'Navy night', mode: 'tint', dark: true, vars: {
      bg: '#0f1a2b', surface: '#17233a', line: '#26344d', text: '#eef2f8', muted: '#9fb0c8', key: '#17233a', 'key-text': '#eef2f8',
      accent: '#8fb4ff', 'on-accent': '#0f1a2b', 'active-bg': '#1d2c48', btn: '#e6ebf2', 'on-btn': '#0f1a2b', 'on-fg': '#0f1a2b', radius: '14px',
      ...g(['#8fb4ff', '#1c2c4a'], ['#7fdcc0', '#173336'], ['#f2c072', '#3a321f'], ['#c7b3ff', '#2c2645'], ['#f19aa0', '#3a2430']) } },
    { id: 'underline', name: 'Underline', mode: 'underline', dark: false, vars: {
      bg: '#fff', surface: '#fff', line: '#dcdfe4', text: '#111827', muted: '#6b7280', key: '#f4f5f7', 'key-text': '#111827',
      accent: '#111827', 'on-accent': '#fff', 'active-bg': '#f4f5f7', btn: '#111827', 'on-btn': '#fff', 'on-fg': '#fff', radius: '12px',
      ...g(['#2f55a4', '#fff'], ['#276749', '#fff'], ['#9a5b12', '#fff'], ['#5f3f97', '#fff'], ['#b23b3b', '#fff']) } },
    { id: 'grouped', name: 'Grouped', mode: 'tint', dark: false, vars: {
      bg: '#eff1f5', surface: '#fff', line: '#dde2ea', text: '#1f2933', muted: '#6b7684', key: '#fff', 'key-text': '#1f2933',
      accent: '#2f55a4', 'on-accent': '#fff', 'active-bg': '#e8eef9', btn: '#1f2933', 'on-btn': '#fff', 'on-fg': '#fff', radius: '14px',
      ...g(['#2f55a4', '#e4e9f4'], ['#276749', '#e1eee8'], ['#8a5a12', '#f5e8d6'], ['#8a5a12', '#f5e8d6'], ['#b23b3b', '#f6e0df']) } },
    { id: 'black-gold', name: 'Black gold', mode: 'plain', dark: true, vars: {
      bg: '#050505', surface: '#121212', line: '#2a2418', text: '#f6c26b', muted: '#c9a25a', key: '#121212', 'key-text': '#f6c26b',
      accent: '#ffc56b', 'on-accent': '#1a1205', 'active-bg': '#221c10', btn: '#2e271c', 'on-btn': '#f6c26b', 'on-fg': '#050505', radius: '14px',
      ...g(['#f6c26b', '#121212'], ['#f6c26b', '#121212'], ['#f6c26b', '#121212'], ['#f6c26b', '#121212'], ['#ff7a6b', '#121212']) } },
    { id: 'lavender', name: 'Lavender', mode: 'tint', dark: false, vars: {
      bg: '#f0f1f6', surface: '#fff', line: '#e3e4ee', text: '#24223a', muted: '#6e6c85', key: '#fff', 'key-text': '#24223a',
      accent: '#5b4bb7', 'on-accent': '#fff', 'active-bg': '#eeebfa', btn: '#24223a', 'on-btn': '#fff', 'on-fg': '#fff', radius: '999px',
      ...g(['#3d5aa8', '#e6eaf6'], ['#2f6f55', '#e1f0ea'], ['#8f5d12', '#f8ead2'], ['#6b4c9c', '#ece6f5'], ['#a8443a', '#f7e1df']) } },
  ];
}
