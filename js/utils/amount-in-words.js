const ONES = ['','один','два','три','чотири','п’ять','шість','сім','вісім','дев’ять'];
const ONES_FEM = ['','одна','дві'];
const TEENS = ['десять','одинадцять','дванадцять','тринадцять','чотирнадцять','п’ятнадцять','шістнадцять','сімнадцять','вісімнадцять','дев’ятнадцять'];
const TENS = ['','','двадцять','тридцять','сорок','п’ятдесят','шістдесят','сімдесят','вісімдесят','дев’яносто'];
const HUNDREDS = ['','сто','двісті','триста','чотириста','п’ятсот','шістсот','сімсот','вісімсот','дев’ятсот'];
const SCALES = [
  ['гривня','гривні','гривень', 1],
  ['тисяча','тисячі','тисяч', 1],
  ['мільйон','мільйони','мільйонів', 0],
  ['мільярд','мільярди','мільярдів', 0],
];
const KOPECKS = ['копійка','копійки','копійок'];

function pluralize(n, forms) {
  const mod100 = n % 100, mod10 = n % 10;
  if (mod100 > 10 && mod100 < 20) return forms[2];
  if (mod10 === 1) return forms[0];
  if (mod10 > 1 && mod10 < 5) return forms[1];
  return forms[2];
}

function tripletToWords(n, feminine) {
  const rest = n % 100, ones = rest % 10;
  const onesWord = rest >= 10 && rest < 20 ? '' : (feminine && ones < 3 ? ONES_FEM[ones] : ONES[ones]);
  const tensWord = rest < 10 ? '' : rest < 20 ? TEENS[rest - 10] : TENS[Math.floor(rest / 10)];
  return [HUNDREDS[Math.floor(n / 100)], tensWord, onesWord].filter(Boolean);
}

export function amountInWords(value) {
  const cents = Math.round(Number(value || 0) * 100);
  const hryvnia = Math.floor(cents / 100), kopecks = cents % 100;
  let remaining = hryvnia, scaleIndex = 0;
  const chunks = [];
  while (remaining > 0) {
    const chunk = remaining % 1000;
    if (chunk) {
      const words = tripletToWords(chunk, SCALES[scaleIndex][3]);
      if (scaleIndex > 0) words.push(pluralize(chunk, SCALES[scaleIndex]));
      chunks.unshift(words);
    }
    remaining = Math.floor(remaining / 1000);
    scaleIndex += 1;
  }
  const base = hryvnia ? chunks.flat().join(' ') : 'нуль';
  const capitalized = base.charAt(0).toUpperCase() + base.slice(1);
  const kopecksPadded = String(kopecks).padStart(2, '0');
  return `${capitalized} ${pluralize(hryvnia, SCALES[0])} ${kopecksPadded} ${pluralize(kopecks, KOPECKS)}`;
}