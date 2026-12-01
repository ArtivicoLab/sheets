// Install the offline worker and hand it every file this page loaded, so the app opens with no signal.
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker
    .register('sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then((registration) => {
      const urls = [location.pathname, ...performance.getEntriesByType('resource').map((r) => r.name)]
        .filter((url) => url.startsWith('/') || url.startsWith(location.origin));
      registration.active.postMessage({ type: 'cache', urls });
    })
    .catch(() => {});
}
