import { growthCurve } from '@utils/growthCurve';
import { Box, Text } from 'ink';

const CURVE_COLUMNS = 26;
const CURVE_ROWS = 5;

/** A small chart of how a Big-O class grows; nothing when the class is unknown. */
export function GrowthCurve({ label }: { label: string }) {
  const curve = growthCurve({ label, columns: CURVE_COLUMNS, rows: CURVE_ROWS });
  if (!curve) {
    return null;
  }

  return (
    <Box
      flexShrink={0}
      alignSelf="flex-start"
      borderStyle="single"
      borderColor="gray"
      borderTop={false}
      borderRight={false}
    >
      <Text color="magenta">{curve.join('\n')}</Text>
    </Box>
  );
}
