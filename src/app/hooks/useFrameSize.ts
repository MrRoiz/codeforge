import { useTerminalSize } from '@app/hooks/useTerminalSize';

export const PAGE_PADDING_COLUMNS = 2;
export const PAGE_PADDING_ROWS = 1;
export const ASIDE_COLUMNS = 32;
export const ASIDE_GAP_COLUMNS = 2;

// Wider than this, text lines get too long to read comfortably.
const MAX_FRAME_COLUMNS = 120;
// Narrower than this, a side panel would squeeze the main content.
const ASIDE_MIN_COLUMNS = 96;
// The header and the footer, with the blank row that separates each.
const HEADER_AND_FOOTER_ROWS = 4;

export interface FrameSize {
  /** the whole frame, padding included */
  columns: number;
  rows: number;
  /** what is left for a screen's content, beside the panel when it shows */
  contentColumns: number;
  contentRows: number;
  /** whether there is room for the side panel */
  hasAside: boolean;
}

/** The size every screen draws in: the terminal, capped to a readable width. */
export function useFrameSize(): FrameSize {
  const terminal = useTerminalSize();

  const columns = Math.min(terminal.columns, MAX_FRAME_COLUMNS);
  const hasAside = columns >= ASIDE_MIN_COLUMNS;
  const asideColumns = hasAside ? ASIDE_COLUMNS + ASIDE_GAP_COLUMNS : 0;

  return {
    columns,
    rows: terminal.rows,
    contentColumns: columns - PAGE_PADDING_COLUMNS * 2 - asideColumns,
    contentRows: terminal.rows - PAGE_PADDING_ROWS * 2 - HEADER_AND_FOOTER_ROWS,
    hasAside,
  };
}
