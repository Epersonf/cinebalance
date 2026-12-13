import { Component } from 'react';
import { IconCatalog } from '../../shared/constants/IconCatalog';
import { Palette } from '../../shared/constants/Palette';
import { Choice, ChoiceGroup, TextField } from '../../shared/ui';
import { PoolLimits } from '../pool/domain/PoolLimits';
import type { StepProps } from './StepProps';
import { WizardText } from './WizardText';

export class IdentityStep extends Component<StepProps> {
  override render() {
    const { draft, onChange } = this.props;
    return (
      <div className="flex flex-col gap-4">
        <TextField
          label={WizardText.poolName}
          value={draft.name}
          maxLength={PoolLimits.maxNameLength}
          onChange={(event) => onChange({ name: event.target.value })}
        />
        <ChoiceGroup
          label={WizardText.icon}
          choices={IconCatalog.pools.map((icon) => new Choice(icon, icon))}
          value={draft.icon}
          onChange={(icon) => onChange({ icon })}
        />
        <ChoiceGroup
          swatches
          label={WizardText.color}
          choices={Palette.accents.map((color) => new Choice(color, color))}
          value={draft.themeColor}
          onChange={(themeColor) => onChange({ themeColor })}
        />
        <label className="flex flex-col gap-1 text-sm text-cream/70">
          {WizardText.rules}
          <textarea
            className="field min-h-20"
            placeholder={WizardText.rulesHint}
            maxLength={PoolLimits.maxRulesLength}
            value={draft.rulesText}
            onChange={(event) => onChange({ rulesText: event.target.value })}
          />
        </label>
      </div>
    );
  }
}
