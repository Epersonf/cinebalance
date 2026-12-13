import type { BalanceMode } from '../modules/pool/domain/BalanceMode';
import { Participant } from '../modules/pool/domain/Participant';
import { QuotaPolicyFactory } from '../modules/pool/domain/QuotaPolicyFactory';

/** The Markov chain of quota vectors, built by running the production policies. */
export class QuotaChain {
  private static readonly sweeps = 4000;
  readonly states: number[][] = [];
  private readonly edges: [number, number, number][] = [];
  readonly stationary: number[];

  constructor(mode: BalanceMode, size: number, quota: number) {
    const policy = QuotaPolicyFactory.for(mode, quota);
    const index = new Map<string, number>();
    const visit = (state: number[]) => {
      const key = state.join();
      if (!index.has(key)) index.set(key, this.states.push(state) - 1);
      return index.get(key)!;
    };
    visit(Array<number>(size).fill(quota));
    for (let from = 0; from < this.states.length; from += 1) {
      const state = this.states[from]!;
      const total = state.reduce((sum, value) => sum + value, 0);
      state.forEach((value, winner) => {
        if (value === 0) return;
        const people = state.map((currentQuota, id) =>
          Object.assign(new Participant(), { id: String(id), currentQuota }),
        );
        policy.apply(people, String(winner));
        this.edges.push([from, visit(people.map((p) => p.currentQuota)), value / total]);
      });
    }
    this.stationary = this.solve();
  }

  /** Long-run average of a quantity that depends on the state. */
  mean(value: (state: number[]) => number): number {
    return this.states.reduce((sum, state, at) => sum + this.stationary[at]! * value(state), 0);
  }

  winShare(person: number): number {
    return this.mean((state) => state[person]! / state.reduce((sum, value) => sum + value, 0));
  }

  private solve(): number[] {
    let current = this.states.map(() => 1 / this.states.length);
    for (let sweep = 0; sweep < QuotaChain.sweeps; sweep += 1) {
      // Lazy chain (I + P) / 2: same stationary distribution, no periodicity.
      const next = current.map((mass) => mass / 2);
      for (const [from, to, chance] of this.edges) next[to]! += (current[from]! * chance) / 2;
      current = next;
    }
    return current;
  }
}
