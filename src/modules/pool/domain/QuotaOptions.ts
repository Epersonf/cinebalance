import { BalanceMode } from './BalanceMode';
import { PoolLimits } from './PoolLimits';

export class QuotaOptions {
  static for(mode: BalanceMode, participantCount: number): number[] {
    const step = mode === BalanceMode.FixedUrn ? Math.max(1, participantCount - 1) : 1;
    const count =
      step === 1 ? PoolLimits.maxFreeQuota : PoolLimits.fixedQuotaOptions;
    return Array.from({ length: count }, (_, index) => (index + 1) * step);
  }

  static closest(mode: BalanceMode, participantCount: number, wanted: number): number {
    const distance = (option: number) => Math.abs(option - wanted);
    return QuotaOptions.for(mode, participantCount).reduce((best, option) =>
      distance(option) < distance(best) ? option : best,
    );
  }
}
