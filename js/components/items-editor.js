import { cloneTemplate, delegate } from '../utils/dom.js';
import { createRow } from '../core/store.js';

export function createItemsEditor({ container, rows, hidePrices, onChange }) {
  container.innerHTML = '';
  const tpl = cloneTemplate('tpl-items-editor');
  if (hidePrices) tpl.classList.add('items--no-price');
  container.appendChild(tpl);
  const rowsHost = tpl.querySelector('[data-items-rows]');
  const addBtn = tpl.querySelector('[data-items-add]');

  function syncRows() {
    rowsHost.innerHTML = '';
    rows.forEach((row, index) => {
      const rowEl = cloneTemplate('tpl-items-row');
      rowEl.querySelector('[data-row-title]').textContent = `Позиція ${index + 1}`;
      rowEl.querySelector('[data-cell="n"]').value = row.n ?? '';
      rowEl.querySelector('[data-cell="u"]').value = row.u ?? '';
      rowEl.querySelector('[data-cell="q"]').value = row.q ?? '';
      rowEl.querySelector('[data-cell="p"]').value = row.p ?? '';
      rowEl.dataset.rowIndex = String(index);
      rowsHost.appendChild(rowEl);
    });
  }

  delegate(rowsHost, 'input', '[data-cell]', (event, input) => {
    const rowEl = input.closest('[data-items-row]');
    rows[Number(rowEl.dataset.rowIndex)][input.dataset.cell] = input.value;
    onChange(rows);
  });

  delegate(rowsHost, 'click', '[data-row-remove]', (event, button) => {
    const rowEl = button.closest('[data-items-row]');
    rows.splice(Number(rowEl.dataset.rowIndex), 1);
    if (!rows.length) rows.push(createRow());
    syncRows();
    onChange(rows);
  });

  addBtn.addEventListener('click', () => {
    rows.push(createRow());
    syncRows();
    onChange(rows);
  });

  syncRows();
  return { update(nextRows) { rows = nextRows; syncRows(); } };
}