import type { Exercise } from '@exercises/types';

export const networkDelayTime: Exercise = {
  id: 'network-delay-time',
  name: 'Network Delay Time',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Graphs / Shortest Path',
  time: '25-35 min',
  description:
    'A network has `n` servers numbered from 1 to `n`. Each `links[i] = [from, to, ms]` is a one-way link that takes `ms` milliseconds. The server `source` sends a message, and every server forwards it on all its links as soon as it arrives. Return how many milliseconds pass until every server has the message, or -1 if some server never gets it.',
  examples: [
    {
      input: 'links = [[1,2,4],[1,3,1],[3,2,1]], n = 3, source = 1',
      output: '2',
      explanation: 'Server 2 hears it through server 3 (1 + 1) before the direct link (4).',
    },
    {
      input: 'links = [[1,2,1]], n = 2, source = 2',
      output: '-1',
      explanation: 'The link only goes from 1 to 2.',
    },
  ],
  constraints: [
    '1 <= source <= n <= 100',
    '0 <= links.length <= 6000',
    '1 <= from, to <= n, and from is not to',
    '0 <= ms <= 100',
    'There is at most one link from one server to another',
  ],
  functionSignature:
    'export function networkDelayTime(links: number[][], n: number, source: number): number',
  hints: [
    'You need the shortest time to each server; the answer is the longest of those',
    'The path with the fewest links is not always the fastest, so a plain BFS is not enough',
    "Dijkstra's algorithm: always continue from the server with the lowest known time",
    'With at most 100 servers, finding that server with a loop is fine; a min-heap scales better',
  ],
  tests: {
    cases: [
      {
        input: [
          [
            [1, 2, 4],
            [1, 3, 1],
            [3, 2, 1],
          ],
          3,
          1,
        ],
        expected: 2,
      },
      { input: [[[1, 2, 1]], 2, 2], expected: -1 },
      { input: [[[1, 2, 1]], 2, 1], expected: 1 },
      { input: [[], 1, 1], expected: 0 },
      // server 3 is never reached
      { input: [[[1, 2, 5]], 3, 1], expected: -1 },
      // a faster way to 2 is found late, and makes 4 faster too
      {
        input: [
          [
            [1, 2, 10],
            [2, 4, 1],
            [1, 3, 2],
            [3, 2, 3],
          ],
          4,
          1,
        ],
        expected: 6,
      },
      // a slower way to 3 is found after the fastest one
      {
        input: [
          [
            [1, 2, 1],
            [1, 3, 4],
            [2, 3, 10],
          ],
          3,
          1,
        ],
        expected: 4,
      },
      // the message goes round in a circle
      {
        input: [
          [
            [1, 2, 1],
            [2, 3, 1],
            [3, 1, 1],
          ],
          3,
          2,
        ],
        expected: 2,
      },
      // two servers hear it at the same time
      {
        input: [
          [
            [1, 2, 3],
            [1, 3, 3],
          ],
          3,
          1,
        ],
        expected: 3,
      },
      // a link can take no time
      {
        input: [
          [
            [1, 2, 0],
            [2, 3, 2],
          ],
          3,
          1,
        ],
        expected: 2,
      },
    ],
  },
};
