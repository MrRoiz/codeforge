#!/usr/bin/env node
import { App } from '@app/App';
import { isVersionRequest, VERSION } from '@utils/cli';
import { enterFullScreen, exitFullScreen } from '@utils/screen';
import { render } from 'ink';
import { Provider } from 'jotai';

if (isVersionRequest(process.argv.slice(2))) {
  console.log(VERSION);
  process.exit(0);
}

if (!process.stdin.isTTY) {
  console.error('codeforge is an interactive TUI — run it directly in a terminal.');
  process.exit(1);
}

enterFullScreen();

const app = render(
  <Provider>
    <App />
  </Provider>,
);

process.on('exit', exitFullScreen);
process.on('SIGINT', () => process.exit(0));
process.on('SIGTERM', () => process.exit(0));

app.waitUntilExit().then(exitFullScreen);
