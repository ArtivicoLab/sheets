import { makeId } from '../lib/makeId.js';
import { toDraft } from './toDraft.js';

export function newDraft(date) {
  return toDraft({ id: makeId(), date, location: '', codes: [], odometer: '', miles: null });
}
