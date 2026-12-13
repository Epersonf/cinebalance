import type { Participant } from './Participant';

export abstract class QuotaPolicy {
  /** Deterministically rebalances quotas after `winnerId` had a movie drawn. */
  abstract apply(participants: Participant[], winnerId: string): void;
}
