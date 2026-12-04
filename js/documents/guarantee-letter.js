import { numberField, dateField, partyFields } from './shared-fields.js';
import { signaturePair, partyDescription } from '../render/blocks.js';
import { store } from '../core/store.js';
import { escapeHtml, escapeMultiline } from '../utils/escape-html.js';
import { formatDate } from '../utils/format.js';

export const guaranteeLetter = {
  id: 'guarantee-letter',
  name: 'Гарантійний лист',
  description: 'Письмове зобов’язання перед контрагентом',
  icon: 'fa-shield-halved',
  prefix: 'ГЛ',
  fields: [
    numberField, dateField,
    { key: 'to', label: 'Кому (адресат)', full: true },
    ...partyFields('a', 'Від кого'),
    { heading: 'Зміст' },
    { key: 'sub', label: 'Що гарантуємо', type: 'textarea', full: true },
    { key: 'dl', label: 'Строк виконання', type: 'date' },
  ],
  render() {
    const signer = escapeHtml(store.getValue('aS'));
    const recipient = escapeHtml(store.getValue('to'));
    const subject = escapeMultiline(store.getValue('sub'));
    const deadline = formatDate(store.getValue('dl'));
    return [
      `<div class="to">Кому: ${recipient}</div>`,
      `<h1>ГАРАНТІЙНИЙ ЛИСТ № ${escapeHtml(store.getValue('num'))}</h1>`,
      `<p class="c">від ${formatDate(store.getValue('date'))}</p>`,
      `<p>${partyDescription('a')} цим листом гарантує: ${subject}.</p>`,
      `<p>Строк виконання: до ${deadline}.</p>`,
      signaturePair(
        `<div class="signature__col"><div>${escapeHtml(store.getValue('aN'))}</div><div class="signature__who">${signer}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`,
        '<div></div>',
      ),
    ].join('');
  },
};