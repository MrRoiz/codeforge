import type { Exercise } from '@exercises/types';

export const transactionalKeyValueStore: Exercise = {
  id: 'transactional-key-value-store',
  name: 'Key-Value Store With Transactions',
  createdAt: '2026-12-30',
  difficulty: 'hard',
  type: 'Practical / Transactions',
  time: '35-45 min',
  description:
    'Build a small in-memory database. Implement the class `KeyValueStore`: `set(key, value)`, `get(key)` which returns `null` for a missing key, `delete(key)`, and `count(value)` which returns how many keys hold that value. `begin()` opens a transaction, and transactions can be nested. `rollback()` undoes everything done in the innermost open transaction. `commit()` closes the innermost one and hands its changes to the transaction around it, or makes them permanent when there is none. Both return `false` when no transaction is open, and `true` otherwise. Reads always see the changes made so far.',
  examples: [
    {
      input: 'set("a","1"), begin(), set("a","2"), get("a"), rollback(), get("a")',
      output: 'get -> "2"; rollback -> true; get -> "1"',
      explanation: 'The change is visible inside the transaction, and gone after the rollback.',
    },
    {
      input: 'begin(), set("a","1"), begin(), set("a","2"), commit(), rollback(), get("a")',
      output: 'commit -> true; rollback -> true; get -> null',
      explanation:
        'The commit hands a = "2" to the outer transaction, and rolling that one back undoes it.',
    },
  ],
  constraints: [
    'Keys and values are non-empty strings, and any text can be a key',
    'Deleting a key that does not exist does nothing',
    'At most 10^4 calls in total',
  ],
  functionSignature: 'export class KeyValueStore',
  hints: [
    'Copying the whole store on begin works, but costs O(n) each time',
    'Keep a stack with one layer of changes per transaction, and read from the newest layer to the oldest',
    'A deleted key needs a mark in its layer, or the value below shows through',
    'Another way: keep one store and write down how to undo each change',
    'For a fast count, keep a second map from each value to how many keys hold it',
  ],
  stub: `export class KeyValueStore {
  set(key: string, value: string): void {
    void key;
    void value;
    throw new Error('Not implemented');
  }

  get(key: string): string | null {
    void key;
    throw new Error('Not implemented');
  }

  delete(key: string): void {
    void key;
    throw new Error('Not implemented');
  }

  count(value: string): number {
    void value;
    throw new Error('Not implemented');
  }

  begin(): void {
    throw new Error('Not implemented');
  }

  commit(): boolean {
    throw new Error('Not implemented');
  }

  rollback(): boolean {
    throw new Error('Not implemented');
  }
}`,
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { KeyValueStore } from './exercise.ts';

describe('Key-Value Store With Transactions', () => {
  it('case 1: sets, overwrites and deletes', () => {
    const store = new KeyValueStore();
    assert.strictEqual(store.get('a'), null);
    store.set('a', '1');
    store.set('a', '2');
    assert.strictEqual(store.get('a'), '2');
    store.delete('a');
    store.delete('never set');
    assert.strictEqual(store.get('a'), null);
  });

  it('case 2: counts the keys that hold a value now', () => {
    const store = new KeyValueStore();
    store.set('a', 'x');
    store.set('b', 'x');
    assert.strictEqual(store.count('x'), 2);
    store.set('a', 'y');
    store.set('b', 'x');
    assert.strictEqual(store.count('x'), 1);
    store.delete('b');
    assert.strictEqual(store.count('x'), 0);
  });

  it('case 3: rollback brings back overwritten and deleted keys', () => {
    const store = new KeyValueStore();
    store.set('a', '1');
    store.set('b', '1');
    store.begin();
    store.set('a', '2');
    store.set('a', '3');
    store.delete('b');
    store.set('c', '1');
    assert.strictEqual(store.get('a'), '3');
    assert.strictEqual(store.get('b'), null);
    assert.strictEqual(store.count('1'), 1);
    assert.strictEqual(store.rollback(), true);
    assert.strictEqual(store.get('a'), '1');
    assert.strictEqual(store.get('b'), '1');
    assert.strictEqual(store.get('c'), null);
    assert.strictEqual(store.count('1'), 2);
  });

  it('case 4: commit makes the changes permanent, deletes included', () => {
    const store = new KeyValueStore();
    store.set('a', '1');
    store.set('b', '1');
    store.begin();
    store.delete('a');
    store.set('b', '2');
    assert.strictEqual(store.commit(), true);
    assert.strictEqual(store.get('a'), null);
    assert.strictEqual(store.get('b'), '2');
    assert.strictEqual(store.count('1'), 0);
    assert.strictEqual(store.rollback(), false);
    assert.strictEqual(store.get('b'), '2');
  });

  it('case 5: an inner rollback keeps the outer changes', () => {
    const store = new KeyValueStore();
    store.begin();
    store.set('a', '1');
    store.begin();
    store.set('a', '2');
    store.rollback();
    assert.strictEqual(store.get('a'), '1');
    store.commit();
    assert.strictEqual(store.get('a'), '1');
  });

  it('case 6: an outer rollback undoes what an inner commit handed over', () => {
    const store = new KeyValueStore();
    store.set('a', '1');
    store.begin();
    store.begin();
    store.set('a', '2');
    store.set('b', '2');
    assert.strictEqual(store.commit(), true);
    assert.strictEqual(store.get('a'), '2');
    assert.strictEqual(store.rollback(), true);
    assert.strictEqual(store.get('a'), '1');
    assert.strictEqual(store.get('b'), null);
    assert.strictEqual(store.count('2'), 0);
  });

  it('case 7: a key can be deleted and set again in the same transaction', () => {
    const store = new KeyValueStore();
    store.set('a', '1');
    store.begin();
    store.delete('a');
    store.set('a', '2');
    store.begin();
    store.delete('a');
    assert.strictEqual(store.get('a'), null);
    store.commit();
    assert.strictEqual(store.get('a'), null);
    store.commit();
    assert.strictEqual(store.get('a'), null);
  });

  it('case 8: nothing to commit or roll back', () => {
    const store = new KeyValueStore();
    assert.strictEqual(store.commit(), false);
    assert.strictEqual(store.rollback(), false);
    store.begin();
    assert.strictEqual(store.commit(), true);
    assert.strictEqual(store.commit(), false);
  });

  it('case 9: a key can have the name of an object method', () => {
    const store = new KeyValueStore();
    assert.strictEqual(store.get('toString'), null);
    store.set('toString', '1');
    assert.strictEqual(store.get('toString'), '1');
  });
});`,
    cases: [],
  },
};
