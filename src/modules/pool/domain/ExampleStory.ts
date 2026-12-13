import type { BalanceMode } from './BalanceMode';
import { Participant } from './Participant';
import { QuotaPolicyFactory } from './QuotaPolicyFactory';
import { StoryStep } from './StoryStep';

export class ExampleStory {
  static build(names: string[], mode: BalanceMode, quota: number, winners: number[]): StoryStep[] {
    const people = names.map((name, index) =>
      Object.assign(new Participant(), { id: String(index), name, currentQuota: quota }),
    );
    const policy = QuotaPolicyFactory.for(mode, quota);
    const snapshot = (session: number) =>
      new StoryStep(people.map((person) => person.currentQuota), winners[session] ?? null);
    const first = snapshot(0);
    const rest = winners.map((winner, session) => {
      policy.apply(people, String(winner));
      return snapshot(session + 1);
    });
    return [first, ...rest];
  }
}
