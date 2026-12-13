import { Component } from 'react';
import { Avatar, Panel, Tooltip } from '../../shared/ui';
import type { PoolStore } from '../pool/application/PoolStore';
import { BalanceMode } from '../pool/domain/BalanceMode';
import type { MoviePool } from '../pool/domain/MoviePool';
import type { Participant } from '../pool/domain/Participant';
import { AddMovieForm } from './AddMovieForm';
import { MovieStub } from './MovieStub';
import { UrnText } from './UrnText';

interface Props {
  store: PoolStore;
  pool: MoviePool;
  person: Participant;
  delay: number;
}

export class ParticipantSlot extends Component<Props> {
  override render() {
    const { store, pool, person, delay } = this.props;
    const active = pool.moviesOf(person.id).slice(0, person.currentQuota);
    return (
      <Panel accent={person.color} delay={delay}>
        <div className="mb-3 flex items-center gap-3">
          <Avatar name={person.name} color={person.color} type={person.avatarType} value={person.avatarValue} />
          <h2 className="title flex-1 truncate text-xl">{person.name}</h2>
          {this.badge(active.length)}
        </div>
        <ul className="flex flex-col gap-2">
          {active.map((movie) => (
            <MovieStub key={movie.id} title={movie.title} onRemove={() => store.removeMovie(pool.id, movie.id)} />
          ))}
        </ul>
        {pool.freeSlots(person.id) > 0 && <AddMovieForm store={store} pool={pool} participantId={person.id} />}
      </Panel>
    );
  }

  private badge(used: number) {
    const { pool, person } = this.props;
    const last = pool.history[0];
    const change = last ? last.quotasAfter[person.id]! - last.quotasBefore[person.id]! : 0;
    const resting = person.currentQuota === 0;
    const restStory = pool.balanceMode === BalanceMode.FreeCap ? UrnText.restFree : UrnText.restFixed;
    return (
      <span className="flex items-center gap-2 text-sm whitespace-nowrap">
        {resting ? `💤 ${UrnText.restBadge}` : UrnText.slots(used, person.currentQuota)}
        <Tooltip text={resting ? restStory : UrnText.quotaStory(change)} />
      </span>
    );
  }
}
