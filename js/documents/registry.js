import { act } from './act.js';
import { invoice } from './invoice.js';
import { waybill } from './waybill.js';
import { transferAct } from './transfer-act.js';
import { powerOfAttorney } from './power-of-attorney.js';
import { guaranteeLetter } from './guarantee-letter.js';

const DOCUMENTS = {
  [act.id]: act,
  [invoice.id]: invoice,
  [waybill.id]: waybill,
  [transferAct.id]: transferAct,
  [powerOfAttorney.id]: powerOfAttorney,
  [guaranteeLetter.id]: guaranteeLetter,
};

export const documentRegistry = {
  getAll() { return Object.values(DOCUMENTS); },
  get(id) { const doc = DOCUMENTS[id]; if (!doc) throw new Error(`Unknown document: ${id}`); return doc; },
  has(id) { return id in DOCUMENTS; },
};