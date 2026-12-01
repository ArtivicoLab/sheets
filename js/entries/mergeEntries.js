export function mergeEntries(existing, incoming) {
  const ids = new Set(existing.map((e) => e.id));
  const valid = (e) => e && e.id && e.date && (Array.isArray(e.taps) || Array.isArray(e.codes));
  return [...existing, ...incoming.filter((e) => valid(e) && !ids.has(e.id))];
}
