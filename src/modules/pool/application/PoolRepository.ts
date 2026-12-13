import type { MoviePool } from '../domain/MoviePool';

export abstract class PoolRepository {
  abstract load(): MoviePool[];
  abstract save(pools: MoviePool[]): void;
}
