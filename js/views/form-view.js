import { cloneTemplate } from '../utils/dom.js';
import { store } from '../core/store.js';

function buildTextField(field, value, onChange) {
  const tplId = field.type === 'textarea' ? 'tpl-field-textarea' : 'tpl-field-text';
  const node = cloneTemplate(tplId);
  node.querySelector('[data-label]').textContent = field.label;
  if (field.full && tplId === 'tpl-field-text') node.classList.add('field--full');
  const input = node.querySelector('[data-input]');
  input.value = value ?? '';
  if (input instanceof HTMLInputElement) input.type = field.type || 'text';
  if (field.inputmode) input.inputMode = field.inputmode;
  if (field.placeholder) input.placeholder = field.placeholder;
  input.addEventListener('input', () => onChange(input.value));
  return node;
}

function buildSelectField(field, value, onChange) {
  const node = cloneTemplate('tpl-field-select');
  node.querySelector('[data-label]').textContent = field.label;
  const select = node.querySelector('[data-input]');
  field.options.forEach((option) => {
    const opt = document.createElement('option');
    opt.value = option;
    opt.textContent = option;
    opt.selected = option === value;
    select.appendChild(opt);
  });
  select.addEventListener('change', () => onChange(select.value));
  return node;
}

export function createFormView({ titleHost, fieldsHost }) {
  let currentDoc = null;

  function renderItems() {
    const wrapper = document.createElement('div');
    wrapper.className = 'items-host';
    fieldsHost.appendChild(wrapper);

    const editorTpl = cloneTemplate('tpl-items-editor');
    if (currentDoc.hidePrices) editorTpl.classList.add('items--no-price');
    wrapper.appendChild(editorTpl);

    const rowsHost = editorTpl.querySelector('[data-items-rows]');

    const renderRows = () => {
      rowsHost.innerHTML = '';
      store.rows.forEach((row, index) => {
        const rowEl = cloneTemplate('tpl-items-row');
        rowEl.querySelector('[data-row-title]').textContent = `Позиція ${index + 1}`;
        rowEl.querySelector('[data-cell="n"]').value = row.n ?? '';
        rowEl.querySelector('[data-cell="u"]').value = row.u ?? '';
        rowEl.querySelector('[data-cell="q"]').value = row.q ?? '';
        rowEl.querySelector('[data-cell="p"]').value = row.p ?? '';
        rowEl.dataset.rowIndex = String(index);
        rowsHost.appendChild(rowEl);
      });
    };

    rowsHost.addEventListener('input', (event) => {
      const input = event.target.closest('[data-cell]');
      if (!input) return;
      const rowEl = input.closest('[data-items-row]');
      store.updateRowCell(Number(rowEl.dataset.rowIndex), input.dataset.cell, input.value);
    });

    rowsHost.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-row-remove]');
      if (!btn) return;
      store.removeRow(Number(btn.closest('[data-items-row]').dataset.rowIndex));
      renderRows();
    });

    editorTpl.querySelector('[data-items-add]').addEventListener('click', () => {
      store.addRow();
      renderRows();
    });

    renderRows();
  }

  function render() {
    fieldsHost.innerHTML = '';
    currentDoc.fields.forEach((field) => {
      if (field.heading) {
        const heading = cloneTemplate('tpl-section-heading');
        heading.textContent = field.heading;
        fieldsHost.appendChild(heading);
        return;
      }
      if (field.type === 'items') {
        renderItems();
        return;
      }
      const value = store.getValue(field.key);
      const setValue = (v) => store.setValue(field.key, v);
      if (field.type === 'select') {
        fieldsHost.appendChild(buildSelectField(field, value, setValue));
      } else {
        fieldsHost.appendChild(buildTextField(field, value, setValue));
      }
    });
  }

  return {
    open(doc) {
      currentDoc = doc;
      titleHost.textContent = doc.name;
      render();
    },
  };
}