import { BIG_O, productDegree } from '@utils/complexity/labels';

// Every curve shares these limits, so the shapes can be compared: work past the
// top is cut off, which makes a steep class visibly leave the chart.
const MAX_INPUT = 8;
const MAX_WORK = 32;

// A braille character is a grid of 2 by 4 dots, one bit each.
const CELL_DOT_COLUMNS = 2;
const CELL_DOT_ROWS = 4;
const BRAILLE_BLANK = 0x2800;
const DOT_BITS = [
  [0x01, 0x08],
  [0x02, 0x10],
  [0x04, 0x20],
  [0x40, 0x80],
];

type Growth = (inputSize: number) => number;

/** The function behind a Big-O label, or null when the label has no known growth. */
function growthOf(label: string): Growth | null {
  switch (label) {
    case BIG_O.constant:
      return () => 1;
    case BIG_O.logarithmic:
      return (n) => Math.log2(n + 1);
    case BIG_O.linearithmic:
      return (n) => n * Math.log2(n + 1);
    default: {
      const degree = productDegree(label);
      return degree === null ? null : (n) => n ** degree;
    }
  }
}

/**
 * Draws how the work of a Big-O class grows with its input, as lines of text
 * from top to bottom. Returns null for a label it cannot draw, like `O(?)`.
 */
export function growthCurve({
  label,
  columns,
  rows,
}: {
  label: string;
  columns: number;
  rows: number;
}): string[] | null {
  const growth = growthOf(label);
  if (!growth) {
    return null;
  }

  const cells = Array.from({ length: rows }, () => new Array<number>(columns).fill(0));
  const lastDotColumn = columns * CELL_DOT_COLUMNS - 1;
  const topDot = rows * CELL_DOT_ROWS - 1;

  const setDot = (dotColumn: number, height: number) => {
    const dotRow = topDot - height;
    const row = Math.floor(dotRow / CELL_DOT_ROWS);
    const column = Math.floor(dotColumn / CELL_DOT_COLUMNS);
    cells[row][column] |= DOT_BITS[dotRow % CELL_DOT_ROWS][dotColumn % CELL_DOT_COLUMNS];
  };

  let previousHeight: number | null = null;
  for (let dotColumn = 0; dotColumn <= lastDotColumn; dotColumn++) {
    const work = growth((MAX_INPUT * dotColumn) / lastDotColumn);
    const height = Math.round((work / MAX_WORK) * topDot);

    // join steep steps with a vertical run of dots, so the line has no gaps
    const start: number = previousHeight === null ? height : Math.min(previousHeight + 1, height);
    for (let dot = start; dot <= Math.min(height, topDot); dot++) {
      setDot(dotColumn, dot);
    }
    previousHeight = height;
  }

  return cells.map((row) =>
    row.map((bits) => (bits === 0 ? ' ' : String.fromCharCode(BRAILLE_BLANK + bits))).join(''),
  );
}
