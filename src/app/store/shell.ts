import type { UpdateInfo } from '@utils/updates';
import { atom } from 'jotai';

/** App-level error, rendered by the banner under the header. */
export const errorAtom = atom<string | null>(null);

/** A one-line note shown on the home screen (e.g. after saving settings). */
export const statusAtom = atom<string | undefined>(undefined);

/** True while a text field or a modal owns the keyboard; the app-wide keys stay off. */
export const keyboardCapturedAtom = atom(false);

/** True while the app asks whether to quit; the screens' own keys stay off. */
export const quitPromptOpenAtom = atom(false);

/** The newer published version, once the startup check finds one. */
export const updateInfoAtom = atom<UpdateInfo | null>(null);
