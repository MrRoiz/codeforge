import type { Exercise } from '@exercises/types';

export const searchInRotatedSortedArray: Exercise = {
  id: 'search-in-rotated-sorted-array',
  name: 'Search in Rotated Sorted Array',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Binary Search',
  time: '20-25 min',
  description:
    'An array sorted in ascending order was rotated: some numbers from the start, maybe none, were moved to the end without changing their order. Given the rotated array `nums` and a `target`, return the index of `target`, or -1 if it is not there. Aim for O(log n) time.',
  examples: [
    {
      input: 'nums = [6,8,9,1,3,4], target = 3',
      output: '4',
      explanation: 'The array was [1,3,4,6,8,9] before it was rotated.',
    },
    { input: 'nums = [6,8,9,1,3,4], target = 5', output: '-1' },
  ],
  constraints: [
    '1 <= nums.length <= 5000',
    '-10^4 <= nums[i], target <= 10^4',
    'All the numbers in nums are unique',
  ],
  functionSignature: 'export function search(nums: number[], target: number): number',
  hints: [
    'Split the array anywhere: at least one of the two halves is sorted',
    'Compare nums[low] with nums[mid] to know which half that is',
    'Check whether the target is inside the range of the sorted half; if not, it can only be in the other one',
  ],
  tests: {
    cases: [
      { input: [[6, 8, 9, 1, 3, 4], 3], expected: 4 },
      { input: [[6, 8, 9, 1, 3, 4], 5], expected: -1 },
      // first and last positions
      { input: [[6, 8, 9, 1, 3, 4], 6], expected: 0 },
      { input: [[6, 8, 9, 1, 3, 4], 4], expected: 5 },
      // not rotated
      { input: [[1, 3, 5, 7], 7], expected: 3 },
      // with two numbers, the left half is a single one
      { input: [[3, 1], 1], expected: 1 },
      { input: [[3, 1], 3], expected: 0 },
      { input: [[7, 1, 2, 3, 4, 5, 6], 7], expected: 0 },
      // the last number, when the right half is the sorted one
      { input: [[7, 1, 2, 3, 4, 5, 6], 6], expected: 6 },
      { input: [[2, 3, 4, 5, 6, 7, 1], 1], expected: 6 },
      { input: [[5], 2], expected: -1 },
    ],
  },
};
