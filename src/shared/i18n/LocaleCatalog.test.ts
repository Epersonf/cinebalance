import { Locale } from './Locale';
import { LocaleCatalog } from './LocaleCatalog';

const flatten = (node: object, path = ''): [string, string][] =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'string' ? [[`${path}${key}`, value]] : flatten(value as object, `${path}${key}.`),
  );
const slots = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join();
const reference = flatten(LocaleCatalog.messages(Locale.En));

it.each(Object.values(Locale))('%s translates every string and keeps its placeholders', (locale) => {
  const entries = new Map(flatten(LocaleCatalog.messages(locale)));
  expect([...entries.keys()]).toEqual(reference.map(([key]) => key));
  for (const [key, value] of reference) {
    expect(entries.get(key)!.trim(), key).not.toBe('');
    expect(slots(entries.get(key)!), key).toBe(slots(value));
  }
});

it('marks only Arabic as right to left', () => {
  const rtl = Object.values(Locale).filter((id) => LocaleCatalog.messages(id).language.direction === 'rtl');
  expect(rtl).toEqual([Locale.Ar]);
});
