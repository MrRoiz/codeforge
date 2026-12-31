import type { Exercise } from '@exercises/types';

export const subarraySumEqualsK: Exercise = {
  id: 'subarray-sum-equals-k',
  name: 'Subarray Sum Equals K',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Prefix Sum',
  time: '20-25 min',
  description:
    'Given an array of integers `nums` and an integer `k`, return how many subarrays add up to exactly `k`. A subarray is one or more numbers next to each other. The numbers can be negative.',
  examples: [
    {
      input: 'nums = [2,1,-1,2], k = 2',
      output: '4',
      explanation: 'The subarrays are [2], [2,1,-1], [1,-1,2] and the last [2].',
    },
    { input: 'nums = [1,2,3], k = 7', output: '0' },
  ],
  constraints: ['1 <= nums.length <= 2 * 10^4', '-1000 <= nums[i] <= 1000', '-10^7 <= k <= 10^7'],
  functionSignature: 'export function subarraySum(nums: number[], k: number): number',
  hints: [
    'Trying every start and end is O(n^2)',
    'A sliding window does not work: with negative numbers, a longer window can have a smaller sum',
    'The sum between two positions is the difference of two prefix sums',
    'Count the prefix sums seen so far in a hash map, starting with 0 seen once, and look up `sum - k`',
  ],
  tests: {
    cases: [
      { input: [[2, 1, -1, 2], 2], expected: 4 },
      { input: [[1, 2, 3], 7], expected: 0 },
      { input: [[1, 1, 1], 2], expected: 2 },
      // every subarray counts
      { input: [[0, 0, 0], 0], expected: 6 },
      // a subarray cannot be empty
      { input: [[1], 0], expected: 0 },
      { input: [[-1, -1, 1], -1], expected: 3 },
      // the whole array
      { input: [[1, 2, 3], 6], expected: 1 },
      { input: [[3, 4, 7, -7, 7], 7], expected: 5 },
    ],
  },
};
