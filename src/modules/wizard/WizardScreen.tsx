import { Component, type FormEvent } from 'react';
import { ErrorText } from '../../shared/constants/ErrorText';
import { Alert, Button, Panel, ScreenHeader } from '../../shared/ui';
import type { PoolStore } from '../pool/application/PoolStore';
import { DraftRules } from '../pool/domain/DraftRules';
import type { PoolDraft } from '../pool/domain/PoolDraft';
import { QuotaOptions } from '../pool/domain/QuotaOptions';
import { DraftDefaults } from './DraftDefaults';
import { IdentityStep } from './IdentityStep';
import { MembersStep } from './MembersStep';
import { RulesStep } from './RulesStep';
import { WizardText } from './WizardText';

interface Props {
  store: PoolStore;
  onBack: () => void;
  onCreated: (poolId: string) => void;
}

export class WizardScreen extends Component<Props> {
  override state = { draft: DraftDefaults.pool(), step: 0, error: null as string | null };
  private static readonly views = [IdentityStep, MembersStep, RulesStep];
  private static readonly checks = [DraftRules.identity, DraftRules.members, DraftRules.quota];

  private readonly change = (change: object) =>
    this.setState(({ draft }: { draft: PoolDraft }) => {
      const next = Object.assign(DraftDefaults.pool(), draft, change);
      next.initialQuota = QuotaOptions.closest(
        next.balanceMode,
        next.members.length,
        next.initialQuota,
      );
      return { draft: next, error: null };
    });

  private readonly advance = (event: FormEvent) => {
    event.preventDefault();
    const { draft, step } = this.state;
    const error = WizardScreen.checks[step]!(draft);
    if (error) return this.setState({ error: ErrorText.byCode[error] });
    if (step < WizardScreen.views.length - 1) return this.setState({ step: step + 1 });
    this.props.onCreated(this.props.store.create(draft).id);
  };

  override render() {
    const { draft, step, error } = this.state;
    const View = WizardScreen.views[step]!;
    const back = step ? () => this.setState({ step: step - 1, error: null }) : this.props.onBack;
    const last = step === WizardScreen.views.length - 1;
    return (
      <form onSubmit={this.advance}>
        <ScreenHeader title={WizardText.steps[step]!} onBack={back} />
        <div className="mb-4 flex gap-2" aria-hidden>
          {WizardText.steps.map((name, index) => (
            <span key={name} className={`progress ${index <= step ? 'progress-on' : ''}`} />
          ))}
        </div>
        <Panel key={step}>
          <View draft={draft} onChange={this.change} />
        </Panel>
        <Alert message={error} />
        <Button type="submit" className="mt-5 w-full">
          {last ? WizardText.finish : WizardText.next}
        </Button>
      </form>
    );
  }
}
