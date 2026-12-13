import { PoolRepository } from '../application/PoolRepository';
import type { MoviePool } from '../domain/MoviePool';
import { PoolSerializer } from './PoolSerializer';
import { StorageKeys } from './StorageKeys';

export class LocalStoragePoolRepository extends PoolRepository {
  constructor(private readonly storage: Storage) {
    super();
  }

  override load(): MoviePool[] {
    const text = this.storage.getItem(StorageKeys.state);
    if (!text) return [];
    try {
      return PoolSerializer.fromJson(text);
    } catch {
      this.storage.setItem(StorageKeys.corrupted, text);
      return [];
    }
  }

  override save(pools: MoviePool[]): void {
    this.storage.setItem(StorageKeys.state, PoolSerializer.toJson(pools));
  }
}
