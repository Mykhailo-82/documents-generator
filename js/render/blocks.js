import { escapeHtml, escapeMultiline } from '../utils/escape-html.js';
import { formatDate, formatMoney } from '../utils/format.js';
import { amountInWords } from '../utils/amount-in-words.js';
import { store } from '../core/store.js';

const v = (key) => escapeHtml(store.getValue(key));

export function partyDescription(prefix) {
  const parts = [v(`${prefix}N`)];
  if (store.getValue(`${prefix}C`)) parts.push(`код ЄДРПОУ ${v(`${prefix}C`)}`);
  if (store.getValue(`${prefix}A`)) parts.push(v(`${prefix}A`));
  if (store.getValue(`${prefix}I`)) parts.push(`IBAN ${v(`${prefix}I`)}`);
  return parts.join(', ');
}

export function documentHeader(title, subtitle = '') {
  return [
    `<h1>${escapeHtml(title)} № ${v('num')}</h1>`,
    subtitle ? `<p class="c">${escapeHtml(subtitle)}</p>` : '',
    `<p class="dl"><span>м. ____________</span><span>${formatDate(store.getValue('date'))}</span></p>`,
  ].join('');
}

export function baseParagraph() {
  const base = store.getValue('base');
  return base ? `<p class="ni">Підстава: ${escapeHtml(base)}</p>` : '';
}

export function itemsTable({ hidePrices = false } = {}) {
  const head = hidePrices
    ? '<tr><th>№</th><th>Найменування</th><th>Од.</th><th>К-сть</th></tr>'
    : '<tr><th>№</th><th>Найменування</th><th>Од.</th><th>К-сть</th><th>Ціна, грн</th><th>Сума, грн</th></tr>';
  const rows = store.rows.map((row, i) => {
    const qty = Number(row.q) || 0;
    const price = Number(row.p) || 0;
    const sum = qty * price;
    return hidePrices
      ? `<tr><td class="c">${i + 1}</td><td>${escapeHtml(row.n)}</td><td class="c">${escapeHtml(row.u)}</td><td class="r">${escapeHtml(row.q)}</td></tr>`
      : `<tr><td class="c">${i + 1}</td><td>${escapeHtml(row.n)}</td><td class="c">${escapeHtml(row.u)}</td><td class="r">${escapeHtml(row.q)}</td><td class="r">${formatMoney(price)}</td><td class="r">${formatMoney(sum)}</td></tr>`;
  }).join('');
  const cols = hidePrices
    ? '<colgroup><col style="width:7%"><col><col style="width:11%"><col style="width:14%"></colgroup>'
    : '<colgroup><col style="width:7%"><col><col style="width:10%"><col style="width:12%"><col style="width:16%"><col style="width:16%"></colgroup>';
  return `<table class="document__table">${cols}${head}${rows}</table>`;
}

export function totalsBlock() {
  const vatMode = store.getValue('vat');
  const { subtotal, vat, total } = store.calculateTotals(vatMode);
  const vatLabel = vatMode === 'ПДВ 20%' ? 'ПДВ 20%:' : 'ПДВ:';
  const vatValue = vatMode === 'ПДВ 20%' ? `${formatMoney(vat)} грн` : 'без ПДВ';
  return [
    '<table class="document__totals">',
    `<tr><td>Разом:</td><td>${formatMoney(subtotal)} грн</td></tr>`,
    `<tr><td>${vatLabel}</td><td>${vatValue}</td></tr>`,
    `<tr><td>Всього до сплати:</td><td>${formatMoney(total)} грн</td></tr>`,
    '</table>',
    `<p class="ni">Сума прописом: ${amountInWords(total)}</p>`,
  ].join('');
}

function signatureCell(role, title, signer) {
  return [
    '<div class="signature__col">',
    role ? `<b>${escapeHtml(role)}</b>` : '',
    `<div>${escapeHtml(title)}</div>`,
    `<div class="signature__who">${escapeHtml(signer || '')}</div>`,
    '<div class="signature__line"></div>',
    '<small class="signature__caption">підпис, М.П.</small>',
    '</div>',
  ].join('');
}

export function signaturePair(left, right) {
  return `<div class="signature">${left}${right}</div>`;
}

export function singleSignature({ role = '', title, signer }) {
  return signaturePair(signatureCell(role, title, signer), '<div></div>');
}

export function noteParagraph(text) {
  return text ? `<p>Примітки: ${escapeMultiline(text)}</p>` : '';
}