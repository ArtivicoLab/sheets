export function saveFlag(name) {
  localStorage.setItem(`activity_flag_${name}`, '1');
}
