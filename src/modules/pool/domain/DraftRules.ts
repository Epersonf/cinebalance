import { DomainErrorCode } from './DomainErrorCode';
import type { PoolDraft } from './PoolDraft';
import { PoolLimits } from './PoolLimits';
import { QuotaOptions } from './QuotaOptions';
import { TitleKey } from './TitleKey';

export class DraftRules {
  static identity(draft: PoolDraft): DomainErrorCode | null {
    return draft.name.trim() ? null : DomainErrorCode.BlankPoolName;
  }

  static members(draft: PoolDraft): DomainErrorCode | null {
    const count = draft.members.length;
    if (count < PoolLimits.minParticipants || count > PoolLimits.maxParticipants) {
      return DomainErrorCode.ParticipantCount;
    }
    const names = draft.members.map((member) => TitleKey.of(member.name));
    if (names.some((name) => !name)) return DomainErrorCode.BlankMemberName;
    return new Set(names).size === count ? null : DomainErrorCode.DuplicateName;
  }

  static quota(draft: PoolDraft): DomainErrorCode | null {
    const options = QuotaOptions.for(draft.balanceMode, draft.members.length);
    return options.includes(draft.initialQuota) ? null : DomainErrorCode.InvalidQuota;
  }

  static firstError(draft: PoolDraft): DomainErrorCode | null {
    return DraftRules.identity(draft) ?? DraftRules.members(draft) ?? DraftRules.quota(draft);
  }
}
