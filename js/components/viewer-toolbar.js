import { cloneTemplate, setText } from '../utils/dom.js';
import { store } from '../core/store.js';
import { PAGE_DIMENSIONS } from '../render/paginator.js';

const ZOOM_STEPS = [0.25, 0.5, 0.75, 0.9, 1, 1.25, 1.5, 2, 3];

export function createViewerToolbar({ host, sheetList, onPrint, onPdf }) {
  host.innerHTML = '';
  const toolbar = cloneTemplate('tpl-toolbar');
  host.appendChild(toolbar);

  const titleEl = toolbar.querySelector('[data-toolbar-title]');
  const zoomEl = toolbar.querySelector('[data-toolbar-zoom]');
  const pageEl = toolbar.querySelector('[data-toolbar-page]');

  const applyZoom = (zoom, mode = '') => {
    store.zoom = Math.min(3, Math.max(0.25, zoom));
    store.fitMode = mode;
    sheetList.style.setProperty('--sheet-zoom', store.zoom);
    setText(zoomEl, `${Math.round(store.zoom * 100)}%`);
    updatePageIndicator();
  };

  const fitWidth = () => {
    const available = window.innerWidth - (window.innerWidth < 700 ? 16 : 48);
    applyZoom(Math.min(available / (PAGE_DIMENSIONS.widthMm * PAGE_DIMENSIONS.pxPerMm), 1.5), 'width');
  };

  const fitPage = () => {
    const availableWidth = window.innerWidth - (window.innerWidth < 700 ? 16 : 48);
    const availableHeight = window.innerHeight - 52 - 32;
    const zoom = Math.min(
      availableWidth / (PAGE_DIMENSIONS.widthMm * PAGE_DIMENSIONS.pxPerMm),
      availableHeight / (PAGE_DIMENSIONS.heightMm * PAGE_DIMENSIONS.pxPerMm),
    );
    applyZoom(zoom, 'page');
  };

  const updatePageIndicator = () => {
    const sheets = [...sheetList.querySelectorAll('.sheet')];
    let active = 0;
    sheets.forEach((sheet, i) => {
      if (sheet.getBoundingClientRect().top <= window.innerHeight * 0.4) active = i;
    });
    setText(pageEl, `${active + 1} / ${sheets.length || 1}`);
  };

  const actions = {
    back: () => {},
    'zoom-in': () => applyZoom(ZOOM_STEPS.find((z) => z > store.zoom + 0.01) || 3),
    'zoom-out': () => applyZoom([...ZOOM_STEPS].reverse().find((z) => z < store.zoom - 0.01) || 0.25),
    'fit-width': fitWidth,
    'fit-page': fitPage,
    print: () => onPrint?.(),
    pdf: () => onPdf?.(),
  };

  toolbar.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-toolbar]');
    if (!btn) return;
    const action = actions[btn.dataset.toolbar];
    if (action) action();
  });

  window.addEventListener('scroll', updatePageIndicator, { passive: true });
  window.addEventListener('resize', () => {
    if (store.fitMode) { store.fitMode === 'page' ? fitPage() : fitWidth(); }
  });
  window.addEventListener('wheel', (event) => {
    if (!event.ctrlKey) return;
    if (!document.querySelector('[data-screen="doc"].section--active')) return;
    event.preventDefault();
    applyZoom(store.zoom * (event.deltaY < 0 ? 1.1 : 1 / 1.1));
  }, { passive: false });

  return {
    setTitle(text) { setText(titleEl, text); },
    fitWidth,
    updatePageIndicator,
  };
}