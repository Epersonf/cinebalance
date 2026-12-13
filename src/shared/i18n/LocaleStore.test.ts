import { DocumentLocale } from './DocumentLocale';
import { Locale } from './Locale';
import { LocaleStore } from './LocaleStore';
import { Template } from './Template';

it('remembers the chosen language and publishes it', () => {
  const store = new LocaleStore(localStorage, ['en']);
  let published = 0;
  store.changes.subscribe(() => (published += 1));
  store.select(Locale.Ja);
  expect(published).toBe(1);
  expect(new LocaleStore(localStorage, ['en']).current).toBe(Locale.Ja);
});

it('sets the page language and direction', () => {
  DocumentLocale.apply(Locale.Ar);
  expect(document.documentElement.lang).toBe('ar');
  expect(document.documentElement.dir).toBe('rtl');
});

it('fills placeholders', () => {
  expect(Template.fill('{name}: {count}', { name: 'Ana', count: 2 })).toBe('Ana: 2');
});
