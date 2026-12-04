const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => MAP[ch]);
export const escapeMultiline = (value) => escapeHtml(value).replace(/\n/g, '<br>');