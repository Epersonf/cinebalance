import { PoolFixture } from '../../../test/PoolFixture';
import { BalanceMode } from './BalanceMode';
import { QuotaPolicyFactory } from './QuotaPolicyFactory';

const run = (mode: BalanceMode, size: number, quota: number, winners: number[]) => {
  const { participants } = PoolFixture.pool(size, mode, quota);
  const policy = QuotaPolicyFactory.for(mode, quota);
  return winners.map((winner) => {
    policy.apply(participants, participants[winner]!.id);
    return participants.map((person) => person.currentQuota);
  });
};

describe('fixed urn', () => {
  it('moves N-1 slots from the winner to the others', () => {
    expect(run(BalanceMode.FixedUrn, 3, 2, [0])).toEqual([[0, 3, 3]]);
    expect(run(BalanceMode.FixedUrn, 2, 3, [0, 1])).toEqual([[2, 4], [3, 3]]);
  });

  it('cedes only what the winner has, favouring the fewest slots then sign-up order', () => {
    expect(run(BalanceMode.FixedUrn, 3, 2, [0, 1, 0])[2]).toEqual([0, 2, 4]);
  });

  it('never goes negative nor changes the urn size', () => {
    let seed = 7;
    const winners = Array.from({ length: 200 }, () => (seed = (seed * 31 + 11) % 997));
    const { participants } = PoolFixture.pool(4, BalanceMode.FixedUrn, 3);
    const policy = QuotaPolicyFactory.for(BalanceMode.FixedUrn, 3);
    for (const value of winners) {
      const eligible = participants.filter((person) => person.currentQuota > 0);
      policy.apply(participants, eligible[value % eligible.length]!.id);
      expect(participants.reduce((sum, p) => sum + p.currentQuota, 0)).toBe(12);
      expect(Math.min(...participants.map((p) => p.currentQuota))).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('free cap', () => {
  it('takes one slot from the winner and restores others up to the cap', () => {
    expect(run(BalanceMode.FreeCap, 3, 3, [0, 0, 1])).toEqual([[2, 3, 3], [1, 3, 3], [2, 2, 3]]);
  });

  it('does not drop below zero', () => {
    expect(run(BalanceMode.FreeCap, 2, 1, [0, 0])[1]).toEqual([0, 1]);
  });
});
