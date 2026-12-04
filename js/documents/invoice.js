import {
  numberField, dateField, baseField, vatField, itemsField, validUntilField, partyFields,
} from './shared-fields.js';
import {
  documentHeader, baseParagraph, itemsTable, totalsBlock,
  singleSignature, partyDescription,
} from '../render/blocks.js';
import { store } from '../core/store.js';
import { formatDate } from '../utils/format.js';

export const invoice = {
  id: 'invoice',
  name: 'Рахунок-фактура',
  description: 'Рахунок на оплату товарів чи послуг',
  icon: 'fa-file-invoice-dollar',
  prefix: 'РФ',
  fields: [
    numberField, dateField, baseField, validUntilField,
    ...partyFields('a', 'Постачальник'),
    ...partyFields('b', 'Покупець'),
    { heading: 'Позиції' },
    itemsField, vatField,
  ],
  render() {
    return [
      documentHeader('РАХУНОК-ФАКТУРА', `від ${formatDate(store.getValue('date'))}`),
      `<p class="ni"><b>Постачальник:</b> ${partyDescription('a')}</p>`,
      `<p class="ni"><b>Покупець:</b> ${partyDescription('b')}</p>`,
      baseParagraph(), itemsTable(), totalsBlock(),
      `<p>Рахунок дійсний до ${formatDate(store.getValue('until'))}.</p>`,
      singleSignature({ title: 'Виписав', signer: store.getValue('aS') }),
    ].join('');
  },
};