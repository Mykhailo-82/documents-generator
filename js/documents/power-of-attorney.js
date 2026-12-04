import {
  numberField, dateField, validUntilField, partyFields,
} from './shared-fields.js';
import { signaturePair, partyDescription } from '../render/blocks.js';
import { store } from '../core/store.js';
import { escapeHtml, escapeMultiline } from '../utils/escape-html.js';
import { formatDate } from '../utils/format.js';

export const powerOfAttorney = {
  id: 'power-of-attorney',
  name: 'Довіреність',
  description: 'Повноваження для представника',
  icon: 'fa-user-check',
  prefix: 'Д',
  fields: [
    numberField, dateField, validUntilField,
    ...partyFields('a', 'Організація, що видає довіреність'),
    { heading: 'Довірена особа' },
    { key: 'pn', label: 'ПІБ', full: true },
    { key: 'pd', label: 'Паспорт або ID (серія, номер, ким і коли виданий)', full: true },
    { key: 'pw', label: 'Повноваження', type: 'textarea', full: true },
  ],
  render() {
    const signer = escapeHtml(store.getValue('aS'));
    const person = escapeHtml(store.getValue('pn'));
    const passport = escapeHtml(store.getValue('pd'));
    const powers = escapeMultiline(store.getValue('pw'));
    return [
      `<h1>ДОВІРЕНІСТЬ № ${escapeHtml(store.getValue('num'))}</h1>`,
      `<p class="c">${formatDate(store.getValue('date'))}</p>`,
      `<p>${partyDescription('a')}, в особі ${signer}, цією довіреністю уповноважує ${person}, ${passport}, на здійснення від імені організації таких дій: ${powers}.</p>`,
      `<p>Довіреність дійсна до ${formatDate(store.getValue('until'))}.</p>`,
      `<p>Підпис довіреної особи ______________ ${person} засвідчую.</p>`,
      signaturePair(
        `<div class="signature__col"><div>${escapeHtml(store.getValue('aN'))}</div><div class="signature__who">${signer}</div><div class="signature__line"></div><small class="signature__caption">підпис, М.П.</small></div>`,
        '<div></div>',
      ),
    ].join('');
  },
};