import { FixedPicker } from '../../../test/FixedPicker';
import { PoolFixture } from '../../../test/PoolFixture';
import { SequenceIdentity } from '../../../test/SequenceIdentity';
import { MoviePool } from '../domain/MoviePool';
import { Participant } from '../domain/Participant';
import { LocalStoragePoolRepository } from './LocalStoragePoolRepository';
import { PoolSerializer } from './PoolSerializer';
import { StorageKeys } from './StorageKeys';

it('round-trips pools as domain instances', () => {
  const pool = PoolFixture.fill(PoolFixture.pool());
  pool.draw(new FixedPicker(0), new SequenceIdentity());
  const [copy] = PoolSerializer.fromJson(PoolSerializer.toJson([pool]));
  expect(copy).toBeInstanceOf(MoviePool);
  expect(copy!.participants[0]).toBeInstanceOf(Participant);
  expect(copy).toEqual(pool);
});

it.each(['nope', '{}', '{"pools":[{"id":1}]}', '{"pools":[null]}'])('rejects %s', (text) => {
  expect(() => PoolSerializer.fromJson(text)).toThrow();
});

it('keeps unreadable data aside instead of overwriting it', () => {
  localStorage.setItem(StorageKeys.state, 'broken');
  expect(new LocalStoragePoolRepository(localStorage).load()).toEqual([]);
  expect(localStorage.getItem(StorageKeys.corrupted)).toBe('broken');
});
