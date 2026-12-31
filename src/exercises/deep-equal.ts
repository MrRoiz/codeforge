import type { Exercise } from '@exercises/types';

export const deepEqual: Exercise = {
  id: 'deep-equal',
  name: 'Deep Equal',
  createdAt: '2026-12-30',
  difficulty: 'easy',
  type: 'Practical / Recursion',
  time: '15-20 min',
  description:
    'In JavaScript, two objects with the same content are not equal with `===`. Implement `deepEqual(a, b)`, which compares two JSON values by their content: primitives must be the same value and type, arrays must have equal elements in the same order, and objects must have the same keys with equal values. The order of the keys does not matter.',
  examples: [
    {
      input: 'a = {"id":1,"tags":["x","y"]}, b = {"tags":["x","y"],"id":1}',
      output: 'true',
      explanation: 'The keys are in another order, but the content is the same.',
    },
    {
      input: 'a = [1,2], b = [2,1]',
      output: 'false',
      explanation: 'The order matters in an array.',
    },
    { input: 'a = 1, b = "1"', output: 'false', explanation: 'A number is not a string.' },
  ],
  constraints: [
    'a and b are JSON values: null, booleans, numbers, strings, arrays or plain objects',
    'They are at most 100 levels deep',
  ],
  functionSignature: 'export function deepEqual(a: unknown, b: unknown): boolean',
  hints: [
    'Comparing the output of JSON.stringify fails when the keys are in another order',
    'If the values are identical, you are done; if one of them is not an object, they are different',
    'typeof null is "object", and an array is an object too: handle both before looking at the keys',
    'Compare the number of keys, then each key of one in the other, with the same function',
  ],
  tests: {
    cases: [
      {
        input: [
          { id: 1, tags: ['x', 'y'] },
          { tags: ['x', 'y'], id: 1 },
        ],
        expected: true,
      },
      {
        input: [
          [1, 2],
          [2, 1],
        ],
        expected: false,
      },
      { input: [1, '1'], expected: false },
      { input: ['cat', 'cat'], expected: true },
      { input: [null, null], expected: true },
      { input: [null, {}], expected: false },
      { input: [{}, null], expected: false },
      { input: [0, null], expected: false },
      { input: [[], {}], expected: false },
      { input: [['x'], { 0: 'x' }], expected: false },
      // one has a key more than the other, both ways
      { input: [{ a: 1 }, { a: 1, b: 2 }], expected: false },
      { input: [{ a: 1, b: 2 }, { a: 1 }], expected: false },
      { input: [[1, 2], [1]], expected: false },
      // one different value is enough, even when the last one is equal
      {
        input: [
          { a: 1, b: 2 },
          { a: 9, b: 2 },
        ],
        expected: false,
      },
      // same number of keys, but not the same ones
      { input: [{ a: null }, { b: null }], expected: false },
      { input: [{ a: { b: [1, { c: 2 }] } }, { a: { b: [1, { c: 3 }] } }], expected: false },
      { input: [{ a: { b: [1, { c: 2 }] } }, { a: { b: [1, { c: 2 }] } }], expected: true },
    ],
  },
};
