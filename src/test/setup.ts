import { ActiveLocale } from '../shared/i18n/ActiveLocale';
import { Locale } from '../shared/i18n/Locale';
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

// jsdom has no layout, so scrolling is a no-op.
window.scrollTo = () => {};

// The screen tests read the Portuguese copy.
Object.defineProperty(navigator, 'languages', { value: ['pt-BR'], configurable: true });
beforeEach(() => {
  ActiveLocale.current = Locale.Pt;
});
