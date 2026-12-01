// A short vibration for finger feedback. Works on Android; iPhone browsers ignore it.
export function buzz(pattern = 12) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}
