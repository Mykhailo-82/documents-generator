export function createRow() {
  return { n: '', u: 'шт.', q: 1, p: 0 };
}

export const store = {
  currentDocId: null,
  values: {},
  rows: [],
  zoom: 1,
  fitMode: 'width',

  reset(docId, defaults = {}) {
    this.currentDocId = docId;
    this.values = { ...defaults };
    this.rows = [createRow()];
    this.zoom = 1;
    this.fitMode = 'width';
  },

  getValue(key) { return this.values[key] ?? ''; },
  setValue(key, value) { this.values[key] = value; },

  addRow() { this.rows.push(createRow()); },
  removeRow(index) {
    this.rows.splice(index, 1);
    if (!this.rows.length) this.rows.push(createRow());
  },
  updateRowCell(index, cell, value) {
    if (this.rows[index]) this.rows[index][cell] = value;
  },

  calculateTotals(vatMode) {
    const subtotal = this.rows.reduce(
      (sum, row) => sum + (Number(row.q) || 0) * (Number(row.p) || 0),
      0,
    );
    const vat = vatMode === 'ПДВ 20%' ? subtotal * 0.2 : 0;
    return { subtotal, vat, total: subtotal + vat };
  },
};