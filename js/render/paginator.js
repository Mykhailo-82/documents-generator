const PX_PER_MM = 96 / 25.4;
const PAGE_WIDTH_MM = 210;
const PAGE_HEIGHT_MM = 297;
const MARGIN_TOP_MM = 20;
const MARGIN_BOTTOM_MM = 20;

function createProbe(html) {
  const probe = document.createElement('div');
  probe.className = 'document';
  probe.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;width:170mm;display:flow-root';
  probe.innerHTML = html;
  document.body.appendChild(probe);
  return probe;
}

export function paginateDocument(html) {
  const probe = createProbe(html);
  const limitPx = (PAGE_HEIGHT_MM - MARGIN_TOP_MM - MARGIN_BOTTOM_MM) * PX_PER_MM;
  const pages = [];
  const sourceNodes = [...probe.children];
  probe.innerHTML = '';

  const fits = () => probe.offsetHeight <= limitPx;
  const flush = () => {
    if (probe.children.length) pages.push(probe.innerHTML);
    probe.innerHTML = '';
  };

  const placeTable = (table) => {
    const rows = [...table.rows];
    const header = rows.shift();
    const colgroup = table.querySelector('colgroup');
    const makeChunk = () => {
      const chunk = table.cloneNode(false);
      if (colgroup) chunk.appendChild(colgroup.cloneNode(true));
      if (header) chunk.appendChild(header.cloneNode(true));
      probe.appendChild(chunk);
      return chunk;
    };
    let chunk = makeChunk();
    for (const row of rows) {
      chunk.appendChild(row);
      if (fits()) continue;
      chunk.removeChild(row);
      if (chunk.rows.length === 1) probe.removeChild(chunk);
      flush();
      chunk = makeChunk();
      chunk.appendChild(row);
    }
  };

  for (const node of sourceNodes) {
    if (node.tagName === 'TABLE' && node.classList.contains('document__table')) {
      placeTable(node);
      continue;
    }
    probe.appendChild(node);
    if (!fits() && probe.children.length > 1) {
      probe.removeChild(node);
      flush();
      probe.appendChild(node);
    }
  }

  flush();
  probe.remove();
  return pages.length ? pages : [''];
}

export const PAGE_DIMENSIONS = {
  widthMm: PAGE_WIDTH_MM,
  heightMm: PAGE_HEIGHT_MM,
  pxPerMm: PX_PER_MM,
};