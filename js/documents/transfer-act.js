import {
  numberField, dateField, baseField, itemsField, partyFields,
} from './shared-fields.js';
import {
  documentHeader, baseParagraph, itemsTable,
  signaturePair, partyDescription, noteParagraph,
} from '../render/blocks.js';
import { store } from '../core/store.js';
import { escapeHtml } from '../utils/escape-html.js';

const signer = (prefix) => escapeHtml(store.getValue(`${prefix}S`));

export const transferAct = {
  id: 'transfer-act',
  name: 'Акт приймання-передачі',
  description: 'Передача обладнання чи майна',
  icon: 'fa-handshake',
  prefix: 'АПП',
  hidePrices: true,
  fields: [
    numberField, dateField, baseField,
    ...partyFields('a', 'Передавач'),
    ...partyFields('b', 'Одержувач'),
    { heading: 'Майно' },
    itemsField,
    { key: 'note', label: 'Стан майна, примітки', type: 'textarea', full: true },
  ],
  render() {
    return [
      documentHeader('АКТ', 'приймання-передачі'),
      baseParagraph(),
      `<p>Передавач — ${partyDescription('a')}, в особі ${signer('a')}, передав, а Одержувач — ${partyDescription('b')}, в особі ${signer('b')}, прийняв таке майно:</p>`,
      itemsTable({ hidePrices: true }),
      noteParagraph(store.getValue('note')),
      '<p>Одержувач претензій щодо кількості та стану майна не має.</p>',
      signaturePair(
        `<div class="signature__col"><b>Передав</b><div>${escapeHtml(store.getValue('aN'))}</div><div class="signature__who">${signer('a')}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`,
        `<div class="signature__col"><b>Прийняв</b><div>${escapeHtml(store.getValue('bN'))}</div><div class="signature__who">${signer('b')}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`
      ),
    ].join('');
  },
};