import { type KeyHint, KeyRow } from '@components/keys';
import { Field, TextInput } from '@components/TextInput';
import { MAX_NOTE_LENGTH } from '@utils/state';
import { Box, Text } from 'ink';
import { useState } from 'react';

const HINTS: KeyHint[] = [
  ['enter', 'save'],
  ['ctrl+u', 'clear'],
  ['esc', 'cancel'],
];

/** Replaces the footer while the user writes the exercise's one-line note. */
export function NoteEditor({
  note,
  onSave,
  onCancel,
}: {
  note: string;
  onSave: (note: string) => void;
  onCancel: () => void;
}) {
  // a note is one line and capped; collapse any stray whitespace/newlines
  const [draft, setDraft] = useState(() =>
    note.replace(/\s+/g, ' ').trim().slice(0, MAX_NOTE_LENGTH),
  );
  const isFull = draft.length >= MAX_NOTE_LENGTH;

  return (
    <Box flexDirection="column">
      <Box justifyContent="space-between">
        <Text bold>Your note</Text>
        <Text dimColor={!isFull} color={isFull ? 'red' : undefined}>
          {draft.length}/{MAX_NOTE_LENGTH}
        </Text>
      </Box>
      <Field>
        <TextInput
          value={draft}
          onChange={setDraft}
          onSubmit={onSave}
          onCancel={onCancel}
          placeholder="e.g. reuse the two-pointer window"
          maxLength={MAX_NOTE_LENGTH}
        />
      </Field>
      <KeyRow hints={HINTS} />
    </Box>
  );
}
