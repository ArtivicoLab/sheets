// Miles are tracked for the record only; they are not counted in pay.
export function mileTotalsText(t) {
  const lines = [`Load miles: ${t.load}. Driven (odometer): ${t.driven}.`];
  if (t.weekendLoad || t.weekendDriven) lines.push(`Weekend load miles: ${t.weekendLoad}. Weekend driven: ${t.weekendDriven}.`);
  return lines;
}
