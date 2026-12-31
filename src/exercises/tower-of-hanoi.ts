import type { Exercise } from '@exercises/types';

export const towerOfHanoi: Exercise = {
  id: 'tower-of-hanoi',
  name: 'Tower of Hanoi',
  createdAt: '2026-12-30',
  difficulty: 'medium',
  type: 'Recursion',
  time: '20-30 min',
  description:
    'There are three towers, A, B and C. Tower A holds `disks` disks of different sizes, with the largest at the bottom and the smallest on top. Move them all to tower C, one at a time: you can only take the top disk of a tower, and you can never put a disk on a smaller one. Return the shortest list of moves, each one as `[from, to]`.',
  examples: [
    {
      input: 'disks = 2',
      output: '[["A","B"],["A","C"],["B","C"]]',
      explanation: 'The small disk waits on B while the large one goes to C.',
    },
    { input: 'disks = 1', output: '[["A","C"]]' },
  ],
  constraints: ['1 <= disks <= 10'],
  functionSignature: 'export function hanoi(disks: number): [string, string][]',
  hints: [
    'The largest disk can only move when all the others are out of the way, on tower B',
    'Moving those others to B is the same puzzle with one disk less and another destination',
    'Write a helper that receives the number of disks and the from, to and spare towers',
    'Move n - 1 disks to the spare tower, then the largest one, then the n - 1 on top of it: 2^n - 1 moves',
  ],
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { hanoi } from './exercise.ts';

// plays the moves, checking the rules, and returns how the towers end up
const play = (disks: number, moves: [string, string][]): Record<string, number[]> => {
  const towers: Record<string, number[]> = { A: [], B: [], C: [] };
  for (let disk = disks; disk >= 1; disk--) {
    towers.A.push(disk);
  }

  moves.forEach(([from, to], i) => {
    const move = \`move \${i + 1}, from \${from} to \${to}\`;
    assert.ok(towers[from] && towers[to], \`\${move}: the towers are A, B and C\`);

    const disk = towers[from].pop();
    assert.ok(disk !== undefined, \`\${move}: tower \${from} is empty\`);

    const below = towers[to].at(-1) ?? Number.POSITIVE_INFINITY;
    assert.ok(disk < below, \`\${move}: disk \${disk} cannot go on disk \${below}\`);
    towers[to].push(disk);
  });
  return towers;
};

const checkSolves = (disks: number, fewestMoves: number) => {
  const moves = hanoi(disks);
  const towers = play(disks, moves);
  assert.deepStrictEqual([towers.A, towers.B], [[], []], 'every disk must end on tower C');
  assert.strictEqual(moves.length, fewestMoves);
};

describe('Tower of Hanoi', () => {
  it('case 1: one disk goes straight to C', () => {
    assert.deepStrictEqual(hanoi(1), [['A', 'C']]);
  });

  it('case 2: two disks use B', () => {
    assert.deepStrictEqual(hanoi(2), [['A', 'B'], ['A', 'C'], ['B', 'C']]);
  });

  it('case 3: three disks in 7 moves', () => {
    checkSolves(3, 7);
  });

  it('case 4: four disks in 15 moves', () => {
    checkSolves(4, 15);
  });

  it('case 5: ten disks in 1023 moves', () => {
    checkSolves(10, 1023);
  });
});`,
    cases: [],
  },
};
