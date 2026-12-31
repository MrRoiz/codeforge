import type { Exercise } from '@exercises/types';

export const promisePool: Exercise = {
  id: 'promise-pool',
  name: 'Promise Pool',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Practical / Async',
  time: '20-30 min',
  description:
    'You have many downloads to make, but the server only accepts a few at once. `tasks` is an array of functions that start some work and return a promise. Run them all with at most `limit` in progress at any moment, starting the next one, in order, as soon as another finishes. Return a promise with the results in the same order as the tasks. If a task fails, reject with its error and start no more tasks.',
  examples: [
    {
      input: 'tasks = [300 ms -> "a", 100 ms -> "b", 100 ms -> "c"], limit = 2',
      output: '["a","b","c"]',
      explanation:
        'a and b start together; c starts when b finishes at 100 ms. The results keep the order of the tasks, although b and c finish first.',
    },
    { input: 'tasks = [], limit = 3', output: '[]' },
  ],
  constraints: [
    '0 <= tasks.length <= 1000',
    '1 <= limit <= 1000',
    'Every task returns a promise and never throws by itself',
  ],
  functionSignature:
    'export function runPool<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]>',
  hints: [
    'Promise.all on every task starts them all at once',
    'Running them in groups of `limit` wastes time: the whole group waits for its slowest task',
    'Start `limit` workers, each one taking the next task until there are none left',
    'Save each result at the index of its task, not in the order they finish',
  ],
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { runPool } from './exercise.ts';

// tasks that finish only when the test says so, and remember when they started
const controlledTasks = (names: string[]) => {
  const started: string[] = [];
  const running = new Map<string, PromiseWithResolvers<string>>();

  const tasks = names.map((name) => () => {
    const task = Promise.withResolvers<string>();
    started.push(name);
    running.set(name, task);
    return task.promise;
  });

  const find = (name: string) => {
    const task = running.get(name);
    assert.ok(task, \`task \${name} should have started by now\`);
    return task;
  };
  const finish = (name: string) => find(name).resolve(name);
  const fail = (name: string, error: Error) => find(name).reject(error);
  return { tasks, started, finish, fail };
};

describe('Promise Pool', () => {
  it('case 1: gives the results in the order of the tasks', async () => {
    const { tasks, finish } = controlledTasks(['a', 'b', 'c']);
    const results = runPool(tasks, 3);
    await nextTurn();
    finish('c');
    await nextTurn();
    finish('a');
    await nextTurn();
    finish('b');
    assert.deepStrictEqual(await results, ['a', 'b', 'c']);
  });

  it('case 2: never goes over the limit', async () => {
    let running = 0;
    let mostAtOnce = 0;
    const tasks = Array.from({ length: 10 }, (_, i) => async () => {
      running += 1;
      mostAtOnce = Math.max(mostAtOnce, running);
      await nextTurn();
      running -= 1;
      return i;
    });
    assert.deepStrictEqual(await runPool(tasks, 3), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.strictEqual(mostAtOnce, 3);
  });

  it('case 3: starts the next task as soon as one finishes', async () => {
    const { tasks, started, finish } = controlledTasks(['a', 'b', 'c', 'd']);
    const results = runPool(tasks, 2);
    await nextTurn();
    assert.deepStrictEqual(started, ['a', 'b']);
    finish('b');
    await nextTurn();
    assert.deepStrictEqual(started, ['a', 'b', 'c']);
    finish('c');
    await nextTurn();
    assert.deepStrictEqual(started, ['a', 'b', 'c', 'd']);
    finish('a');
    finish('d');
    assert.deepStrictEqual(await results, ['a', 'b', 'c', 'd']);
  });

  it('case 4: no tasks', async () => {
    assert.deepStrictEqual(await runPool([], 3), []);
  });

  it('case 5: a limit above the number of tasks', async () => {
    const tasks = [async () => 1, async () => 2];
    assert.deepStrictEqual(await runPool(tasks, 10), [1, 2]);
  });

  it('case 6: rejects with the error and starts no more tasks', async () => {
    const { tasks, started, finish, fail } = controlledTasks(['a', 'b', 'c', 'd']);
    const outcome = runPool(tasks, 2).then(
      () => 'resolved',
      (error: Error) => error.message,
    );
    await nextTurn();
    fail('a', new Error('server down'));
    assert.strictEqual(await outcome, 'server down');
    finish('b');
    await nextTurn();
    assert.deepStrictEqual(started, ['a', 'b']);
  });

  it('case 7: keeps results like 0 and undefined', async () => {
    const tasks = [async () => 0, async () => undefined, async () => ''];
    assert.deepStrictEqual(await runPool<unknown>(tasks, 1), [0, undefined, '']);
  });
});`,
    cases: [],
  },
};
