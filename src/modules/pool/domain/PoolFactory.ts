import { DomainError } from './DomainError';
import { DraftRules } from './DraftRules';
import type { IdentitySource } from './IdentitySource';
import { MoviePool } from './MoviePool';
import { Participant } from './Participant';
import type { PoolDraft } from './PoolDraft';

export class PoolFactory {
  static create(draft: PoolDraft, identity: IdentitySource): MoviePool {
    const error = DraftRules.firstError(draft);
    if (error) throw new DomainError(error);
    const { members, name, rulesText, ...settings } = draft;
    return Object.assign(new MoviePool(), settings, {
      id: identity.nextId(),
      createdAt: identity.now(),
      name: name.trim(),
      rulesText: rulesText.trim(),
      participants: members.map((member) =>
        Object.assign(new Participant(), member, {
          id: identity.nextId(),
          name: member.name.trim(),
          currentQuota: draft.initialQuota,
        }),
      ),
    });
  }
}
