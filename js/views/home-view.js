import { documentRegistry } from '../documents/registry.js';
import { cloneTemplate } from '../utils/dom.js';

export function initHomeView({ gridHost, onSelect }) {
  gridHost.innerHTML = '';
  documentRegistry.getAll().forEach((doc) => {
    const tile = cloneTemplate('tpl-tile');
    tile.dataset.docId = doc.id;
    tile.querySelector('[data-tile-icon]').className = `fa-solid ${doc.icon}`;
    tile.querySelector('[data-tile-title]').textContent = doc.name;
    tile.querySelector('[data-tile-desc]').textContent = doc.description;
    gridHost.appendChild(tile);
  });

  gridHost.addEventListener('click', (event) => {
    const tile = event.target.closest('[data-doc-id]');
    if (tile) onSelect(tile.dataset.docId);
  });
}