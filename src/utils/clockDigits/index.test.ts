import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clockDigits } from './index.js';

const UNKNOWN_CHARACTER_ERROR = /No clock digit for "x" in "1:0x"/;

test('draws digits and the colon with half blocks', () => {
  assert.deepEqual(clockDigits('1:2'), ['▀█  ▄ ▀▀█', ' █  ▄ █▀▀', '▀▀▀   ▀▀▀']);
});

test('every row of a clock has the same width', () => {
  for (const time of ['0:00', '12:34', '56:78', '9:59:59']) {
    const widths = new Set(clockDigits(time).map((row) => row.length));
    assert.equal(widths.size, 1, `expected ${time} to be a rectangle`);
  }
});

test('rejects characters it cannot draw', () => {
  assert.throws(() => clockDigits('1:0x'), UNKNOWN_CHARACTER_ERROR);
});
