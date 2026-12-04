const NAMESPACE = 'gen';
export const storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(`${NAMESPACE}.${key}`)); }
    catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(`${NAMESPACE}.${key}`, JSON.stringify(value)); }
    catch { }
  },
  getMyRequisites() { return this.get('me') || {}; },
  saveMyRequisites(values) { this.set('me', values); },
  getNextDocumentNumber(docId) { return (this.get(`n.${docId}`) || 0) + 1; },
  saveDocumentNumber(docId, num) { this.set(`n.${docId}`, num); },
};