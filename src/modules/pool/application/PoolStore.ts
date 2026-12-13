import { EventChannel } from '../../../shared/events/EventChannel';
import type { DrawRecord } from '../domain/DrawRecord';
import type { IdentitySource } from '../domain/IdentitySource';
import type { MoviePool } from '../domain/MoviePool';
import type { PoolDraft } from '../domain/PoolDraft';
import { PoolFactory } from '../domain/PoolFactory';
import type { RandomPicker } from '../domain/RandomPicker';

export class PoolStore {
  readonly changes = new EventChannel<MoviePool[]>();

  constructor(
    private items: MoviePool[],
    private readonly identity: IdentitySource,
    private readonly picker: RandomPicker,
  ) {}

  get pools(): MoviePool[] {
    return this.items;
  }

  find(poolId: string): MoviePool | undefined {
    return this.items.find((pool) => pool.id === poolId);
  }

  create(draft: PoolDraft): MoviePool {
    const pool = PoolFactory.create(draft, this.identity);
    this.commit([...this.items, pool]);
    return pool;
  }

  delete(poolId: string): void {
    this.commit(this.items.filter((pool) => pool.id !== poolId));
  }

  addMovie(poolId: string, participantId: string, title: string): void {
    this.find(poolId)!.addMovie(participantId, title, this.identity);
    this.commit(this.items);
  }

  removeMovie(poolId: string, movieId: string): void {
    this.find(poolId)!.removeMovie(movieId);
    this.commit(this.items);
  }

  draw(poolId: string): DrawRecord {
    const record = this.find(poolId)!.draw(this.picker, this.identity);
    this.commit(this.items);
    return record;
  }

  merge(imported: MoviePool[]): void {
    const incoming = new Map(imported.map((pool) => [pool.id, pool]));
    const kept = this.items.map((pool) => incoming.get(pool.id) ?? pool);
    const added = imported.filter((pool) => !this.find(pool.id));
    this.commit([...kept, ...added]);
  }

  private commit(pools: MoviePool[]): void {
    this.items = pools;
    this.changes.publish(pools);
  }
}
