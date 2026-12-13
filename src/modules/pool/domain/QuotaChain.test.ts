import { QuotaChain } from '../../../test/QuotaChain';
import { BalanceMode } from './BalanceMode';

const sum = (state: number[]) => state.reduce((total, value) => total + value, 0);

it('makes the two person fixed urn an Ehrenfest model with binomial equilibrium', () => {
  const chain = new QuotaChain(BalanceMode.FixedUrn, 2, 3);
  const binomial = [1, 6, 15, 20, 15, 6, 1];
  chain.states.forEach((state, at) => {
    expect(chain.stationary[at]).toBeCloseTo(binomial[state[0]!]! / 64, 6);
  });
});

it('settles the two person free cap on an urn of k0 movies', () => {
  const chain = new QuotaChain(BalanceMode.FreeCap, 2, 3);
  expect(chain.mean(sum)).toBeCloseTo(3, 6);
  expect(chain.winShare(0)).toBeCloseTo(0.5, 6);
});

it.each([
  [BalanceMode.FixedUrn, 3, 2, 25, 6, 0.3333],
  [BalanceMode.FixedUrn, 4, 3, 369, 12, 0.2511],
  [BalanceMode.FreeCap, 3, 3, 19, 7.295, 0.3333],
  [BalanceMode.FreeCap, 4, 3, 31, 10.545, 0.25],
])('matches the documented figures for %s N=%i k0=%i', (mode, size, quota, states, urn, share) => {
  const chain = new QuotaChain(mode, size, quota);
  expect(chain.states).toHaveLength(states);
  expect(chain.mean(sum)).toBeCloseTo(urn, 3);
  expect(chain.winShare(0)).toBeCloseTo(share, 4);
});
