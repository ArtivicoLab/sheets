export function writeRoute(view, week) {
  const hash = view === 'week' && week ? `#week/${week}` : `#${view}`;
  if (location.hash !== hash) history.replaceState(null, '', hash);
}
