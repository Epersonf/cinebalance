import { Locale } from './Locale';
import { LocaleDetector } from './LocaleDetector';

it.each([
  [null, ['pt-BR'], Locale.Pt],
  [null, ['zh-Hant-TW', 'en'], Locale.Zh],
  [null, ['nl-NL', 'ko-KR'], Locale.Ko],
  [null, ['nl'], Locale.En],
  ['ar', ['pt'], Locale.Ar],
  ['xx', ['fr'], Locale.Fr],
])('picks a language from saved %s and browser %s', (saved, preferred, expected) => {
  expect(LocaleDetector.detect(saved, preferred)).toBe(expected);
});
