import { FixedPicker } from '../../../test/FixedPicker';
import { PoolFixture } from '../../../test/PoolFixture';
import { SequenceIdentity } from '../../../test/SequenceIdentity';
import { BalanceMode } from '../domain/BalanceMode';
import { PoolStore } from './PoolStore';

const store = () => new PoolStore([], new SequenceIdentity(), new FixedPicker(0));

it('creates, mutates, draws and deletes pools, publishing each change', () => {
  const subject = store();
  let changes = 0;
  subject.changes.subscribe(() => (changes += 1));
  const pool = subject.create(PoolFixture.draft(2, BalanceMode.FixedUrn, 1));
  const [ana, bruno] = pool.participants;
  subject.addMovie(pool.id, ana!.id, 'Alien');
  subject.addMovie(pool.id, bruno!.id, 'Heat');
  expect(subject.draw(pool.id).movieTitle).toBe('Alien');
  subject.removeMovie(pool.id, subject.find(pool.id)!.movies[0]!.id);
  subject.delete(pool.id);
  expect(changes).toBe(6);
  expect(subject.pools).toEqual([]);
});

it('merges imported pools, replacing those with the same id', () => {
  const subject = store();
  const pool = subject.create(PoolFixture.draft());
  const renamed = Object.assign(PoolFixture.pool(), { id: pool.id, name: 'Novo' });
  const other = Object.assign(PoolFixture.pool(), { id: 'other' });
  subject.merge([renamed, other]);
  expect(subject.pools.map((item) => item.name)).toEqual(['Novo', 'Sábado']);
});
