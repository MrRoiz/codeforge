import { formatDuration } from '@components/ui';
import { clockDigits } from '@utils/clockDigits';
import { Box, Text } from 'ink';

/** A time in large digits, with a caption under it. */
export function Clock({
  timeMs,
  caption,
  color,
  isHighlighted = false,
}: {
  timeMs: number;
  caption: string;
  color: string;
  /** draws the caption as good news instead of a plain label */
  isHighlighted?: boolean;
}) {
  return (
    <Box flexDirection="column" flexShrink={0}>
      <Text color={color}>{clockDigits(formatDuration(timeMs)).join('\n')}</Text>
      <Text
        bold={isHighlighted}
        dimColor={!isHighlighted}
        color={isHighlighted ? color : undefined}
      >
        {caption}
      </Text>
    </Box>
  );
}
