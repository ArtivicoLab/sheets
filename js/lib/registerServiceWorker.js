// Install the offline worker and hand it every file this page loaded, so the app opens with no signal.
// Updates: the phone checks for a new version on open and whenever the app comes back to the screen.
// When a new version has finished downloading and takes over, the page reloads once, so the new
// version shows on the first open instead of the next one. Everything is already saved, so nothing is lost.
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const hadVersion = Boolean(navigator.serviceWorker.controller);
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadVersion || reloaded) return;
    reloaded = true;
    location.reload();
  });
  navigator.serviceWorker
    .register('sw.js')
    .then((registration) => {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') registration.update().catch(() => {});
      });
      return navigator.serviceWorker.ready;
    })
    .then((registration) => {
      const urls = [location.pathname, ...performance.getEntriesByType('resource').map((r) => r.name)]
        .filter((url) => url.startsWith('/') || url.startsWith(location.origin));
      registration.active.postMessage({ type: 'cache', urls });
    })
    .catch(() => {});
}
