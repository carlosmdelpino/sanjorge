const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const AdmZip = require('adm-zip');
const { DOMParser } = require('@xmldom/xmldom');
const { createProposal } = require('../src/proposal');

const template = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'Macrotunel reforzado ovalado español con todo.docx'));
const inputs = { length: 34, spacing: 2, tunnels: 16.5, plots: 4, width: 9,
  components: [true, false, false, false, true, false, false, false, false, false, false, false, false] };
const summary = { area: 20196, total: 1150, components: [1000, 0, 0, 0, 150, 0, 0, 0, 0, 0, 0, 0, 0] };
const project = { name: 'Proyecto & prueba', clientName: 'Cliente <prueba>' };

test('creates a project-specific draft and preserves template images', () => {
  const zip = new AdmZip(createProposal(template, project, { version: 3, inputs, summary }));
  const xml = zip.readAsText('word/document.xml');
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const text = doc.documentElement.textContent;
  assert.match(text, /BORRADOR DE PROPUESTA/);
  assert.match(text, /Proyecto: Proyecto & prueba/);
  assert.match(text, /Cliente: Cliente <prueba>/);
  assert.match(text, /Versión de cotización: 3/);
  assert.match(text, /20\.196 m²/);
  assert.match(text, /1150,00/);
  assert.match(text, /Plástico: 150,00/);
  assert.doesNotMatch(text, /Cuerda: 0,00/);
  assert.doesNotMatch(text, /El proyecto diseñado por Técnicas Sanjorge consiste en XX/);
  assert.ok(zip.getEntry('word/media/image10.png'));
});

test('rejects versions without enough saved inputs', () => {
  assert.throws(() => createProposal(template, project, { version: 1, inputs: {}, summary }), /datos necesarios/);
});
