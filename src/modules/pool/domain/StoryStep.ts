export class StoryStep {
  constructor(
    readonly quotas: number[],
    readonly winnerIndex: number | null,
  ) {}

  get total(): number {
    return this.quotas.reduce((sum, quota) => sum + quota, 0);
  }
}
