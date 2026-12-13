import { FixedPicker } from '../../../test/FixedPicker';
import { PoolFixture } from '../../../test/PoolFixture';
import { SequenceIdentity } from '../../../test/SequenceIdentity';
import { LocalStoragePoolRepository } from '../infrastructure/LocalStoragePoolRepository';
import { PoolStore } from './PoolStore';
import { StatePersister } from './StatePersister';

const build = (storage: Storage) => {
  const store = new PoolStore([], new SequenceIdentity(), new FixedPicker(0));
  const persister = new StatePersister(store, new LocalStoragePoolRepository(storage));
  return { store, persister };
};

it('saves after every change', () => {
  build(localStorage).store.create(PoolFixture.draft());
  expect(new LocalStoragePoolRepository(localStorage).load()).toHaveLength(1);
});

it('reports a failed save instead of crashing', () => {
  const full = { getItem: () => null, setItem: () => { throw new Error('quota'); } };
  const { store, persister } = build(full as unknown as Storage);
  let failures = 0;
  persister.failures.subscribe(() => (failures += 1));
  store.create(PoolFixture.draft());
  expect(failures).toBe(1);
});
