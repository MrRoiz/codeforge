import type { Difficulty } from '@exercises/types';
import { MAX_NOTE_LENGTH } from '@utils/state';
import { Box, Text, Transform } from 'ink';

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: 'green',
  medium: 'yellow',
  hard: 'red',
};

const DIFFICULTY_NAMES: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

const FACT_LABEL_COLUMNS = 13;

// biome-ignore lint/suspicious/noControlCharactersInRegex: matching the ANSI escape sequence
const LEADING_SPACE = /^((?:\u001b\[[0-9;]*m)*) /;

export function difficultyColor(difficulty: Difficulty): string {
  return DIFFICULTY_COLORS[difficulty];
}

export function difficultyName(difficulty: Difficulty): string {
  return DIFFICULTY_NAMES[difficulty];
}

export function DifficultyLabel({ difficulty }: { difficulty: Difficulty }) {
  return <Text color={difficultyColor(difficulty)}>{difficultyName(difficulty)}</Text>;
}

/**
 * A wrapped sentence or paragraph. Ink keeps the space it wraps at, which can
 * push the next line one column to the right, so drop it from every line.
 */
export function Prose({
  children,
  color,
  dimColor,
}: {
  children: string;
  color?: string;
  dimColor?: boolean;
}) {
  return (
    <Transform transform={(line) => line.replace(LEADING_SPACE, '$1')}>
      <Text color={color} dimColor={dimColor}>
        {children}
      </Text>
    </Transform>
  );
}

/** A slim line showing how much of `total` is `done`, `columns` cells wide. */
export function ProgressBar({
  done,
  total,
  columns,
  color,
  restColor = 'gray',
}: {
  done: number;
  total: number;
  columns: number;
  color: string;
  restColor?: string;
}) {
  const filled = total === 0 ? 0 : Math.round((done / total) * columns);

  return (
    <Text>
      <Text color={color}>{'━'.repeat(filled)}</Text>
      <Text color={restColor}>{'━'.repeat(columns - filled)}</Text>
    </Text>
  );
}

export interface FactRow {
  label: string;
  value: string;
  color?: string;
}

/** Aligned label and value rows. */
export function Facts({ rows }: { rows: FactRow[] }) {
  return (
    <Box flexDirection="column" flexShrink={0}>
      {rows.map(({ label, value, color }) => (
        <Box key={label}>
          <Box width={FACT_LABEL_COLUMNS} flexShrink={0}>
            <Text dimColor>{label}</Text>
          </Box>
          <Text color={color} wrap="wrap">
            {value}
          </Text>
        </Box>
      ))}
    </Box>
  );
}

export function attemptsLabel(attempts: number): string {
  return `${attempts} ${attempts === 1 ? 'attempt' : 'attempts'}`;
}

/** The text on one line, with every run of whitespace as a single space. */
export function singleLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Clip a note for display. Notes saved through the app are already capped; this
 * only shortens a longer one added by hand to state.json, without rewriting it.
 */
export function truncateNote(note: string): string {
  const flat = singleLine(note);
  return flat.length > MAX_NOTE_LENGTH ? `${flat.slice(0, MAX_NOTE_LENGTH).trimEnd()}…` : flat;
}
