// The open tab (and week on the Week tab) lives in the address, e.g. #week/2026-11-28,
// so a refresh keeps the driver where they were.
const VIEWS = ['log', 'week', 'themes', 'more'];

export function readRoute() {
  const [view, week] = location.hash.slice(1).split('/');
  return {
    view: VIEWS.includes(view) ? view : 'log',
    week: /^\d{4}-\d{2}-\d{2}$/.test(week || '') ? week : null,
  };
}
