import { useScreenInput } from '@app/hooks/useScreenInput';
import { Box, Text } from 'ink';
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface SelectItem<T> {
  /** stable identity for React list keys */
  key: string;
  label: string;
  value: T;
  /** drawn before the label, e.g. a solved tick */
  leading?: ReactNode;
  /** drawn after the label, e.g. a hint or extra columns */
  trailing?: ReactNode;
}

export const SELECTED_MARKER = '❯';
const SELECTED_COLOR = 'cyan';
export const MARKER_COLUMNS = 2;

interface SelectProps<T> {
  items: SelectItem<T>[];
  onSelect: (value: T) => void;
  onHighlight?: (value: T) => void;
  /** a text input has the letters, so only the arrows and enter act here */
  isTyping?: boolean;
  /** cap the height; the window follows the selection */
  maxRows?: number;
  /** a fixed label width, so `trailing` lines up; the label fills the row by default */
  labelColumns?: number;
}

export function Select<T>({
  items,
  onSelect,
  onHighlight,
  isTyping = false,
  maxRows = Number.POSITIVE_INFINITY,
  labelColumns,
}: SelectProps<T>) {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const lastInput = useRef<string | null>(null);

  // a windowed list gives its last row to the "more" counters
  const isWindowed = items.length > maxRows;
  const visibleCount = isWindowed ? Math.max(1, maxRows - 1) : items.length;
  const maxOffset = items.length - visibleCount;

  // Slide the window only when the selection leaves it, keeping it sticky.
  useLayoutEffect(() => {
    setOffset((prev) => {
      let next = prev;
      if (index < prev) {
        next = index;
      } else if (index >= prev + visibleCount) {
        next = index - visibleCount + 1;
      }
      return Math.max(0, Math.min(maxOffset, next));
    });
  }, [index, maxOffset, visibleCount]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: only re-notify when the selection moves
  useEffect(() => {
    const item = items[index];
    if (item && onHighlight) {
      onHighlight(item.value);
    }
  }, [index, items]);

  const moveBy = (delta: number) => setIndex((i) => (i + delta + items.length) % items.length);

  const handleLetter = (input: string, previousInput: string | null) => {
    if (input === 'k') {
      moveBy(-1);
    } else if (input === 'j') {
      moveBy(1);
    } else if (input === 'G') {
      setIndex(items.length - 1);
    } else if (input === 'g' && previousInput === 'g') {
      setIndex(0);
      lastInput.current = null;
    }
  };

  useScreenInput((input, key) => {
    const previousInput = lastInput.current;
    lastInput.current = input;

    if (items.length === 0) {
      return;
    }

    if (key.upArrow) {
      moveBy(-1);
    } else if (key.downArrow) {
      moveBy(1);
    } else if (key.return) {
      onSelect(items[index].value);
    } else if (!isTyping) {
      handleLetter(input, previousInput);
    }
  });

  const visible = items.slice(offset, offset + visibleCount);
  const hiddenBelow = items.length - (offset + visible.length);

  return (
    <Box flexDirection="column" flexShrink={0}>
      {visible.map((item, i) => {
        const isSelected = offset + i === index;
        return (
          <Box key={item.key}>
            <Box width={MARKER_COLUMNS} flexShrink={0}>
              <Text color={SELECTED_COLOR}>{isSelected ? SELECTED_MARKER : ' '}</Text>
            </Box>
            {item.leading}
            <Box width={labelColumns} flexGrow={labelColumns === undefined ? 1 : 0}>
              <Text
                bold={isSelected}
                color={isSelected ? SELECTED_COLOR : undefined}
                wrap="truncate-end"
              >
                {item.label}
              </Text>
            </Box>
            {item.trailing}
          </Box>
        );
      })}

      {isWindowed ? (
        <Box marginLeft={MARKER_COLUMNS} columnGap={3}>
          {offset > 0 ? <Text dimColor>↑ {offset} more</Text> : null}
          {hiddenBelow > 0 ? <Text dimColor>↓ {hiddenBelow} more</Text> : null}
        </Box>
      ) : null}
    </Box>
  );
}
