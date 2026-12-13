import { EventChannel } from '../../../shared/events/EventChannel';
import type { PoolRepository } from './PoolRepository';
import type { PoolStore } from './PoolStore';

/** Observes the store so that the store never knows where state is kept. */
export class StatePersister {
  readonly failures = new EventChannel<void>();

  constructor(store: PoolStore, repository: PoolRepository) {
    store.changes.subscribe((pools) => {
      try {
        repository.save(pools);
      } catch {
        this.failures.publish();
      }
    });
  }
}
