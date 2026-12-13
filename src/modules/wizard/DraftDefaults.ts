import { IconCatalog } from '../../shared/constants/IconCatalog';
import { Palette } from '../../shared/constants/Palette';
import { AvatarType } from '../pool/domain/AvatarType';
import { MemberDraft } from '../pool/domain/MemberDraft';
import { PoolDraft } from '../pool/domain/PoolDraft';

export class DraftDefaults {
  private static readonly quota = 3;

  static member(position: number): MemberDraft {
    return Object.assign(new MemberDraft(), {
      color: Palette.accents[position % Palette.accents.length],
      avatarType: AvatarType.Icon,
      avatarValue: IconCatalog.people[position % IconCatalog.people.length],
    });
  }

  static pool(): PoolDraft {
    return Object.assign(new PoolDraft(), {
      icon: IconCatalog.pools[0],
      themeColor: Palette.gold,
      initialQuota: DraftDefaults.quota,
      members: [DraftDefaults.member(0), DraftDefaults.member(1)],
    });
  }
}
