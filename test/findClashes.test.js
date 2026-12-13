const test = require('node:test');
const assert = require('node:assert');
const { findClashes } = require('../src/findClashes');

const at = (room, day, startHour, endHour) =>
  ({ room, day, start: startHour * 60, end: endHour * 60 });

test('no sessions gives an empty list', () => {
  assert.deepStrictEqual(findClashes([]), []);
});

test('two overlapping sessions in the same room give exactly one pair', () => {
  const a = at('301', 'Mon', 9, 11);
  const b = at('301', 'Mon', 10, 12);
  assert.deepStrictEqual(findClashes([a, b]), [[a, b]]);
});

test('back-to-back sessions give no pair', () => {
  const a = at('301', 'Mon', 9, 10);
  const b = at('301', 'Mon', 10, 11);
  assert.deepStrictEqual(findClashes([a, b]), []);
});

test('each clashing pair appears only once', () => {
  const a = at('301', 'Mon', 9, 12);
  const b = at('301', 'Mon', 10, 11);
  const c = at('301', 'Mon', 10, 13);
  assert.deepStrictEqual(findClashes([a, b, c]), [[a, b], [a, c], [b, c]]);
});
