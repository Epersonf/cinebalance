import { Component } from 'react';
import { IconCatalog } from '../../shared/constants/IconCatalog';
import { Palette } from '../../shared/constants/Palette';
import { Alert, Avatar, Button, ButtonVariant, Choice, ChoiceGroup, FileButton, TextField } from '../../shared/ui';
import { AvatarType } from '../pool/domain/AvatarType';
import type { MemberDraft } from '../pool/domain/MemberDraft';
import { PoolLimits } from '../pool/domain/PoolLimits';
import { ImageCompressor } from '../pool/infrastructure/ImageCompressor';
import { WizardText } from './WizardText';

interface Props {
  member: MemberDraft;
  position: number;
  removable: boolean;
  onChange: (member: MemberDraft) => void;
  onRemove: () => void;
}

export class MemberEditor extends Component<Props, { error: string | null }> {
  override state = { error: null as string | null };

  private update(change: Partial<MemberDraft>) {
    this.props.onChange({ ...this.props.member, ...change });
  }

  private readonly usePhoto = async (file: File) => {
    try {
      const avatarValue = await ImageCompressor.compress(file);
      this.setState({ error: null });
      this.update({ avatarType: AvatarType.Photo, avatarValue });
    } catch {
      this.setState({ error: WizardText.photoFailed });
    }
  };

  override render() {
    const { member, position, removable, onRemove } = this.props;
    return (
      <fieldset className="story flex flex-col gap-3">
        <div className="flex items-end gap-3">
          <Avatar name={member.name} color={member.color} type={member.avatarType} value={member.avatarValue} />
          <TextField
            label={WizardText.memberName(position)}
            value={member.name}
            maxLength={PoolLimits.maxNameLength}
            onChange={(event) => this.update({ name: event.target.value })}
          />
          {removable && (
            <Button variant={ButtonVariant.Ghost} aria-label={WizardText.removeMember} onClick={onRemove}>
              ✕
            </Button>
          )}
        </div>
        <ChoiceGroup
          label={WizardText.icon}
          choices={IconCatalog.people.map((icon) => new Choice(icon, icon))}
          value={member.avatarValue}
          onChange={(avatarValue) => this.update({ avatarType: AvatarType.Icon, avatarValue })}
        />
        <ChoiceGroup
          swatches
          label={WizardText.color}
          choices={Palette.accents.map((color) => new Choice(color, color))}
          value={member.color}
          onChange={(color) => this.update({ color })}
        />
        <div className="flex gap-2">
          <FileButton label={WizardText.takePhoto} accept="image/*" capture="user" onFile={this.usePhoto} />
          <FileButton label={WizardText.uploadPhoto} accept="image/*" onFile={this.usePhoto} />
        </div>
        <Alert message={this.state.error} />
      </fieldset>
    );
  }
}
