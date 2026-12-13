import { Component } from 'react';
import { Button, ButtonVariant, Panel, ScreenHeader } from '../../shared/ui';
import { HelpButton } from '../help';
import type { PoolStore } from '../pool/application/PoolStore';
import type { MoviePool } from '../pool/domain/MoviePool';
import { BenchList } from './BenchList';
import { ParticipantSlot } from './ParticipantSlot';
import { UrnText } from './UrnText';

interface Props {
  store: PoolStore;
  pool: MoviePool;
  onBack: () => void;
  onHistory: () => void;
  onConfer: () => void;
}

export class UrnScreen extends Component<Props> {
  override render() {
    const { store, pool, onBack, onHistory, onConfer } = this.props;
    return (
      <>
        <ScreenHeader title={`${pool.icon} ${pool.name}`} onBack={onBack}>
          <Button variant={ButtonVariant.Ghost} onClick={onHistory}>
            {UrnText.history}
          </Button>
          <HelpButton />
        </ScreenHeader>
        <p className="title mb-3 text-xl text-gold">{UrnText.title}</p>
        {pool.rulesText && (
          <p className="story mb-4">
            <strong>{UrnText.rules}: </strong>
            {pool.rulesText}
          </p>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {pool.participants.map((person, index) => (
            <ParticipantSlot key={person.id} store={store} pool={pool} person={person} delay={index} />
          ))}
        </div>
        {pool.benchedMovies().length > 0 && (
          <Panel className="mt-4">
            <BenchList store={store} pool={pool} />
          </Panel>
        )}
        <Button className="glow mt-6 w-full text-lg" disabled={!pool.isUrnComplete()} onClick={onConfer}>
          {UrnText.confer}
        </Button>
      </>
    );
  }
}
