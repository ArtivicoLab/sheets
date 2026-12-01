export function deleteEntry(entries, id) {
  return entries.filter((e) => e.id !== id);
}
