const AdmZip = require('adm-zip');
const { DOMParser, XMLSerializer } = require('@xmldom/xmldom');

const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const componentNames = [
  'Estructura: arco, pata, puntal y estaca', 'Pata pintada Magneli', 'Refuerzo lateral',
  'Refuerzo cenital', 'Plástico', 'Cuerda', 'Omega perimetral con reductor',
  'Omega perimetral sin reductor', 'Omega solo perfil', 'Puerta frontal con plástico',
  'Canal galvanizado desagüe', 'Accesorios', 'Doblado de arcos en destino',
];

function paragraph(doc, text, bold = false) {
  const p = doc.createElementNS(W, 'w:p');
  const run = doc.createElementNS(W, 'w:r');
  if (bold) {
    const properties = doc.createElementNS(W, 'w:rPr');
    properties.appendChild(doc.createElementNS(W, 'w:b'));
    run.appendChild(properties);
  }
  const content = doc.createElementNS(W, 'w:t');
  content.setAttribute('xml:space', 'preserve');
  content.appendChild(doc.createTextNode(text));
  run.appendChild(content);
  p.appendChild(run);
  return p;
}

function replaceParagraph(doc, prefix, text) {
  const matches = Array.from(doc.getElementsByTagNameNS(W, 'p')).filter((p) => {
    const textNodes = Array.from(p.getElementsByTagNameNS(W, 't'));
    return textNodes.map((node) => node.textContent).join('').trimStart().startsWith(prefix);
  });
  if (matches.length !== 1) throw new Error(`No se encuentra el párrafo único de la plantilla: ${prefix}`);
  const nodes = Array.from(matches[0].getElementsByTagNameNS(W, 't'));
  nodes[0].textContent = text;
  nodes[0].setAttribute('xml:space', 'preserve');
  for (const node of nodes.slice(1)) node.textContent = '';
}

function createProposal(template, project, version) {
  const { inputs, summary } = version;
  if (!project.name || !project.clientName || !Number.isInteger(version.version) ||
      !inputs || !summary || !Array.isArray(inputs.components) || inputs.components.length !== 13 ||
      inputs.components.some((value) => typeof value !== 'boolean') ||
      !Array.isArray(summary.components) || summary.components.length !== 13 ||
      [...summary.components, summary.total, summary.area, inputs.length, inputs.spacing,
        inputs.tunnels, inputs.plots, inputs.width].some((value) => typeof value !== 'number' || !Number.isFinite(value))) {
    throw new Error('La versión no contiene los datos necesarios para generar la propuesta');
  }
  const zip = new AdmZip(template);
  const xml = zip.readAsText('word/document.xml');
  if (!xml) throw new Error('La plantilla Word no contiene el documento principal');
  const doc = new DOMParser({ onError(level, message) {
    if (level !== 'warning') throw new Error(message);
  } }).parseFromString(xml, 'application/xml');
  const body = doc.getElementsByTagNameNS(W, 'body')[0];
  if (!body) throw new Error('La plantilla Word no tiene contenido');
  const format = (number) => new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 }).format(number);
  const money = (number) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(number);

  replaceParagraph(doc, 'El proyecto diseñado por Técnicas Sanjorge consiste en',
    `Proyecto ${project.name}, cliente ${project.clientName}. Largo: ${format(inputs.length)} m; ancho: ${format(inputs.width)} m; número de túneles: ${format(inputs.tunnels)}; número de parcelas: ${format(inputs.plots)}; superficie calculada: ${format(summary.area)} m².`);
  replaceParagraph(doc, 'El invernadero elegido, el Macrotúnel Reforzado Ovalado',
    'La descripción del macrotúnel reforzado ovalado de esta plantilla es orientativa y debe confirmarse para el proyecto.');

  const lines = [
    ['BORRADOR DE PROPUESTA TÉCNICO-COMERCIAL', true],
    ['Pendiente de revisión técnica y comercial. No es un contrato ni debe enviarse sin revisar.', true],
    ['La plantilla incluye características, imágenes y medidas que no se han confirmado para este proyecto. Los textos con X o XX y las condiciones comerciales deben completarse o eliminarse.', false],
    [`Proyecto: ${project.name}`, false],
    [`Cliente: ${project.clientName}`, false],
    [`Versión de cotización: ${version.version}`, false],
    [`Largo: ${format(inputs.length)} m · Ancho: ${format(inputs.width)} m · Distancia entre patas: ${format(inputs.spacing)} m`, false],
    [`Número de túneles: ${format(inputs.tunnels)} · Parcelas: ${format(inputs.plots)} · Superficie calculada: ${format(summary.area)} m²`, false],
    ['Componentes seleccionados y sus importes según la cotización:', true],
    ...componentNames.flatMap((name, i) => inputs.components[i] ? [[`${name}: ${money(summary.components[i])}`, false]] : []),
    ...(inputs.components.some(Boolean) ? [] : [['No se ha seleccionado ningún componente.', false]]),
    [`Total de presupuesto calculado: ${money(summary.total)}`, true],
    ['El importe procede del Excel. Impuestos, transporte, montaje y demás condiciones no se han determinado en esta propuesta.', false],
  ];
  const first = body.firstChild;
  for (const [text, bold] of lines) body.insertBefore(paragraph(doc, text, bold), first);
  const pageBreak = doc.createElementNS(W, 'w:p');
  const run = doc.createElementNS(W, 'w:r');
  const br = doc.createElementNS(W, 'w:br');
  br.setAttributeNS(W, 'w:type', 'page');
  run.appendChild(br);
  pageBreak.appendChild(run);
  body.insertBefore(pageBreak, first);
  zip.updateFile('word/document.xml', Buffer.from(new XMLSerializer().serializeToString(doc)));
  return zip.toBuffer();
}

module.exports = { createProposal };
