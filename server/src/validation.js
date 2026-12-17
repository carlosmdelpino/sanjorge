function requiredText(value, label) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > 200) {
    throw new Error(`${label} debe contener entre 1 y 200 caracteres`);
  }
  return value.trim();
}

function validateProject(body) {
  if (!body || typeof body !== 'object') throw new Error('Datos del proyecto obligatorios');
  return {
    name: requiredText(body.name, 'El proyecto'),
    clientName: requiredText(body.clientName, 'El cliente'),
  };
}

function validateInputs(body) {
  if (!body || typeof body !== 'object') throw new Error('Datos de cotización obligatorios');
  const fields = ['length', 'spacing', 'tunnels', 'plots', 'width', 'margin', 'materialArea'];
  const inputs = {};
  for (const field of fields) {
    const value = body[field];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 ||
        (field !== 'margin' && value === 0)) {
      throw new Error(`Valor inválido: ${field}`);
    }
    inputs[field] = value;
  }
  if (!Number.isInteger(inputs.plots)) throw new Error('El número de parcelas debe ser entero');
  if (inputs.margin >= 1) throw new Error('El margen debe ser menor que 100%');
  if (![4.5, 5.5, 6, 6.5, 6.6, 7.2, 7.5, 8, 8.5, 9, 9.5, 9.6, 10].includes(inputs.width)) {
    throw new Error('El ancho no existe en la tabla de desarrollo de arcos del Excel');
  }
  if (!Array.isArray(body.components) || body.components.length !== 13 ||
      body.components.some((value) => typeof value !== 'boolean')) {
    throw new Error('Selecciona los 13 componentes del Excel');
  }
  inputs.components = body.components;
  return inputs;
}

module.exports = { validateProject, validateInputs };
