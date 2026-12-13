import { Component } from 'react';
import { Choice, ChoiceGroup, Tooltip } from '../../shared/ui';
import { StoryTimeline } from '../help';
import { BalanceMode } from '../pool/domain/BalanceMode';
import { QuotaOptions } from '../pool/domain/QuotaOptions';
import type { StepProps } from './StepProps';
import { WizardText } from './WizardText';

export class RulesStep extends Component<StepProps> {
  private static readonly modes = [
    { mode: BalanceMode.FixedUrn, icon: '⚖️', name: WizardText.fixedUrn, hint: WizardText.fixedUrnHint },
    { mode: BalanceMode.FreeCap, icon: '🎈', name: WizardText.freeCap, hint: WizardText.freeCapHint },
  ];
  private static readonly previewWinners = [0, 1];

  override render() {
    const { draft, onChange } = this.props;
    const options = QuotaOptions.for(draft.balanceMode, draft.members.length);
    return (
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3">
          {RulesStep.modes.map(({ mode, icon, name, hint }) => (
            <div key={mode} className="flex flex-col items-center gap-2">
              <button
                type="button"
                aria-pressed={draft.balanceMode === mode}
                className="chip flex w-full flex-col items-center py-4"
                onClick={() => onChange({ balanceMode: mode })}
              >
                <span className="text-4xl">{icon}</span>
                {name}
              </button>
              <Tooltip text={hint} />
            </div>
          ))}
        </div>
        <ChoiceGroup
          label={WizardText.quota}
          choices={options.map((quota) => new Choice(quota, String(quota)))}
          value={draft.initialQuota}
          onChange={(initialQuota) => onChange({ initialQuota })}
        />
        <p className="title text-lg">{WizardText.preview}</p>
        <StoryTimeline
          names={draft.members.map((member) => member.name)}
          mode={draft.balanceMode}
          quota={draft.initialQuota}
          winners={RulesStep.previewWinners}
        />
      </div>
    );
  }
}
