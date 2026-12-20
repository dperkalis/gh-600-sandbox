import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDiscount } from '../src/app.js';

test('applies standard percentage discount', () => {
  assert.equal(calculateDiscount(100, 15), 85);
});

test('rejects invalid discount percentage', () => {
  assert.throws(() => calculateDiscount(100, 150), /between 0 and 100/);
});
