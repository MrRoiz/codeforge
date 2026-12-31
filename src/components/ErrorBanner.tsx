import { errorAtom } from '@app/store';
import { Box, Text } from 'ink';
import { useAtomValue } from 'jotai';

/** The app-level error banner, shown directly under the header. */
export function ErrorBanner() {
  const error = useAtomValue(errorAtom);
  if (!error) {
    return null;
  }
  return (
    <Box marginTop={1} flexShrink={0}>
      <Text color="red" wrap="wrap">
        ✗ {error}
      </Text>
    </Box>
  );
}
