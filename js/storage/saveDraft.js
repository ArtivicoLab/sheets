const KEY = 'activity_draft';

export function saveDraft(draft) {
  localStorage.setItem(KEY, JSON.stringify(draft));
}
