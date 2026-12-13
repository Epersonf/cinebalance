import { BalanceMode } from './BalanceMode';
import { FixedUrnPolicy } from './FixedUrnPolicy';
import { FreeCapPolicy } from './FreeCapPolicy';
import type { QuotaPolicy } from './QuotaPolicy';

export class QuotaPolicyFactory {
  static for(mode: BalanceMode, initialQuota: number): QuotaPolicy {
    return mode === BalanceMode.FixedUrn ? new FixedUrnPolicy() : new FreeCapPolicy(initialQuota);
  }
}
