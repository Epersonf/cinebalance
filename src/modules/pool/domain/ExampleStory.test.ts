import { BalanceMode } from './BalanceMode';
import { CryptoRandomPicker } from './CryptoRandomPicker';
import { ExampleStory } from './ExampleStory';

it('replays quotas with the same rules as real draws', () => {
  const steps = ExampleStory.build(['Ana', 'Bruno', 'Carla'], BalanceMode.FreeCap, 3, [0]);
  expect(steps.map((step) => step.quotas)).toEqual([[3, 3, 3], [2, 3, 3]]);
  expect(steps.map((step) => step.total)).toEqual([9, 8]);
});

it('picks an index inside the range', () => {
  const picker = new CryptoRandomPicker();
  const picks = Array.from({ length: 300 }, () => picker.pick(3));
  expect(new Set(picks)).toEqual(new Set([0, 1, 2]));
});
