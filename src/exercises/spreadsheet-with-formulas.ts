import type { Exercise } from '@exercises/types';

export const spreadsheetWithFormulas: Exercise = {
  id: 'spreadsheet-with-formulas',
  name: 'Spreadsheet With Formulas',
  createdAt: '2026-12-30',
  difficulty: 'hard',
  type: 'Practical / Graph',
  time: '35-45 min',
  description:
    'Build the core of a spreadsheet. Implement the class `Spreadsheet`: `setCell(cell, content)` stores a number or a formula, and `getCell(cell)` returns the current value of a cell. A formula is a string like "=A1+B2+10": it adds up cells and whole numbers. When a cell changes, every formula that uses it changes too. A cell that was never set is worth 0. If a formula would make a cell depend on itself, directly or through others, `setCell` throws an `Error` and the sheet stays as it was.',
  examples: [
    {
      input:
        'setCell("A1",5), setCell("B1","=A1+10"), getCell("B1"), setCell("A1",7), getCell("B1")',
      output: '15, 17',
      explanation: 'B1 follows A1 when it changes.',
    },
    {
      input: 'setCell("A1","=B1"), setCell("B1","=A1+1")',
      output: 'the second call throws an Error',
      explanation: 'A1 already depends on B1, so B1 cannot depend on A1.',
    },
  ],
  constraints: [
    'A cell name is one letter from A to Z and a row from 1 to 99',
    'A formula starts with "=", has no spaces and joins its parts only with "+"',
    'The numbers in a formula are whole and not negative; setCell also takes other numbers',
    'At most 1000 calls to setCell and getCell',
  ],
  functionSignature: 'export class Spreadsheet',
  hints: [
    'Store what was typed and work out the value in getCell, so formulas are always up to date',
    'Cells and the cells they use form a directed graph',
    'Before accepting a formula, search from the cells it uses: if you reach the cell itself, there is a cycle',
    'Two formulas may use the same cell; that is not a cycle',
    'Check before you store, so a rejected formula leaves nothing to undo',
  ],
  stub: `export class Spreadsheet {
  setCell(cell: string, content: number | string): void {
    void cell;
    void content;
    throw new Error('Not implemented');
  }

  getCell(cell: string): number {
    void cell;
    throw new Error('Not implemented');
  }
}`,
  tests: {
    fileBody: `import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Spreadsheet } from './exercise.ts';

const sheetWith = (cells: Record<string, number | string>): Spreadsheet => {
  const sheet = new Spreadsheet();
  for (const [cell, content] of Object.entries(cells)) {
    sheet.setCell(cell, content);
  }
  return sheet;
};

describe('Spreadsheet With Formulas', () => {
  it('case 1: stores numbers, and an empty cell is 0', () => {
    const sheet = sheetWith({ A1: 5, B1: -2.5 });
    assert.strictEqual(sheet.getCell('A1'), 5);
    assert.strictEqual(sheet.getCell('B1'), -2.5);
    assert.strictEqual(sheet.getCell('C1'), 0);
  });

  it('case 2: adds up cells and numbers', () => {
    const sheet = sheetWith({ A1: 5, A2: 7, B1: '=A1+A2+10', B2: '=3', B3: '=A1+A1' });
    assert.strictEqual(sheet.getCell('B1'), 22);
    assert.strictEqual(sheet.getCell('B2'), 3);
    assert.strictEqual(sheet.getCell('B3'), 10);
  });

  it('case 3: follows changes through several formulas', () => {
    const sheet = sheetWith({ A1: 1, B1: '=A1+1', C1: '=B1+1' });
    assert.strictEqual(sheet.getCell('C1'), 3);
    sheet.setCell('A1', 10);
    assert.strictEqual(sheet.getCell('C1'), 12);
  });

  it('case 4: a formula can use a cell that is set later', () => {
    const sheet = sheetWith({ B1: '=A1+1' });
    assert.strictEqual(sheet.getCell('B1'), 1);
    sheet.setCell('A1', 4);
    assert.strictEqual(sheet.getCell('B1'), 5);
  });

  it('case 5: a cell cannot use itself', () => {
    const sheet = new Spreadsheet();
    assert.throws(() => sheet.setCell('A1', '=A1+1'), Error);
  });

  it('case 6: rejects a long cycle and stays as it was', () => {
    const sheet = sheetWith({ A1: 1, B1: '=A1', C1: '=B1' });
    assert.throws(() => sheet.setCell('A1', '=C1+1'), Error);
    assert.strictEqual(sheet.getCell('A1'), 1);
    assert.strictEqual(sheet.getCell('C1'), 1);
    sheet.setCell('A1', 2);
    assert.strictEqual(sheet.getCell('C1'), 2);
  });

  it('case 7: two ways to the same cell are not a cycle', () => {
    const sheet = sheetWith({ A1: 2, B1: '=A1', C1: '=A1', D1: '=B1+C1' });
    assert.strictEqual(sheet.getCell('D1'), 4);
  });

  it('case 8: a replaced formula no longer counts', () => {
    const sheet = sheetWith({ A1: 1, B1: '=A1' });
    sheet.setCell('B1', 3);
    sheet.setCell('A1', '=B1+1');
    assert.strictEqual(sheet.getCell('A1'), 4);
  });

  it('case 9: A1 and A11 are different cells', () => {
    const sheet = sheetWith({ A1: 5, A11: 100, B1: '=A11+A1' });
    assert.strictEqual(sheet.getCell('B1'), 105);
  });
});`,
    cases: [],
  },
};
