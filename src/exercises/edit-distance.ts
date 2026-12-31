import type { Exercise } from '@exercises/types';

export const editDistance: Exercise = {
  id: 'edit-distance',
  name: 'Edit Distance',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Dynamic Programming (Strings)',
  time: '25-35 min',
  description:
    'Spell checkers measure how close two words are by counting edits. One edit inserts a letter, deletes a letter or replaces a letter with another. Return the fewest edits that turn `from` into `to`.',
  examples: [
    {
      input: 'from = "kitten", to = "sitting"',
      output: '3',
      explanation: 'Replace k with s, replace e with i, and insert g at the end.',
    },
    { input: 'from = "", to = "abc"', output: '3', explanation: 'Insert the three letters.' },
  ],
  constraints: [
    '0 <= from.length, to.length <= 500',
    'from and to have only lowercase English letters',
  ],
  functionSignature: 'export function editDistance(from: string, to: string): number',
  hints: [
    'Compare the last letters: if they match, drop both and continue with the rest',
    'If they do not, try the three edits and keep the cheapest, plus one',
    'The same pairs of prefixes come up again and again, so store them in a table',
    'Turning a prefix into an empty word, or the opposite, costs its length',
  ],
  tests: {
    cases: [
      { input: ['kitten', 'sitting'], expected: 3 },
      { input: ['', 'abc'], expected: 3 },
      { input: ['abc', ''], expected: 3 },
      { input: ['', ''], expected: 0 },
      { input: ['same', 'same'], expected: 0 },
      // one insert at the start moves every other letter
      { input: ['abcd', 'xabcd'], expected: 1 },
      // swapping two letters takes two edits
      { input: ['ab', 'ba'], expected: 2 },
      { input: ['sunday', 'saturday'], expected: 3 },
      { input: ['abcdef', 'azced'], expected: 3 },
    ],
  },
};
