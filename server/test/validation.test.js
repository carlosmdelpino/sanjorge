const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateInputs, validateProject } = require('../src/validation');

const valid = { length: 34, spacing: 2, tunnels: 16.5, plots: 4, width: 9, margin: 0.3,
  materialArea: 20800, components: Array(13).fill(true) };

test('accepts fractional tunnel counts and zero margin', () => {
  assert.deepEqual(validateInputs({ ...valid, margin: 0 }), { ...valid, margin: 0 });
});

test('rejects invalid numbers and margins', () => {
  for (const input of [{ ...valid, length: 0 }, { ...valid, plots: 1.5 },
    { ...valid, margin: 1 }, { ...valid, width: '9' }, { ...valid, width: 9.1 },
    { ...valid, tunnels: NaN }, { ...valid, components: [] }]) {
    assert.throws(() => validateInputs(input));
  }
});

test('trims project fields and rejects empty names', () => {
  assert.deepEqual(validateProject({ name: ' Uno ', clientName: ' Cliente ' }),
    { name: 'Uno', clientName: 'Cliente' });
  assert.throws(() => validateProject({ name: ' ', clientName: 'Cliente' }));
});
