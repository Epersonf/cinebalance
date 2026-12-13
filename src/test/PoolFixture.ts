import { AvatarType } from '../modules/pool/domain/AvatarType';
import { BalanceMode } from '../modules/pool/domain/BalanceMode';
import { MoviePool } from '../modules/pool/domain/MoviePool';
import { PoolDraft } from '../modules/pool/domain/PoolDraft';
import { PoolFactory } from '../modules/pool/domain/PoolFactory';
import { SequenceIdentity } from './SequenceIdentity';

export class PoolFixture {
  static readonly names = ['Ana', 'Bruno', 'Carla', 'Davi'];

  static draft(size = 3, mode = BalanceMode.FixedUrn, quota = 2): PoolDraft {
    return Object.assign(new PoolDraft(), {
      name: 'Sábado',
      balanceMode: mode,
      initialQuota: quota,
      members: PoolFixture.names.slice(0, size).map((name) => ({
        name,
        color: '#c9a227',
        avatarType: AvatarType.Icon,
        avatarValue: '🍿',
      })),
    });
  }

  static pool(size = 3, mode = BalanceMode.FixedUrn, quota = 2): MoviePool {
    return PoolFactory.create(PoolFixture.draft(size, mode, quota), new SequenceIdentity());
  }

  static fill(pool: MoviePool, identity = new SequenceIdentity()): MoviePool {
    for (const person of pool.participants) {
      while (pool.freeSlots(person.id) > 0) {
        pool.addMovie(person.id, `${person.name} ${identity.nextId()}`, identity);
      }
    }
    return pool;
  }
}
