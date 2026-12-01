// Live clock with seconds, e.g. "4:42:15 PM".
export function formatClock(date = new Date()) {
  const h = date.getHours();
  const pad = (n) => String(n).padStart(2, '0');
  return `${h % 12 || 12}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${h < 12 ? 'AM' : 'PM'}`;
}
