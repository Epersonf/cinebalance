import type { Participant } from './Participant';
import { QuotaPolicy } from './QuotaPolicy';

export class FixedUrnPolicy extends QuotaPolicy {
  override apply(participants: Participant[], winnerId: string): void {
    const winner = participants.find((person) => person.id === winnerId)!;
    const ceded = Math.min(participants.length - 1, winner.currentQuota);
    winner.currentQuota -= ceded;
    participants
      .filter((person) => person !== winner)
      // Stable sort: ties keep sign-up order.
      .sort((left, right) => left.currentQuota - right.currentQuota)
      .slice(0, ceded)
      .forEach((person) => (person.currentQuota += 1));
  }
}
