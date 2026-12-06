import { el } from './lib/el.js';
import { applyTheme } from './lib/applyTheme.js';
import { resolveTheme } from './lib/resolveTheme.js';
import { loadNight } from './storage/loadNight.js';
import { getThemes } from './data/getThemes.js';
import { loadTheme } from './storage/loadTheme.js';
import { renderTabs } from './ui/renderTabs.js';
import { renderVersionBadge } from './ui/renderVersionBadge.js';
import { renderSignature } from './ui/renderSignature.js';

// For the About and Privacy pages: same theme and same bottom tab bar as the app.
function initPage() {
  const themes = getThemes();
  applyTheme(resolveTheme(themes, loadTheme(), loadNight()));
  const nav = el('nav', { className: 'tabs' }, [renderSignature(), ...renderTabs(null, (view) => { location.href = `./#${view}`; })]);
  document.body.append(nav, renderVersionBadge());
}

initPage();
