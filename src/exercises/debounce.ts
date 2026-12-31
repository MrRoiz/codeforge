import type { Exercise } from '@exercises/types';

export const debounce: Exercise = {
  id: 'debounce',
  name: 'Debounce',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Practical / Timers',
  time: '15-20 min',
  description:
    'A search box should wait until the user stops typing before it asks the server. Implement `debounce(fn, delayMs)`: it returns a function that calls `fn` only once `delayMs` milliseconds have passed without a new call. Every call starts the wait again, and `fn` gets the arguments of the last one. The returned function also has a `cancel()` method that drops the call that is waiting, if there is one.',
  examples: [
    {
      input: 'search = debounce(fn, 100): search("c") at 0 ms, search("ca") at 50 ms',
      output: 'fn("ca") at 150 ms',
      explanation: 'The second call starts the wait again, so fn runs once, 100 ms after it.',
    },
    {
      input: 'search = debounce(fn, 100): search("c") at 0 ms, search.cancel() at 50 ms',
      output: 'fn is never called',
    },
  ],
  constraints: [
    '1 <= delayMs <= 10^4',
    'The returned function returns nothing',
    'It keeps working after cancel()',
  ],
  functionSignature:
    'export function debounce<Args extends unknown[]>(fn: (...args: Args) => void, delayMs: number): Debounced<Args>',
  hints: [
    'setTimeout schedules the call, and clearTimeout takes it back',
    'Keep the id of the timer in a closure, so each debounced function has its own',
    'On every call, clear the timer that is waiting and start a new one with the new arguments',
    'Object.assign can add cancel to the function you return',
  ],
  stub: `export interface Debounced<Args extends unknown[]> {
  (...args: Args): void;
  cancel(): void;
}

export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  delayMs: number,
): Debounced<Args> {
  void fn;
  void delayMs;
  throw new Error('Not implemented');
}`,
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import { debounce } from './exercise.ts';

// a clock the tests move by hand, so nothing really waits
const wait = (ms: number) => mock.timers.tick(ms);

describe('Debounce', () => {
  beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'setInterval', 'Date'] }));
  afterEach(() => mock.timers.reset());

  it('case 1: waits before calling', () => {
    const calls: string[] = [];
    const search = debounce((text: string) => calls.push(text), 100);
    search('c');
    assert.deepStrictEqual(calls, []);
    wait(99);
    assert.deepStrictEqual(calls, []);
    wait(1);
    assert.deepStrictEqual(calls, ['c']);
  });

  it('case 2: every call starts the wait again, and the last arguments win', () => {
    const calls: string[] = [];
    const search = debounce((text: string) => calls.push(text), 100);
    search('c');
    wait(60);
    search('ca');
    wait(60);
    search('cat');
    wait(99);
    assert.deepStrictEqual(calls, []);
    wait(1);
    assert.deepStrictEqual(calls, ['cat']);
    wait(500);
    assert.deepStrictEqual(calls, ['cat']);
  });

  it('case 3: can be used again after it runs', () => {
    const calls: string[] = [];
    const search = debounce((text: string) => calls.push(text), 100);
    search('cat');
    wait(100);
    search('dog');
    wait(100);
    assert.deepStrictEqual(calls, ['cat', 'dog']);
  });

  it('case 4: passes every argument', () => {
    const calls: number[][] = [];
    const move = debounce((x: number, y: number) => calls.push([x, y]), 10);
    move(1, 2);
    wait(10);
    assert.deepStrictEqual(calls, [[1, 2]]);
  });

  it('case 5: two debounced functions do not share the wait', () => {
    const calls: string[] = [];
    const save = debounce(() => calls.push('save'), 100);
    const search = debounce(() => calls.push('search'), 100);
    save();
    search();
    wait(100);
    assert.deepStrictEqual(calls, ['save', 'search']);
  });

  it('case 6: cancel drops the waiting call, and only that one', () => {
    const calls: string[] = [];
    const search = debounce((text: string) => calls.push(text), 100);
    search.cancel();
    search('cat');
    wait(50);
    search.cancel();
    wait(500);
    assert.deepStrictEqual(calls, []);
    search('dog');
    wait(100);
    assert.deepStrictEqual(calls, ['dog']);
  });
});`,
    cases: [],
  },
};
