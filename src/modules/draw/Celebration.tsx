import { Component } from 'react';
import { Avatar, Button, Confetti, Panel } from '../../shared/ui';
import type { MoviePool } from '../pool/domain/MoviePool';
import type { DrawShow } from './DrawShow';
import { DrawText } from './DrawText';
import { QuotaBoard } from './QuotaBoard';

export class Celebration extends Component<{ pool: MoviePool; show: DrawShow; onDone: () => void }> {
  override render() {
    const { pool, show, onDone } = this.props;
    const picker = pool.participant(show.record.winnerId);
    return (
      <div className="flex flex-col gap-5 text-center">
        <Confetti />
        <Panel accent={picker.color} className="spotlight">
          <p className="text-cream/70">{DrawText.winner}</p>
          <h2 className="title neon pop my-3 text-4xl break-words sm:text-6xl">{show.record.movieTitle}</h2>
          <p className="flex items-center justify-center gap-2">
            <Avatar name={picker.name} color={picker.color} type={picker.avatarType} value={picker.avatarValue} />
            {DrawText.pickedBy(picker.name)}
          </p>
        </Panel>
        <Panel delay={4}>
          <h3 className="title mb-3 text-xl">{DrawText.nextRound}</h3>
          <QuotaBoard pool={pool} record={show.record} />
        </Panel>
        <Button onClick={onDone}>{DrawText.done}</Button>
      </div>
    );
  }
}
