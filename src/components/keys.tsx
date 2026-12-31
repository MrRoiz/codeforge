import { Prose } from '@components/ui';
import { Box, type Key, Text } from 'ink';

/** A key and what it does, e.g. `['t', 'run tests']`. */
export type KeyHint = [key: string, label: string];

const QUIT_HINT: KeyHint = ['q', 'quit'];

/** One key with its label; `isPrimary` marks the suggested next step. */
export function KeyLabel({ hint, isPrimary = false }: { hint: KeyHint; isPrimary?: boolean }) {
  const [key, label] = hint;

  return (
    <Box flexShrink={0}>
      <Text bold={isPrimary} color="cyan">
        {key}
      </Text>
      <Text bold={isPrimary} dimColor={!isPrimary}>
        {' '}
        {label}
      </Text>
    </Box>
  );
}

/** A row of keys; the first one is the suggested next step. */
export function KeyRow({ hints }: { hints: KeyHint[] }) {
  return (
    <Box flexWrap="wrap" columnGap={3} flexShrink={1}>
      {hints.map((hint, i) => (
        <KeyLabel key={hint[0]} hint={hint} isPrimary={i === 0} />
      ))}
    </Box>
  );
}

/** The footer of a screen where `q` quits: its keys, with quit on the right. */
export function KeyBar({ hints }: { hints: KeyHint[] }) {
  return (
    <Box width="100%" justifyContent="space-between" columnGap={3}>
      <KeyRow hints={hints} />
      <KeyLabel hint={QUIT_HINT} />
    </Box>
  );
}

/** The answer a key gives to a `ConfirmPrompt`; null for any other key. */
export function readAnswer(input: string, key: Key): 'yes' | 'no' | null {
  if (input === 'y' || input === 'Y') {
    return 'yes';
  }
  if (input === 'n' || input === 'N' || key.escape) {
    return 'no';
  }
  return null;
}

/** Replaces the footer to confirm an action that can't be taken back. */
export function ConfirmPrompt({
  title,
  description,
  hints,
}: {
  title: string;
  description: string;
  hints: KeyHint[];
}) {
  return (
    <Box flexDirection="column">
      <Text bold color="yellow">
        {title}
      </Text>
      <Prose>{description}</Prose>
      <KeyRow hints={hints} />
    </Box>
  );
}
