// One-time markers, like "confetti already shown on 2026-12-05". Returns true once set.
export function loadFlag(name) {
  return localStorage.getItem(`activity_flag_${name}`) === '1';
}
