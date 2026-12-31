import assert from 'node:assert/strict';
import { PassThrough } from 'node:stream';
import { type TestContext, test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { quitPromptOpenAtom } from '@app/store';
import { GlobalKeys } from '@components/GlobalKeys';
import { render } from 'ink';
import { createStore, Provider } from 'jotai';
import { createElement, type ReactElement } from 'react';
import { ConfirmModal } from './index.js';

// Long enough for Ink to tell a lone escape from the start of a longer sequence.
const KEY_SETTLE_MS = 60;
const ESCAPE = '\u001b';
const ENTER = '\r';

/** Renders in a fake terminal and returns a function that presses a key in it. */
async function renderInTerminal(t: TestContext, element: ReactElement) {
  const noop = () => {};
  const stdin = Object.assign(new PassThrough(), {
    isTTY: true,
    setRawMode: noop,
    ref: noop,
    unref: noop,
  });
  const stdout = Object.assign(new PassThrough(), { columns: 100, rows: 30 });
  stdout.resume();

  const app = render(element, {
    stdin: stdin as unknown as NodeJS.ReadStream,
    stdout: stdout as unknown as NodeJS.WriteStream,
    patchConsole: false,
  });
  t.after(() => app.unmount());
  await delay(KEY_SETTLE_MS);

  return async (key: string) => {
    stdin.write(key);
    await delay(KEY_SETTLE_MS);
  };
}

/** A modal that writes down every answer it gets. */
function recordingModal() {
  const answers: string[] = [];
  const modal = createElement(ConfirmModal, {
    title: 'Reset?',
    description: 'This deletes something.',
    acceptLabel: 'reset',
    declineLabel: 'cancel',
    onAccept: () => answers.push('accept'),
    onDecline: () => answers.push('decline'),
  });
  return { answers, modal };
}

test('y accepts, in either case', async (t) => {
  const { answers, modal } = recordingModal();
  const press = await renderInTerminal(t, modal);

  await press('y');
  await press('Y');
  assert.deepEqual(answers, ['accept', 'accept']);
});

test('n and esc decline', async (t) => {
  const { answers, modal } = recordingModal();
  const press = await renderInTerminal(t, modal);

  await press('n');
  await press('N');
  await press(ESCAPE);
  assert.deepEqual(answers, ['decline', 'decline', 'decline']);
});

test('no other key answers', async (t) => {
  const { answers, modal } = recordingModal();
  const press = await renderInTerminal(t, modal);

  for (const key of [ENTER, ' ', 'q', 't', 's', 'x']) {
    await press(key);
  }
  assert.deepEqual(answers, []);
});

test('q asks to quit, except while a modal is open', async (t) => {
  const quitPromptAfterQ = async (modal: ReactElement | null) => {
    const store = createStore();
    const screen = createElement(Provider, { store }, createElement(GlobalKeys), modal);
    const press = await renderInTerminal(t, screen);
    await press('q');
    return store.get(quitPromptOpenAtom);
  };

  assert.equal(await quitPromptAfterQ(null), true);
  assert.equal(await quitPromptAfterQ(recordingModal().modal), false);
});
