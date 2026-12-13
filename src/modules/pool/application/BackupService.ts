import { PoolSerializer } from '../infrastructure/PoolSerializer';
import type { PoolStore } from './PoolStore';

export class BackupService {
  constructor(private readonly store: PoolStore) {}

  export(): string {
    return PoolSerializer.toJson(this.store.pools);
  }

  import(text: string): void {
    this.store.merge(PoolSerializer.fromJson(text));
  }
}
