import {
  numberField, dateField, baseField, vatField, itemsField, partyFields,
} from './shared-fields.js';
import {
  documentHeader, baseParagraph, itemsTable, totalsBlock,
  signaturePair, partyDescription,
} from '../render/blocks.js';
import { store } from '../core/store.js';
import { escapeHtml } from '../utils/escape-html.js';

const signer = (prefix) => escapeHtml(store.getValue(`${prefix}S`));

export const waybill = {
  id: 'waybill',
  name: 'Видаткова накладна',
  description: 'Відпуск товарів покупцю',
  icon: 'fa-file-invoice',
  prefix: 'ВН',
  fields: [
    numberField, dateField, baseField,
    ...partyFields('a', 'Постачальник'),
    ...partyFields('b', 'Одержувач'),
    { heading: 'Позиції' },
    itemsField, vatField,
  ],
  render() {
    return [
      documentHeader('ВИДАТКОВА НАКЛАДНА'),
      `<p class="ni"><b>Постачальник:</b> ${partyDescription('a')}</p>`,
      `<p class="ni"><b>Одержувач:</b> ${partyDescription('b')}</p>`,
      baseParagraph(), itemsTable(), totalsBlock(),
      signaturePair(
        `<div class="signature__col"><b>Відпустив</b><div>${escapeHtml(store.getValue('aN'))}</div><div class="signature__who">${signer('a')}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`,
        `<div class="signature__col"><b>Отримав</b><div>${escapeHtml(store.getValue('bN'))}</div><div class="signature__who">${signer('b')}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`
      ),
    ].join('');
  },
};