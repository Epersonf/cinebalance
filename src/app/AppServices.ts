import { BackupService } from '../modules/pool/application/BackupService';
import { PoolStore } from '../modules/pool/application/PoolStore';
import { StatePersister } from '../modules/pool/application/StatePersister';
import { CryptoRandomPicker } from '../modules/pool/domain/CryptoRandomPicker';
import type { RandomPicker } from '../modules/pool/domain/RandomPicker';
import { BrowserIdentity } from '../modules/pool/infrastructure/BrowserIdentity';
import { LocalStoragePoolRepository } from '../modules/pool/infrastructure/LocalStoragePoolRepository';
import { Navigator } from './Navigator';
import { ReelTiming } from './ReelTiming';

/** Composition root: the only place that knows the concrete implementations. */
export class AppServices {
  private constructor(
    readonly store: PoolStore,
    readonly persister: StatePersister,
    readonly backup: BackupService,
    readonly navigator: Navigator,
    readonly reelDuration: number,
  ) {}

  static create(
    storage: Storage,
    picker: RandomPicker = new CryptoRandomPicker(),
    reelDuration = ReelTiming.preferred(),
  ): AppServices {
    const repository = new LocalStoragePoolRepository(storage);
    const store = new PoolStore(repository.load(), new BrowserIdentity(), picker);
    const persister = new StatePersister(store, repository);
    return new AppServices(store, persister, new BackupService(store), new Navigator(), reelDuration);
  }
}
