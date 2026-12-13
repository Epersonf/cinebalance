import { ReelPlan } from './ReelPlan';

it('spins several turns and stops on the winner', () => {
  const plan = ReelPlan.build(['a', 'b', 'c'], 'b');
  expect(plan.frames[plan.target]).toBe('b');
  expect(plan.target).toBeGreaterThanOrEqual(30);
  expect(plan.frames.length).toBeGreaterThan(plan.target + 2);
});

it('decelerates from start to stop', () => {
  expect([0, 1].map(ReelPlan.ease)).toEqual([0, 1]);
  expect(ReelPlan.ease(0.5)).toBeGreaterThan(0.8);
});
