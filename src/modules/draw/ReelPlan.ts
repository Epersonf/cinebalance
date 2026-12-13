export class ReelPlan<T> {
  private static readonly minTravel = 30;
  private static readonly trailing = 4;
  private static readonly easePower = 4;

  private constructor(
    readonly frames: T[],
    readonly target: number,
  ) {}

  static build<T>(candidates: T[], winner: T): ReelPlan<T> {
    const turns = Math.ceil(ReelPlan.minTravel / candidates.length);
    const target = turns * candidates.length + candidates.indexOf(winner);
    const frames = Array.from(
      { length: target + ReelPlan.trailing },
      (_, index) => candidates[index % candidates.length]!,
    );
    return new ReelPlan(frames, target);
  }

  /** Fast start, long dramatic stop. */
  static ease(progress: number): number {
    return 1 - (1 - progress) ** ReelPlan.easePower;
  }
}
