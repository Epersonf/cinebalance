export class ReelTiming {
  static readonly fullMs = 6500;
  static readonly reducedMs = 600;
  static readonly reducedMotionQuery = '(prefers-reduced-motion: reduce)';

  static preferred(): number {
    const reduced = window.matchMedia?.(ReelTiming.reducedMotionQuery).matches;
    return reduced ? ReelTiming.reducedMs : ReelTiming.fullMs;
  }
}
