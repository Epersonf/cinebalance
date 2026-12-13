import { PoolFixture } from '../../../test/PoolFixture';
import { SequenceIdentity } from '../../../test/SequenceIdentity';
import { BalanceMode } from './BalanceMode';
import { DomainErrorCode } from './DomainErrorCode';
import { PoolFactory } from './PoolFactory';
import { QuotaOptions } from './QuotaOptions';

const create = (draft = PoolFixture.draft()) => PoolFactory.create(draft, new SequenceIdentity());

it('offers multiples of N-1 for a fixed urn and any count for a free cap', () => {
  expect(QuotaOptions.for(BalanceMode.FixedUrn, 4)).toEqual([3, 6, 9]);
  expect(QuotaOptions.for(BalanceMode.FixedUrn, 2)).toEqual([1, 2, 3, 4, 5, 6]);
  expect(QuotaOptions.for(BalanceMode.FreeCap, 4)).toEqual([1, 2, 3, 4, 5, 6]);
});

it('creates participants holding the initial quota', () => {
  expect(create().participants.map((p) => p.currentQuota)).toEqual([2, 2, 2]);
});

it.each([
  [{ name: ' ' }, DomainErrorCode.BlankPoolName],
  [{ initialQuota: 3 }, DomainErrorCode.InvalidQuota],
  [{ members: PoolFixture.draft(1).members }, DomainErrorCode.ParticipantCount],
  [{ members: [...PoolFixture.draft(1).members, ...PoolFixture.draft(1).members] }, DomainErrorCode.DuplicateName],
])('rejects an invalid draft %#', (change, code) => {
  expect(() => create(Object.assign(PoolFixture.draft(), change))).toThrow(code);
});

it('suggests the valid quota closest to the current one', () => {
  expect(QuotaOptions.closest(BalanceMode.FixedUrn, 3, 3)).toBe(2);
  expect(QuotaOptions.closest(BalanceMode.FixedUrn, 4, 5)).toBe(6);
  expect(QuotaOptions.closest(BalanceMode.FreeCap, 4, 3)).toBe(3);
});
