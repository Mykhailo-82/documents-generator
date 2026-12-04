import { paginateDocument } from '../render/paginator.js';
import { createViewerToolbar } from '../components/viewer-toolbar.js';
import { cloneTemplate } from '../utils/dom.js';

export function createDocumentView({ toolbarHost, sheetListHost, onPrint, onPdf }) {
  const toolbar = createViewerToolbar({
    host: toolbarHost,
    sheetList: sheetListHost,
    onPrint,
    onPdf,
  });

  function renderPages(pages) {
    sheetListHost.innerHTML = '';
    pages.forEach((html, index) => {
      const sheet = cloneTemplate('tpl-sheet');
      sheet.querySelector('.sheet__content').innerHTML = html;
      if (pages.length > 1) {
        sheet.querySelector('.sheet__page-number').textContent = `${index + 1} / ${pages.length}`;
      }
      sheetListHost.appendChild(sheet);
    });
  }

  return {
    render(doc, title) {
      const pages = paginateDocument(doc.render());
      renderPages(pages);
      toolbar.setTitle(title);
      toolbar.fitWidth();
      toolbar.updatePageIndicator();
    },
  };
}