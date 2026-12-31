import type { Exercise } from '@exercises/types';

export const slidingWindowRateLimiter: Exercise = {
  id: 'sliding-window-rate-limiter',
  name: 'Sliding Window Rate Limiter',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Practical / Sliding Window',
  time: '20-30 min',
  description:
    'An API lets each client make only so many requests in a period of time. Implement the class `RateLimiter`: the constructor takes `limit` and `windowMs`, and `allow(client, nowMs)` returns whether that client may make a request at that moment. A request is allowed when the client had fewer than `limit` allowed requests in the last `windowMs` milliseconds. One made exactly `windowMs` ago no longer counts, and neither do refused requests. Clients do not affect each other.',
  examples: [
    {
      input:
        'limit = 2, windowMs = 1000: allow("ana",0), allow("ana",400), allow("ana",900), allow("ana",1000)',
      output: 'true, true, false, true',
      explanation: 'At 900 both requests still count; at 1000 the first one is out of the window.',
    },
  ],
  constraints: [
    '1 <= limit <= 1000',
    '1 <= windowMs <= 10^6',
    'nowMs is a whole number that never goes down from one call to the next',
    'At most 10^5 calls to allow',
  ],
  functionSignature: 'export class RateLimiter',
  hints: [
    'Counting requests per fixed second is not enough: a client could use the limit twice around the change of second',
    'Keep the times of the allowed requests of each client in a map',
    'On each call, first drop the times that are out of the window',
    'The times are already in order, so the old ones are always at the front of the queue',
  ],
  stub: `export class RateLimiter {
  constructor(limit: number, windowMs: number) {
    void limit;
    void windowMs;
  }

  allow(client: string, nowMs: number): boolean {
    void client;
    void nowMs;
    throw new Error('Not implemented');
  }
}`,
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { RateLimiter } from './exercise.ts';

// what a single client is answered at each of those times
const answers = (limiter: RateLimiter, times: number[]): boolean[] =>
  times.map((nowMs) => limiter.allow('ana', nowMs));

describe('Sliding Window Rate Limiter', () => {
  it('case 1: refuses once the limit is reached', () => {
    const limiter = new RateLimiter(2, 1000);
    assert.deepStrictEqual(answers(limiter, [0, 400, 900]), [true, true, false]);
  });

  it('case 2: a request exactly one window old no longer counts', () => {
    const limiter = new RateLimiter(1, 1000);
    assert.deepStrictEqual(answers(limiter, [5, 1004, 1005]), [true, false, true]);
  });

  it('case 3: the window slides instead of starting again', () => {
    const limiter = new RateLimiter(2, 1000);
    const times = [900, 950, 1000, 1100, 1900, 1949, 1950];
    assert.deepStrictEqual(answers(limiter, times), [true, true, false, false, true, false, true]);
  });

  it('case 4: refused requests do not count', () => {
    const limiter = new RateLimiter(1, 1000);
    assert.deepStrictEqual(answers(limiter, [0, 500, 999, 1000]), [true, false, false, true]);
  });

  it('case 5: each client has its own limit', () => {
    const limiter = new RateLimiter(1, 1000);
    assert.strictEqual(limiter.allow('ana', 0), true);
    assert.strictEqual(limiter.allow('bruno', 0), true);
    assert.strictEqual(limiter.allow('ana', 1), false);
    assert.strictEqual(limiter.allow('bruno', 1), false);
  });

  it('case 6: several requests at the same moment', () => {
    const limiter = new RateLimiter(3, 10);
    assert.deepStrictEqual(answers(limiter, [7, 7, 7, 7, 17]), [true, true, true, false, true]);
  });

  it('case 7: separate limiters do not share anything', () => {
    new RateLimiter(1, 1000).allow('ana', 0);
    assert.strictEqual(new RateLimiter(1, 1000).allow('ana', 0), true);
  });
});`,
    cases: [],
  },
};
