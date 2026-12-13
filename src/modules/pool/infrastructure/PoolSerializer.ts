import { instanceToPlain, plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import type { MoviePool } from '../domain/MoviePool';
import { AppState } from './AppState';
import { InvalidStateError } from './InvalidStateError';

export class PoolSerializer {
  static toJson(pools: MoviePool[]): string {
    return JSON.stringify(instanceToPlain(Object.assign(new AppState(), { pools })));
  }

  static fromJson(text: string): MoviePool[] {
    const state = plainToInstance(AppState, JSON.parse(text) as object);
    const valid =
      state instanceof AppState &&
      validateSync(state).length === 0 &&
      state.pools.every((pool) => pool !== null && typeof pool === 'object');
    if (!valid) throw new InvalidStateError();
    return state.pools;
  }
}
