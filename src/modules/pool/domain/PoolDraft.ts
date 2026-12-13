import { BalanceMode } from './BalanceMode';
import type { MemberDraft } from './MemberDraft';

export class PoolDraft {
  name = '';
  icon = '';
  themeColor = '';
  rulesText = '';
  balanceMode: BalanceMode = BalanceMode.FixedUrn;
  initialQuota = 0;
  members: MemberDraft[] = [];
}
