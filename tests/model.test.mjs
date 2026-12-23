import test from 'node:test';
import assert from 'node:assert/strict';
import { classify } from '../src/model.mjs';

test('classifies three synthetic patterns and rejects unfamiliar readings', () => {
  assert.equal(classify([0.1, 0.13, 0.15]).label, 'baseline');
  assert.equal(classify([0.8, 0.26, 0.4]).label, 'pattern A');
  assert.equal(classify([0.25, 0.78, 0.65]).label, 'pattern B');
  assert.equal(classify([1, 1, 1]).label, 'unknown');
  assert.throws(() => classify([0, 1, NaN]));
  assert.throws(() => classify([0, 1, 2]));
});
