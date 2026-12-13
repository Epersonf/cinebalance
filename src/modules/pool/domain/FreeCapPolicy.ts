import type { Participant } from './Participant';
import { QuotaPolicy } from './QuotaPolicy';

export class FreeCapPolicy extends QuotaPolicy {
  constructor(private readonly cap: number) {
    super();
  }

  override apply(participants: Participant[], winnerId: string): void {
    for (const person of participants) {
      person.currentQuota =
        person.id === winnerId
          ? Math.max(0, person.currentQuota - 1)
          : Math.min(this.cap, person.currentQuota + 1);
    }
  }
}
