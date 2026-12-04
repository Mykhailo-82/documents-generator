import { documentRegistry } from './documents/registry.js';
import { store } from './core/store.js';
import { storage } from './core/storage.js';
import { router } from './core/router.js';
import { $ } from './utils/dom.js';
import { padNumber, todayIso } from './utils/format.js';
import { initHomeView } from './views/home-view.js';
import { createFormView } from './views/form-view.js';
import { createDocumentView } from './views/document-view.js';
import { initStepper } from './components/stepper.js';
import { showToast } from './components/toast.js';
import { printDocument } from './services/print.js';
import { exportToPdf } from './services/pdf-exporter.js';

const state = { activeDoc: null };

const formView = createFormView({
  titleHost: $('[data-form-title]'),
  fieldsHost: $('[data-form-fields]'),
});

const documentView = createDocumentView({
  toolbarHost: $('[data-toolbar]'),
  sheetListHost: $('[data-sheet-list]'),
  onPrint: () => state.activeDoc && printDocument(documentFilename()),
  onPdf: () => state.activeDoc && savePdf(),
});

function documentFilename() {
  return `${state.activeDoc.name} № ${store.getValue('num')}`.replace(/[\\/:*?"<>|]/g, '-');
}

function buildDefaults(doc) {
  const year = new Date().getFullYear();
  const next = storage.getNextDocumentNumber(doc.id);
  const number = `${doc.prefix}-${year}/${padNumber(next)}`;
  const requisites = storage.getMyRequisites();
  return { num: number, date: todayIso(), vat: 'Без ПДВ', ...requisites };
}

function openDocument(docId) {
  const doc = documentRegistry.get(docId);
  state.activeDoc = doc;
  store.reset(docId, buildDefaults(doc));
  formView.open(doc);
  router.navigate('form');
}

function collectRequisites() {
  const requisites = {};
  Object.keys(store.values).forEach((key) => {
    if (/^a[NCIAS]$/.test(key)) requisites[key] = store.values[key];
  });
  return requisites;
}

function generateDocument() {
  const doc = state.activeDoc;
  if (!doc) return;
  const nextNumber = storage.getNextDocumentNumber(doc.id);
  const currentNumber = store.getValue('num');
  const generatedNumber = `${doc.prefix}-${new Date().getFullYear()}/${padNumber(nextNumber)}`;
  if (currentNumber === generatedNumber) storage.saveDocumentNumber(doc.id, nextNumber);
  storage.saveMyRequisites(collectRequisites());
  documentView.render(doc, `${doc.name} № ${store.getValue('num')}`);
  router.navigate('doc');
}

async function savePdf() {
  const button = document.querySelector('[data-toolbar="pdf"]');
  const icon = button?.querySelector('i');
  if (button) button.disabled = true;
  if (icon) icon.className = 'fa-solid fa-spinner fa-spin';
  try {
    const sheets = [...document.querySelectorAll('[data-sheet-list] .sheet')];
    await exportToPdf({ filename: documentFilename(), sheets });
  } catch {
    showToast('Не вдалося створити PDF. Спробуйте кнопку «Друк».');
  } finally {
    if (button) button.disabled = false;
    if (icon) icon.className = 'fa-solid fa-file-pdf';
  }
}

initStepper($('[data-stepper]'));
initHomeView({ gridHost: $('[data-tile-grid]'), onSelect: openDocument });

document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]');
  if (!action) return;
  if (action.dataset.action === 'to-home') router.navigate('home');
  if (action.dataset.action === 'generate') generateDocument();
});

document.addEventListener('click', (event) => {
  const back = event.target.closest('[data-toolbar="back"]');
  if (back && state.activeDoc) {
    formView.open(state.activeDoc);
    router.navigate('form');
  }
});

router.onChange((screen) => {
  if (screen === 'doc' && state.activeDoc) {
    documentView.render(state.activeDoc, `${state.activeDoc.name} № ${store.getValue('num')}`);
  }
});