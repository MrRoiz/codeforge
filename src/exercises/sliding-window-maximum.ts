import type { Exercise } from '@exercises/types';

export const slidingWindowMaximum: Exercise = {
  id: 'sliding-window-maximum',
  name: 'Sliding Window Maximum',
  createdAt: '2026-12-30',
  difficulty: 'hard',
  type: 'Sliding Window',
  time: '25-35 min',
  description:
    'A window of size `k` slides over the array `nums` from left to right, one position at a time. Return the largest number inside the window at each position.',
  examples: [
    {
      input: 'nums = [4,2,12,3,8,1], k = 3',
      output: '[12,12,12,8]',
      explanation: 'The windows are [4,2,12], [2,12,3], [12,3,8] and [3,8,1].',
    },
    { input: 'nums = [9,8,7,6], k = 2', output: '[9,8,7]' },
  ],
  constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
  functionSignature: 'export function maxSlidingWindow(nums: number[], k: number): number[]',
  hints: [
    'Scanning every window is O(n * k)',
    'A number can never be the maximum again once a bigger one appears to its right',
    'Keep a queue of indices whose numbers are decreasing: drop smaller ones from the back before adding',
    'The front of the queue is the maximum; remove it when its index leaves the window',
  ],
  tests: {
    cases: [
      { input: [[4, 2, 12, 3, 8, 1], 3], expected: [12, 12, 12, 8] },
      // the maximum leaves the window every time
      { input: [[9, 8, 7, 6], 2], expected: [9, 8, 7] },
      { input: [[1, 2, 3, 4], 2], expected: [2, 3, 4] },
      { input: [[5, 1, 3], 1], expected: [5, 1, 3] },
      { input: [[2, 7, 4], 3], expected: [7] },
      { input: [[-4, -2, -7, -8, -1], 2], expected: [-2, -2, -7, -1] },
      // when one 3 leaves, the other is still inside
      { input: [[3, 3, 1, 1], 2], expected: [3, 3, 1] },
      { input: [[6], 1], expected: [6] },
    ],
  },
};
