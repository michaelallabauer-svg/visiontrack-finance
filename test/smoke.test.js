const test = require('node:test');
const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

test('project has bootable entrypoint and health route source', () => {
  const root = join(__dirname, '..');
  assert.equal(existsSync(join(root, 'src', 'index.js')), true);
  assert.equal(existsSync(join(root, 'src', 'app.js')), true);
  const appText = readFileSync(join(root, 'src', 'app.js'), 'utf8');
  assert.match(appText, /\/health/);
});

test('accounting utils calculate VAT breakdown', () => {
  const AccountingUtils = require('../src/utils/AccountingUtils');
  assert.deepEqual(AccountingUtils.breakdown(120, 0.2), { net: 100, vat: 20, gross: 120 });
});
