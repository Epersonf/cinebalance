import type english from './locales/en.json';

/** English is the reference shape: every other catalog is type-checked against it. */
export type Messages = typeof english;
