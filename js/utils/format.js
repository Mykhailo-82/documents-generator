const MONTHS = [
  'січня','лютого','березня','квітня','травня','червня',
  'липня','серпня','вересня','жовтня','листопада','грудня',
];

export function formatDate(isoDate) {
  if (!isoDate) return '«___» ____________ 20__ р.';
  const [year, month, day] = isoDate.split('-');
  return `«${day}» ${MONTHS[Number(month) - 1]} ${year} р.`;
}

export function formatMoney(value) {
  return Number(value || 0).toLocaleString('uk-UA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function padNumber(value, length = 3) {
  return String(value).padStart(length, '0');
}

export function todayIso() {
  const d = new Date();
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d - tz).toISOString().slice(0, 10);
}