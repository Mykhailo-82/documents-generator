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

export const act = {
  id: 'act',
  name: 'Акт виконаних робіт',
  description: 'Надані послуги або виконані роботи',
  icon: 'fa-file-signature',
  prefix: 'АКТ',
  fields: [
    numberField, dateField, baseField,
    ...partyFields('a', 'Виконавець'),
    ...partyFields('b', 'Замовник'),
    { heading: 'Позиції' },
    itemsField, vatField,
  ],
  render() {
    const intro = `<p>Ми, що нижче підписалися: Виконавець — ${partyDescription('a')}, в особі ${signer('a')}, з одного боку, та Замовник — ${partyDescription('b')}, в особі ${signer('b')}, з іншого боку, склали цей акт про те, що Виконавець виконав, а Замовник прийняв такі роботи (послуги):</p>`;
    return [
      documentHeader('АКТ', 'здачі-приймання робіт (надання послуг)'),
      baseParagraph(), intro, itemsTable(), totalsBlock(),
      '<p>Сторони претензій одна до одної не мають.</p>',
      signaturePair(
        `<div class="signature__col"><b>Виконавець</b><div>${escapeHtml(store.getValue('aN'))}</div><div class="signature__who">${signer('a')}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`,
        `<div class="signature__col"><b>Замовник</b><div>${escapeHtml(store.getValue('bN'))}</div><div class="signature__who">${signer('b')}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`
      ),
    ].join('');
  },
};