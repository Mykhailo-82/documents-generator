export const numberField = { key: 'num', label: 'Номер' };
export const dateField = { key: 'date', label: 'Дата', type: 'date' };
export const baseField = { key: 'base', label: 'Підстава (договір)', full: true, placeholder: 'Договір № __ від __' };
export const vatField = { key: 'vat', label: 'ПДВ', type: 'select', options: ['Без ПДВ', 'ПДВ 20%'] };
export const itemsField = { type: 'items' };
export const validUntilField = { key: 'until', label: 'Дійсний до', type: 'date' };

export const partyFields = (prefix, label) => [
  { heading: label },
  { key: `${prefix}N`, label: 'Назва', full: true },
  { key: `${prefix}C`, label: 'Код ЄДРПОУ', inputmode: 'numeric' },
  { key: `${prefix}I`, label: 'IBAN' },
  { key: `${prefix}A`, label: 'Адреса', full: true },
  { key: `${prefix}S`, label: 'Підписант (посада, ПІБ)', full: true },
];