import { Component } from 'react';
import { Button, ButtonVariant } from '../../shared/ui';
import type { MemberDraft } from '../pool/domain/MemberDraft';
import { PoolLimits } from '../pool/domain/PoolLimits';
import { DraftDefaults } from './DraftDefaults';
import { MemberEditor } from './MemberEditor';
import type { StepProps } from './StepProps';
import { WizardText } from './WizardText';

export class MembersStep extends Component<StepProps> {
  override render() {
    const { draft, onChange } = this.props;
    const { members } = draft;
    const replace = (index: number, member: MemberDraft) =>
      onChange({ members: members.map((item, at) => (at === index ? member : item)) });
    return (
      <div className="flex flex-col gap-4">
        {members.map((member, index) => (
          <MemberEditor
            key={index}
            member={member}
            position={index + 1}
            removable={members.length > PoolLimits.minParticipants}
            onChange={(next) => replace(index, next)}
            onRemove={() => onChange({ members: members.filter((_, at) => at !== index) })}
          />
        ))}
        {members.length < PoolLimits.maxParticipants && (
          <Button
            variant={ButtonVariant.Ghost}
            onClick={() => onChange({ members: [...members, DraftDefaults.member(members.length)] })}
          >
            {WizardText.addMember}
          </Button>
        )}
      </div>
    );
  }
}
