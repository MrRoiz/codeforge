import type { Exercise } from '@exercises/types';

export const medianFromDataStream: Exercise = {
  id: 'median-from-data-stream',
  name: 'Median From Data Stream',
  createdAt: '2026-12-30',
  difficulty: 'hard',
  type: 'Design / Heap',
  time: '30-40 min',
  description:
    'Numbers arrive one at a time and you must be able to tell the median at any moment. Implement the class `MedianFinder`: `addNum(num)` adds a number and `findMedian()` returns the median of everything added so far. The median is the middle number in sorted order, or the average of the two middle ones when there is an even amount.',
  examples: [
    {
      input: 'addNum(5), addNum(2), findMedian(), addNum(10), findMedian()',
      output: '3.5, 5',
      explanation: 'The median of [2,5] is (2 + 5) / 2 = 3.5, and the median of [2,5,10] is 5.',
    },
  ],
  constraints: [
    '-10^5 <= num <= 10^5',
    'findMedian is only called after adding at least one number',
    'At most 5 * 10^4 calls to addNum and findMedian',
  ],
  functionSignature: 'export class MedianFinder',
  hints: [
    'Sorting on every findMedian is O(n log n) per call',
    'Inserting each number in its sorted position makes findMedian O(1), but adding is O(n)',
    'You only need the middle: keep the lower half in a max-heap and the upper half in a min-heap',
    'Keep the heaps within one element of each other, so the median is always at their tops',
  ],
  stub: `export class MedianFinder {
  addNum(num: number): void {
    void num;
    throw new Error('Not implemented');
  }

  findMedian(): number {
    throw new Error('Not implemented');
  }
}`,
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { MedianFinder } from './exercise.ts';

// the median after each number is added
const medians = (numbers: number[]): number[] => {
  const finder = new MedianFinder();
  return numbers.map((number) => {
    finder.addNum(number);
    return finder.findMedian();
  });
};

describe('Median From Data Stream', () => {
  it('case 1: averages the two middle numbers', () => {
    assert.deepStrictEqual(medians([5, 2, 10]), [5, 3.5, 5]);
  });

  it('case 2: numbers that arrive in order', () => {
    assert.deepStrictEqual(medians([1, 2, 3, 4, 5]), [1, 1.5, 2, 2.5, 3]);
  });

  it('case 3: numbers that arrive backwards', () => {
    assert.deepStrictEqual(medians([5, 4, 3, 2, 1]), [5, 4.5, 4, 3.5, 3]);
  });

  it('case 4: repeated numbers all count', () => {
    assert.deepStrictEqual(medians([1, 1, 1, 9]), [1, 1, 1, 1]);
  });

  it('case 5: negative numbers', () => {
    assert.deepStrictEqual(medians([-1, -4, -9]), [-1, -2.5, -4]);
  });

  it('case 6: orders by number, not by text', () => {
    assert.deepStrictEqual(medians([9, 10, 100]), [9, 9.5, 10]);
  });

  it('case 7: only asks for the median at the end', () => {
    const finder = new MedianFinder();
    for (const number of [6, 1, 8, 3, 7, 2]) {
      finder.addNum(number);
    }
    assert.strictEqual(finder.findMedian(), 4.5);
    assert.strictEqual(finder.findMedian(), 4.5);
  });
});`,
    cases: [],
  },
};
