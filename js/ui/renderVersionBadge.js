import { el } from '../lib/el.js';
import { icon } from '../lib/icon.js';
import { getVersion } from '../data/getVersion.js';

// Small watermark at the top center: a tiny truck and the app version.
export function renderVersionBadge() {
  return el('div', { className: 'version-badge', title: `Activity Sheet version ${getVersion()}` }, [
    icon('truck'),
    el('span', { textContent: `v${getVersion()}` }),
  ]);
}
