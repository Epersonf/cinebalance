import { Component } from 'react';
import { Avatar, ConfirmButton, Panel } from '../../shared/ui';
import type { MoviePool } from '../pool/domain/MoviePool';
import { HomeText } from './HomeText';

interface Props {
  pool: MoviePool;
  delay: number;
  onOpen: () => void;
  onDelete: () => void;
}

export class PoolCard extends Component<Props> {
  override render() {
    const { pool, delay, onOpen, onDelete } = this.props;
    return (
      <Panel accent={pool.themeColor} delay={delay} className="lift">
        <button type="button" className="w-full cursor-pointer text-start" onClick={onOpen}>
          <span className="text-4xl">{pool.icon}</span>
          <h2 className="title truncate text-2xl">{pool.name}</h2>
          <p className="text-sm text-cream/60">{HomeText.sessions(pool.history.length)}</p>
          <span className="my-3 flex flex-wrap gap-1">
            {pool.participants.map((person) => (
              <Avatar
                key={person.id}
                name={person.name}
                color={person.color}
                type={person.avatarType}
                value={person.avatarValue}
              />
            ))}
          </span>
        </button>
        <ConfirmButton label={HomeText.remove} confirmLabel={HomeText.confirmRemove} onConfirm={onDelete} />
      </Panel>
    );
  }
}
