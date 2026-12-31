import type { Exercise } from '@exercises/types';

export const mergeKSortedLists: Exercise = {
  id: 'merge-k-sorted-lists',
  name: 'Merge K Sorted Lists',
  createdAt: '2026-12-30',
  difficulty: 'hard',
  type: 'Linked List + Heap',
  time: '30-40 min',
  description:
    'You are given an array `lists` with the heads of several linked lists, each sorted in non-decreasing order. Merge them into one sorted linked list and return its head. An empty list is `null`, and there may be no lists at all.',
  examples: [
    {
      input: 'lists = [[1,5,9],[2,5],[3]]',
      output: '[1,2,3,5,5,9]',
      explanation: 'The lists are written as arrays; the function gets and returns nodes.',
    },
    { input: 'lists = []', output: '[]' },
    { input: 'lists = [[],[4]]', output: '[4]' },
  ],
  constraints: [
    '0 <= lists.length <= 10^4',
    '0 <= lists[i].length <= 500',
    '-10^4 <= Node.val <= 10^4',
    'The lists have at most 10^4 nodes in total',
  ],
  functionSignature: 'export function mergeKLists(lists: (ListNode | null)[]): ListNode | null',
  hints: [
    'Collecting every value and sorting works, but ignores that the lists are already sorted',
    'Merging the lists into the result one by one visits the first nodes again and again: O(n * k)',
    'Merge them in pairs, like merge sort, for O(n log k)',
    'A min-heap with the head of each list also gives O(n log k)',
  ],
  stub: `export class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function mergeKLists(lists: (ListNode | null)[]): ListNode | null {
  void lists;
  throw new Error('Not implemented');
}`,
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ListNode, mergeKLists } from './exercise.ts';

const build = (values: number[]): ListNode | null => {
  const dummy = new ListNode();
  let tail = dummy;
  for (const value of values) {
    tail.next = new ListNode(value);
    tail = tail.next;
  }
  return dummy.next;
};

const merge = (lists: number[][]): number[] => {
  const result: number[] = [];
  let node = mergeKLists(lists.map(build));
  while (node) {
    result.push(node.val);
    node = node.next;
  }
  return result;
};

describe('Merge K Sorted Lists', () => {
  it('case 1: merges three lists', () => {
    assert.deepStrictEqual(merge([[1, 5, 9], [2, 5], [3]]), [1, 2, 3, 5, 5, 9]);
  });

  it('case 2: no lists', () => {
    assert.deepStrictEqual(merge([]), []);
  });

  it('case 3: only empty lists', () => {
    assert.deepStrictEqual(merge([[], []]), []);
  });

  it('case 4: skips the empty lists', () => {
    assert.deepStrictEqual(merge([[], [4], [], [1, 6], []]), [1, 4, 6]);
  });

  it('case 5: a single list stays the same', () => {
    assert.deepStrictEqual(merge([[2, 4, 4]]), [2, 4, 4]);
  });

  it('case 6: five lists, so pairing them leaves one over', () => {
    assert.deepStrictEqual(merge([[5], [4], [3], [2], [1]]), [1, 2, 3, 4, 5]);
  });

  it('case 7: orders by number, with negatives and two digits', () => {
    assert.deepStrictEqual(merge([[-10, 9], [-2, 10], [2, 100]]), [-10, -2, 2, 9, 10, 100]);
  });
});`,
    cases: [],
  },
};
