import { useCapturedInput } from '@app/hooks/useCapturedInput';
import { useFrameSize } from '@app/hooks/useFrameSize';
import { type KeyHint, KeyRow } from '@components/keys';
import { Prose } from '@components/ui';
import { Box, Text } from 'ink';

const MODAL_COLUMNS = 56;
// More rows than any modal needs; the box clips the rest.
const BACKDROP_ROWS = 20;

/** Blanks out the screen behind the modal, whatever the terminal's background is. */
function Backdrop({ columns }: { columns: number }) {
  const blankRow = ' '.repeat(columns);
  const blankRows = Array.from({ length: BACKDROP_ROWS }, () => blankRow);

  return (
    <Box position="absolute" top={0} left={0} width={columns}>
      <Text>{blankRows.join('\n')}</Text>
    </Box>
  );
}

/**
 * Asks before an action that can't be taken back. It has the keyboard while it is
 * on screen (`y` accepts, `n` or `esc` declines), so the screen behind it must
 * stop listening. Pass it to `ScreenFrame` as its `modal`.
 */
export function ConfirmModal({
  title,
  description,
  acceptLabel,
  declineLabel,
  onAccept,
  onDecline,
}: {
  title: string;
  description: string;
  acceptLabel: string;
  declineLabel: string;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const frame = useFrameSize();
  const columns = Math.min(MODAL_COLUMNS, frame.columns);

  const hints: KeyHint[] = [
    ['y', acceptLabel],
    ['n', declineLabel],
  ];

  useCapturedInput((input, key) => {
    const letter = input.toLowerCase();

    if (letter === 'y') {
      onAccept();
    } else if (letter === 'n' || key.escape) {
      onDecline();
    }
  });

  return (
    <Box
      flexDirection="column"
      flexShrink={0}
      width={columns}
      overflow="hidden"
      borderStyle="round"
      borderColor="yellow"
      paddingX={2}
      paddingY={1}
      rowGap={1}
    >
      <Backdrop columns={columns} />
      <Text bold color="yellow">
        {title}
      </Text>
      <Prose>{description}</Prose>
      <KeyRow hints={hints} />
    </Box>
  );
}
