import assert from 'node:assert/strict';
import { test } from 'node:test';
import { growthCurve } from './index.js';

const VISIBLE_CHARACTER = /\S/;
const SIZE = { columns: 12, rows: 3 };

/** How many character columns pass before the curve reaches the top row. */
function columnsToTop(label: string): number {
  const topRow = growthCurve({ label, ...SIZE })?.[0] ?? '';
  return topRow.search(VISIBLE_CHARACTER);
}

test('every curve fills the requested size', () => {
  for (const label of ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n·m)']) {
    const curve = growthCurve({ label, ...SIZE });
    assert.equal(curve?.length, SIZE.rows, label);
    assert.ok(
      curve.every((row) => row.length === SIZE.columns),
      label,
    );
  }
});

test('constant work stays on the bottom row', () => {
  const curve = growthCurve({ label: 'O(1)', ...SIZE });
  assert.deepEqual(curve?.slice(0, -1), [' '.repeat(12), ' '.repeat(12)]);
});

test('a higher degree leaves the chart sooner', () => {
  assert.equal(columnsToTop('O(n)'), -1);
  assert.ok(columnsToTop('O(n³)') < columnsToTop('O(n²)'));
});

test('a product of two dimensions grows like a square', () => {
  assert.deepEqual(
    growthCurve({ label: 'O(n·m)', ...SIZE }),
    growthCurve({ label: 'O(n²)', ...SIZE }),
  );
});

test('an unknown class has no curve', () => {
  assert.equal(growthCurve({ label: 'O(?)', ...SIZE }), null);
});
