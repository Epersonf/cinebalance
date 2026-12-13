import { FixedPicker } from '../../../test/FixedPicker';
import { PoolFixture } from '../../../test/PoolFixture';
import { SequenceIdentity } from '../../../test/SequenceIdentity';
import { BalanceMode } from './BalanceMode';
import { DomainErrorCode } from './DomainErrorCode';

const identity = new SequenceIdentity();

describe('urn', () => {
  it('rejects blank titles and movies beyond the quota', () => {
    const pool = PoolFixture.pool(2, BalanceMode.FixedUrn, 1);
    const [ana] = pool.participants;
    expect(() => pool.addMovie(ana!.id, '  ', identity)).toThrow(DomainErrorCode.BlankTitle);
    pool.addMovie(ana!.id, ' Alien ', identity);
    expect(pool.movies[0]!.title).toBe('Alien');
    expect(() => pool.addMovie(ana!.id, 'Heat', identity)).toThrow(DomainErrorCode.NoFreeSlot);
  });

  it('removes movies and reports when it is complete', () => {
    const pool = PoolFixture.fill(PoolFixture.pool(2, BalanceMode.FixedUrn, 1));
    expect(pool.isUrnComplete()).toBe(true);
    pool.removeMovie(pool.movies[0]!.id);
    expect(pool.isUrnComplete()).toBe(false);
  });
});

describe('draw', () => {
  it('refuses an incomplete urn', () => {
    const pool = PoolFixture.pool();
    expect(() => pool.draw(new FixedPicker(0), identity)).toThrow(DomainErrorCode.IncompleteUrn);
  });

  it('removes the winner, records history and rebalances', () => {
    const pool = PoolFixture.fill(PoolFixture.pool());
    const winner = pool.activeMovies()[0]!;
    const record = pool.draw(new FixedPicker(0), identity);
    expect(record.movieTitle).toBe(winner.title);
    expect(record.winnerId).toBe(winner.participantId);
    expect(Object.values(record.quotasBefore)).toEqual([2, 2, 2]);
    expect(Object.values(record.quotasAfter)).toEqual([0, 3, 3]);
    expect(pool.movies.map((movie) => movie.id)).not.toContain(winner.id);
    expect(pool.history).toEqual([record]);
    expect(pool.wasDrawn(` ${winner.title.toUpperCase()} `)).toBe(true);
  });

  it('keeps movies beyond a reduced quota out of the draw', () => {
    const pool = PoolFixture.fill(PoolFixture.pool());
    pool.draw(new FixedPicker(0), identity);
    expect(pool.benchedMovies()).toHaveLength(1);
    expect(pool.activeMovies()).toHaveLength(4);
  });
});
