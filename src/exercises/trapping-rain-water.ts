import type { Exercise } from '@exercises/types';

export const trappingRainWater: Exercise = {
  id: 'trapping-rain-water',
  name: 'Trapping Rain Water',
  createdAt: '2026-12-30',
  difficulty: 'hard',
  type: 'Two Pointers',
  time: '25-35 min',
  description:
    'The array `heights` describes a wall seen from the side: each number is the height of a bar of width 1. After heavy rain, water stays in the dips between taller bars and runs off both ends. Return how many units of water the wall holds.',
  examples: [
    {
      input: 'heights = [3,0,2,0,4]',
      output: '7',
      explanation: 'The water reaches height 3 between the outer bars: 3 + 1 + 3 = 7.',
    },
    {
      input: 'heights = [1,2,3]',
      output: '0',
      explanation: 'Everything runs off to the left.',
    },
  ],
  constraints: ['1 <= heights.length <= 2 * 10^4', '0 <= heights[i] <= 10^5'],
  functionSignature: 'export function trap(heights: number[]): number',
  hints: [
    'The water over a bar reaches the lower of the tallest bar on its left and the tallest on its right',
    'Looking both ways for every bar is O(n^2); store the two maximums in arrays to get O(n)',
    'Two pointers need no arrays: the side with the lower maximum is already decided, so settle it and move inward',
  ],
  tests: {
    cases: [
      { input: [[3, 0, 2, 0, 4]], expected: 7 },
      { input: [[1, 2, 3]], expected: 0 },
      { input: [[3, 2, 1]], expected: 0 },
      { input: [[4, 2, 0, 3, 2, 5]], expected: 9 },
      // the right side sets the level
      { input: [[5, 0, 3, 0, 1]], expected: 4 },
      // a small dip inside a bigger one
      { input: [[5, 1, 3, 1, 4]], expected: 7 },
      { input: [[0, 3, 0, 0, 3, 0]], expected: 6 },
      { input: [[2, 2, 2]], expected: 0 },
      { input: [[5]], expected: 0 },
    ],
  },
};
