import { Component } from 'react';
import type { BalanceMode } from '../pool/domain/BalanceMode';
import { ExampleStory } from '../pool/domain/ExampleStory';
import { HelpText } from './HelpText';

interface Props {
  names: string[];
  mode: BalanceMode;
  quota: number;
  winners: number[];
}

export class StoryTimeline extends Component<Props> {
  override render() {
    const { names, mode, quota, winners } = this.props;
    return (
      <ol className="flex flex-col gap-3">
        {ExampleStory.build(names, mode, quota, winners).map((step, session) => (
          <li key={session} className="story rise" style={{ animationDelay: `${session * 0.15}s` }}>
            <p className="flex justify-between font-bold text-gold">
              <span>{HelpText.session(session + 1)}</span>
              <span>{HelpText.total(step.total)}</span>
            </p>
            {names.map((name, index) => (
              <p key={name} className="flex justify-between gap-3">
                <span>{name}</span>
                <span aria-label={`${step.quotas[index]}`}>{'🎟️'.repeat(step.quotas[index]!) || '💤'}</span>
              </p>
            ))}
            {step.winnerIndex !== null && (
              <p className="mt-1 text-sm text-cream/70">{HelpText.wins(names[step.winnerIndex]!)}</p>
            )}
          </li>
        ))}
      </ol>
    );
  }
}
