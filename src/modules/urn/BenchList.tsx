import { Component } from 'react';
import type { PoolStore } from '../pool/application/PoolStore';
import type { MoviePool } from '../pool/domain/MoviePool';
import { MovieStub } from './MovieStub';
import { UrnText } from './UrnText';

export class BenchList extends Component<{ store: PoolStore; pool: MoviePool }> {
  override render() {
    const { store, pool } = this.props;
    return (
      <div className="opacity-70">
        <h2 className="title mb-2 text-lg">{UrnText.benched}</h2>
        <ul className="flex flex-col gap-2">
          {pool.benchedMovies().map((movie) => (
            <MovieStub
              key={movie.id}
              title={`${movie.title} — ${pool.participant(movie.participantId).name}`}
              onRemove={() => store.removeMovie(pool.id, movie.id)}
            />
          ))}
        </ul>
      </div>
    );
  }
}
