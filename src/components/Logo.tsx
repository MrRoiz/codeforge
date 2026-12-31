import { Box, Text } from 'ink';

const LOGO_LINES = [
  ' ██████╗ ██████╗ ██████╗ ███████╗███████╗ ██████╗ ██████╗  ██████╗ ███████╗',
  '██╔════╝██╔═══██╗██╔══██╗██╔════╝██╔════╝██╔═══██╗██╔══██╗██╔════╝ ██╔════╝',
  '██║     ██║   ██║██║  ██║█████╗  █████╗  ██║   ██║██████╔╝██║  ███╗█████╗  ',
  '██║     ██║   ██║██║  ██║██╔══╝  ██╔══╝  ██║   ██║██╔══██╗██║   ██║██╔══╝  ',
  '╚██████╗╚██████╔╝██████╔╝███████╗██║     ╚██████╔╝██║  ██║╚██████╔╝███████╗',
  ' ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝╚═╝      ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝',
];

export const LOGO_COLUMNS = LOGO_LINES[0].length;

function logoColor(index: number): string {
  if (index < 2) {
    return 'cyanBright';
  }
  if (index < 4) {
    return 'cyan';
  }
  return 'blueBright';
}

export function Logo() {
  return (
    <Box flexDirection="column" flexShrink={0}>
      {LOGO_LINES.map((line, i) => (
        <Text key={line} color={logoColor(i)} wrap="truncate-end">
          {line}
        </Text>
      ))}
    </Box>
  );
}
