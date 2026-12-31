// Draws a time in large digits. Each glyph is a 5-pixel-tall bitmap; half-block
// characters fit two pixel rows in one terminal row, so a clock is 3 rows tall.
const PIXEL_ROWS = 5;
const PIXEL = '#';

const GLYPHS: Record<string, readonly string[]> = {
  '0': ['###', '#.#', '#.#', '#.#', '###'],
  '1': ['##.', '.#.', '.#.', '.#.', '###'],
  '2': ['###', '..#', '###', '#..', '###'],
  '3': ['###', '..#', '###', '..#', '###'],
  '4': ['#.#', '#.#', '###', '..#', '..#'],
  '5': ['###', '#..', '###', '..#', '###'],
  '6': ['###', '#..', '###', '#.#', '###'],
  '7': ['###', '..#', '..#', '..#', '..#'],
  '8': ['###', '#.#', '###', '#.#', '###'],
  '9': ['###', '#.#', '###', '..#', '###'],
  ':': ['.', '#', '.', '#', '.'],
};

function halfBlock({ top, bottom }: { top: boolean; bottom: boolean }): string {
  if (top && bottom) {
    return '█';
  }
  if (top) {
    return '▀';
  }
  return bottom ? '▄' : ' ';
}

/** One terminal row of a glyph, covering the pixel rows `pixelRow` and the next. */
function glyphRow(glyph: readonly string[], pixelRow: number): string {
  const topPixels = glyph[pixelRow];
  const bottomPixels = glyph[pixelRow + 1] ?? '';

  return [...topPixels]
    .map((pixel, column) =>
      halfBlock({ top: pixel === PIXEL, bottom: bottomPixels[column] === PIXEL }),
    )
    .join('');
}

/** The terminal rows that spell `time` (digits and colons, e.g. `12:08`). */
export function clockDigits(time: string): string[] {
  const glyphs = [...time].map((char) => {
    const glyph = GLYPHS[char];
    if (!glyph) {
      throw new Error(`No clock digit for "${char}" in "${time}"`);
    }
    return glyph;
  });

  const rows: string[] = [];
  for (let pixelRow = 0; pixelRow < PIXEL_ROWS; pixelRow += 2) {
    rows.push(glyphs.map((glyph) => glyphRow(glyph, pixelRow)).join(' '));
  }
  return rows;
}
