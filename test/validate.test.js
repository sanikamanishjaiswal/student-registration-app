const test = require('node:test');
const assert = require('node:assert');
const { validateStudent } = require('../middleware/validate');
const { registerPage } = require('../views/templates');

const good = {
  name: 'Asha Verma', email: 'asha@example.com', phone: '9876543210',
  age: '20', course: 'Cloud Computing', terms: 'on'
};

test('valid data has no errors', () => {
  assert.deepStrictEqual(validateStudent(good).errors, {});
});

test('empty form reports every field', () => {
  assert.strictEqual(Object.keys(validateStudent({}).errors).length, 6);
});

test('invalid values are rejected', () => {
  const bad = { name: '1', email: 'abc', phone: '12345', age: '12', course: 'X' };
  assert.strictEqual(Object.keys(validateStudent(bad).errors).length, 6);
});

test('non-string input does not crash', () => {
  assert.ok(validateStudent({ ...good, name: ['a', 'b'] }).errors.name);
});

test('user input is escaped in HTML', () => {
  const html = registerPage([], { name: '"><script>alert(1)</script>' });
  assert.ok(!html.includes('<script>'));
});
