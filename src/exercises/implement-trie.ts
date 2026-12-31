import type { Exercise } from '@exercises/types';

export const implementTrie: Exercise = {
  id: 'implement-trie',
  name: 'Implement Trie (Prefix Tree)',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Design / Trie',
  time: '20-25 min',
  description:
    'A trie stores words so that looking up a prefix is fast, like autocomplete does. Implement the class `Trie`: `insert(word)` adds a word, `search(word)` tells whether that exact word was added, and `startsWith(prefix)` tells whether any added word begins with `prefix`. A word begins with itself.',
  examples: [
    {
      input: 'insert("cart"), search("cart"), search("car"), startsWith("car")',
      output: 'true, false, true',
      explanation: '"car" is only the beginning of "cart" until it is added as a word.',
    },
  ],
  constraints: [
    '1 <= word.length, prefix.length <= 2000',
    'word and prefix have only lowercase English letters',
    'At most 3 * 10^4 calls in total',
  ],
  functionSignature: 'export class Trie',
  hints: [
    'Checking every stored word for a prefix works, but gets slower with each word',
    'Make each node a map from a letter to the next node, so words share their beginnings',
    'Mark the node where a word ends: reaching a node only proves that the prefix exists',
    'search and startsWith walk the same path; only the last check differs',
  ],
  stub: `export class Trie {
  insert(word: string): void {
    void word;
    throw new Error('Not implemented');
  }

  search(word: string): boolean {
    void word;
    throw new Error('Not implemented');
  }

  startsWith(prefix: string): boolean {
    void prefix;
    throw new Error('Not implemented');
  }
}`,
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Trie } from './exercise.ts';

const trieWith = (...words: string[]): Trie => {
  const trie = new Trie();
  for (const word of words) {
    trie.insert(word);
  }
  return trie;
};

describe('Implement Trie (Prefix Tree)', () => {
  it('case 1: finds a word that was added', () => {
    assert.strictEqual(trieWith('cart').search('cart'), true);
  });

  it('case 2: a prefix is not a word until it is added', () => {
    const trie = trieWith('cart');
    assert.strictEqual(trie.search('car'), false);
    assert.strictEqual(trie.startsWith('car'), true);
    trie.insert('car');
    assert.strictEqual(trie.search('car'), true);
  });

  it('case 3: adding a prefix keeps the longer word', () => {
    const trie = trieWith('cart', 'car');
    assert.strictEqual(trie.search('cart'), true);
    assert.strictEqual(trie.startsWith('cart'), true);
  });

  it('case 4: a longer word than the ones added is not there', () => {
    const trie = trieWith('car');
    assert.strictEqual(trie.search('cart'), false);
    assert.strictEqual(trie.startsWith('cart'), false);
  });

  it('case 5: words that share a beginning', () => {
    const trie = trieWith('dog', 'dot', 'cat');
    assert.strictEqual(trie.search('dog'), true);
    assert.strictEqual(trie.search('dot'), true);
    assert.strictEqual(trie.startsWith('do'), true);
    assert.strictEqual(trie.search('dat'), false);
  });

  it('case 6: only looks at the beginning of the words', () => {
    assert.strictEqual(trieWith('cart').startsWith('art'), false);
  });

  it('case 7: an empty trie has nothing', () => {
    const trie = new Trie();
    assert.strictEqual(trie.search('a'), false);
    assert.strictEqual(trie.startsWith('a'), false);
  });
});`,
    cases: [],
  },
};
