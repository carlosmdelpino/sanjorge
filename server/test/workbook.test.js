const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const AdmZip = require('adm-zip');
const { DOMParser } = require('@xmldom/xmldom');
const { prepareWorkbook } = require('../src/workbook');

const template = fs.readFileSync(path.join(__dirname, '..', '..', 'docs', 'tablaMacrotunel.xlsx'));
const input = { length: 40, spacing: 2, tunnels: 16.5, plots: 4, width: 9, margin: 0.3,
  materialArea: 20800, components: [true, true, true, true, true, true, false, false, false, false, false, true, true] };
const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';

test('prepares inputs while preserving formulas and drawing files', () => {
  const zip = new AdmZip(prepareWorkbook(template, input, 'Prueba & Cliente'));
  const sheet = new DOMParser().parseFromString(zip.readAsText('xl/worksheets/sheet1.xml'), 'application/xml');
  const byCell = new Map(Array.from(sheet.getElementsByTagNameNS(NS, 'c')).map((c) => [c.getAttribute('r'), c]));
  assert.equal(byCell.get('D3').getElementsByTagNameNS(NS, 'v')[0].textContent, '40');
  assert.equal(byCell.get('B38').textContent, 'NOMBRE CLIENTE: Prueba & Cliente');
  assert.equal(byCell.get('E22').textContent, 'SÍ');
  assert.equal(byCell.get('E28').textContent, 'NO');
  assert.equal(byCell.get('D35').getElementsByTagNameNS(NS, 'f')[0].textContent, 'SUM(D22:D34)');
  assert.equal(byCell.get('D35').getElementsByTagNameNS(NS, 'v').length, 0);
  assert.ok(zip.getEntry('xl/drawings/drawing1.xml'));
});
