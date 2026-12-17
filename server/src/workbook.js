const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const AdmZip = require('adm-zip');
const { DOMParser, XMLSerializer } = require('@xmldom/xmldom');

const execFileAsync = promisify(execFile);
const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const sheetPath = 'xl/worksheets/sheet1.xml';

function parse(zip, name) {
  const xml = zip.readAsText(name);
  if (!xml) throw new Error(`Falta ${name} en el Excel`);
  return new DOMParser({ onError(level, message) {
    if (level !== 'warning') throw new Error(message);
  } }).parseFromString(xml, 'application/xml');
}

function cells(document) {
  return new Map(Array.from(document.getElementsByTagNameNS(NS, 'c')).map((cell) => [cell.getAttribute('r'), cell]));
}

function setValue(document, cell, value) {
  if (!cell || cell.getElementsByTagNameNS(NS, 'f').length) throw new Error('Celda de entrada incorrecta');
  while (cell.firstChild) cell.removeChild(cell.firstChild);
  if (typeof value === 'string') {
    cell.setAttribute('t', 'inlineStr');
    const inline = document.createElementNS(NS, 'is');
    const text = document.createElementNS(NS, 't');
    text.appendChild(document.createTextNode(value));
    inline.appendChild(text);
    cell.appendChild(inline);
  } else {
    cell.removeAttribute('t');
    const node = document.createElementNS(NS, 'v');
    node.appendChild(document.createTextNode(String(value)));
    cell.appendChild(node);
  }
}

function prepareWorkbook(template, inputs, clientName) {
  const zip = new AdmZip(template);
  const doc = parse(zip, sheetPath);
  const byCell = cells(doc);
  const values = {
    D2: inputs.margin, D3: inputs.length, D4: inputs.spacing, D5: inputs.tunnels,
    D6: inputs.plots, D7: inputs.width, D9: inputs.materialArea,
    B38: `NOMBRE CLIENTE: ${clientName}`,
  };
  inputs.components.forEach((value, i) => { values[`E${i + 22}`] = value ? 'SÍ' : 'NO'; });
  for (const [address, value] of Object.entries(values)) setValue(doc, byCell.get(address), value);
  zip.updateFile(sheetPath, Buffer.from(new XMLSerializer().serializeToString(doc)));

  for (const entry of zip.getEntries()) {
    if (!/^xl\/worksheets\/sheet\d+\.xml$/.test(entry.entryName)) continue;
    const sheet = parse(zip, entry.entryName);
    for (const cell of cells(sheet).values()) {
      if (!cell.getElementsByTagNameNS(NS, 'f').length) continue;
      const cached = cell.getElementsByTagNameNS(NS, 'v')[0];
      if (cached) cell.removeChild(cached);
    }
    zip.updateFile(entry.entryName, Buffer.from(new XMLSerializer().serializeToString(sheet)));
  }

  const workbook = parse(zip, 'xl/workbook.xml');
  const calc = workbook.getElementsByTagNameNS(NS, 'calcPr')[0];
  if (!calc) throw new Error('La plantilla no contiene configuración de cálculo');
  calc.setAttribute('calcMode', 'auto');
  calc.setAttribute('fullCalcOnLoad', '1');
  calc.setAttribute('forceFullCalc', '1');
  zip.updateFile('xl/workbook.xml', Buffer.from(new XMLSerializer().serializeToString(workbook)));
  return zip.toBuffer();
}

function numberAt(byCell, address) {
  const cell = byCell.get(address);
  if (!cell || cell.getAttribute('t') === 'e') throw new Error(`Error de cálculo en ${address}`);
  const value = cell.getElementsByTagNameNS(NS, 'v')[0]?.textContent;
  if (value == null || value === '' || !Number.isFinite(Number(value))) {
    throw new Error(`Resultado no numérico en ${address}`);
  }
  return Number(value);
}

async function calculateWorkbook(template, inputs, clientName) {
  const original = prepareWorkbook(template, inputs, clientName);
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'sanjorge-'));
  try {
    const inputDir = path.join(directory, 'input');
    const outputDir = path.join(directory, 'output');
    await fs.mkdir(inputDir);
    await fs.mkdir(outputDir);
    await fs.writeFile(path.join(inputDir, 'quote.xlsx'), original);
    await execFileAsync('libreoffice', [
      `-env:UserInstallation=file://${path.join(directory, 'profile')}`,
      '--headless', '--convert-to', 'xlsx', '--outdir', outputDir, path.join(inputDir, 'quote.xlsx'),
    ], { timeout: 60000, maxBuffer: 1024 * 1024 });
    const calculated = new AdmZip(await fs.readFile(path.join(outputDir, 'quote.xlsx')));
    for (const entry of calculated.getEntries()) {
      if (!/^xl\/worksheets\/sheet\d+\.xml$/.test(entry.entryName)) continue;
      for (const [address, cell] of cells(parse(calculated, entry.entryName))) {
        if (cell.getAttribute('t') === 'e') {
          throw new Error(`Error de cálculo en ${entry.entryName}:${address}`);
        }
      }
    }
    const resultCells = cells(parse(calculated, sheetPath));
    const summary = {
      area: numberAt(resultCells, 'D8'),
      total: numberAt(resultCells, 'D35'),
      components: Array.from({ length: 13 }, (_, i) => numberAt(resultCells, `D${i + 22}`)),
    };
    // Keep the original workbook's drawings, validations and formulas; Excel recalculates on open.
    return { workbook: original, summary };
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
}

module.exports = { prepareWorkbook, calculateWorkbook };
