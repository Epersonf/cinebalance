import type { DrawRecord } from '../pool/domain/DrawRecord';
import type { MovieEntry } from '../pool/domain/MovieEntry';

/** Snapshot of the urn taken at draw time, used to replay it on screen. */
export class DrawShow {
  constructor(
    readonly candidates: MovieEntry[],
    readonly record: DrawRecord,
  ) {}

  get winner(): MovieEntry {
    const { movieTitle, winnerId } = this.record;
    return this.candidates.find((movie) => movie.title === movieTitle && movie.participantId === winnerId)!;
  }
}
