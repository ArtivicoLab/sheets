// True when the app was opened from the home screen (installed), not in a browser tab.
export function isInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
