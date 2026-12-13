import { TitleKey } from './TitleKey';

it('ignores case and Latin accents', () => {
  expect(TitleKey.of(' Amélie ')).toBe(TitleKey.of('amelie'));
});

it.each([['ハリー', 'バリー'], ['мой', 'мои'], ['काम', 'कम'], ['पक्का', 'पकका']])(
  'keeps %s and %s apart in other scripts',
  (left, right) => {
    expect(TitleKey.of(left)).not.toBe(TitleKey.of(right));
  },
);
