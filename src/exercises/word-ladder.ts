import type { Exercise } from '@exercises/types';

export const wordLadder: Exercise = {
  id: 'word-ladder',
  name: 'Word Ladder',
  createdAt: '2026-12-30',
  difficulty: 'hard',
  type: 'Graphs / BFS',
  time: '30-40 min',
  description:
    'Turn `beginWord` into `endWord` by changing one letter at a time, where every word after the first must be in `wordList`. Return how many words the shortest such ladder has, counting both ends, or 0 if there is none. `beginWord` does not need to be in the list.',
  examples: [
    {
      input:
        'beginWord = "cold", endWord = "warm", wordList = ["cord","card","word","ward","warm"]',
      output: '5',
      explanation: 'cold -> cord -> word -> ward -> warm has 5 words.',
    },
    {
      input: 'beginWord = "cold", endWord = "warm", wordList = ["cord","word","ward"]',
      output: '0',
      explanation: 'The last word must be in the list too.',
    },
  ],
  constraints: [
    '1 <= beginWord.length <= 10',
    '1 <= wordList.length <= 5000',
    'Every word has the same length and only lowercase English letters',
    'beginWord and endWord are different',
    'The words in wordList are unique',
  ],
  functionSignature:
    'export function ladderLength(beginWord: string, endWord: string, wordList: string[]): number',
  hints: [
    'Think of each word as a node, joined to the words that differ in one letter',
    'The shortest path in a graph without weights is a breadth-first search',
    'To find neighbours fast, try the 26 letters in each position and look them up in a set',
    'Remove a word from the set when you reach it, so you never visit it twice',
  ],
  tests: {
    cases: [
      { input: ['cold', 'warm', ['cord', 'card', 'word', 'ward', 'warm']], expected: 5 },
      // the last word is missing from the list
      { input: ['cold', 'warm', ['cord', 'word', 'ward']], expected: 0 },
      { input: ['cat', 'cot', ['cot']], expected: 2 },
      // every word is in the list, but nothing joins the two halves
      { input: ['cat', 'dog', ['bat', 'dot', 'dog']], expected: 0 },
      // the list starts with the long way round
      { input: ['aa', 'bb', ['ac', 'dc', 'db', 'ab', 'bb']], expected: 3 },
      // same letters in another order is not one change
      { input: ['abc', 'cba', ['cba']], expected: 0 },
      { input: ['a', 'c', ['a', 'b', 'c']], expected: 2 },
      // the list has a loop that never reaches the end
      { input: ['hit', 'cog', ['hot', 'hat', 'hit', 'cog']], expected: 0 },
    ],
  },
};
