import { loadEntries } from './storage/loadEntries.js';

function init() {
  const entries = loadEntries();
  document.getElementById('app').textContent = `${entries.length} entries saved.`;
}

init();
