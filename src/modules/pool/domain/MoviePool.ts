import 'reflect-metadata';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsInt, IsNotEmpty, IsString, Min, ValidateNested } from 'class-validator';
import { BalanceMode } from './BalanceMode';
import { DomainError } from './DomainError';
import { DomainErrorCode } from './DomainErrorCode';
import { DrawRecord } from './DrawRecord';
import type { IdentitySource } from './IdentitySource';
import { MovieEntry } from './MovieEntry';
import { Participant } from './Participant';
import { PoolLimits } from './PoolLimits';
import { QuotaPolicyFactory } from './QuotaPolicyFactory';
import type { RandomPicker } from './RandomPicker';
import { TitleKey } from './TitleKey';

export class MoviePool {
  @IsString() @IsNotEmpty() id = '';
  @IsString() @IsNotEmpty() name = '';
  @IsString() icon = '';
  @IsString() themeColor = '';
  @IsString() rulesText = '';
  @IsEnum(BalanceMode) balanceMode: BalanceMode = BalanceMode.FixedUrn;
  @IsInt() @Min(1) initialQuota = 0;
  @IsArray() @ValidateNested({ each: true }) @Type(() => Participant) participants: Participant[] = [];
  @IsArray() @ValidateNested({ each: true }) @Type(() => MovieEntry) movies: MovieEntry[] = [];
  @IsArray() @ValidateNested({ each: true }) @Type(() => DrawRecord) history: DrawRecord[] = [];
  @IsString() createdAt = '';

  participant(id: string): Participant {
    const found = this.participants.find((person) => person.id === id);
    if (!found) throw new DomainError(DomainErrorCode.UnknownParticipant);
    return found;
  }

  moviesOf(participantId: string): MovieEntry[] {
    return this.movies.filter((movie) => movie.participantId === participantId);
  }

  /** Movies inside each owner's quota: the only ones that can be drawn. */
  activeMovies(): MovieEntry[] {
    return this.participants.flatMap((person) =>
      this.moviesOf(person.id).slice(0, person.currentQuota),
    );
  }

  benchedMovies(): MovieEntry[] {
    const active = new Set(this.activeMovies());
    return this.movies.filter((movie) => !active.has(movie));
  }

  freeSlots(participantId: string): number {
    const used = this.moviesOf(participantId).length;
    return Math.max(0, this.participant(participantId).currentQuota - used);
  }

  isUrnComplete(): boolean {
    const complete = this.participants.every((person) => this.freeSlots(person.id) === 0);
    return complete && this.activeMovies().length > 0;
  }

  wasDrawn(title: string): boolean {
    const key = TitleKey.of(title);
    return this.history.some((record) => TitleKey.of(record.movieTitle) === key);
  }

  addMovie(participantId: string, title: string, identity: IdentitySource): void {
    const clean = title.trim().slice(0, PoolLimits.maxTitleLength);
    if (!clean) throw new DomainError(DomainErrorCode.BlankTitle);
    if (this.freeSlots(participantId) === 0) throw new DomainError(DomainErrorCode.NoFreeSlot);
    const entry = { id: identity.nextId(), title: clean, participantId, addedAt: identity.now() };
    this.movies.push(Object.assign(new MovieEntry(), entry));
  }

  removeMovie(movieId: string): void {
    this.movies = this.movies.filter((movie) => movie.id !== movieId);
  }

  /** The draw is the only random step; everything after it is deterministic. */
  draw(picker: RandomPicker, identity: IdentitySource): DrawRecord {
    if (!this.isUrnComplete()) throw new DomainError(DomainErrorCode.IncompleteUrn);
    const candidates = this.activeMovies();
    const winner = candidates[picker.pick(candidates.length)]!;
    const quotasBefore = this.quotas();
    QuotaPolicyFactory.for(this.balanceMode, this.initialQuota).apply(
      this.participants,
      winner.participantId,
    );
    const record = Object.assign(new DrawRecord(), {
      id: identity.nextId(),
      drawnAt: identity.now(),
      movieTitle: winner.title,
      winnerId: winner.participantId,
      quotasBefore,
      quotasAfter: this.quotas(),
    });
    this.removeMovie(winner.id);
    this.history.unshift(record);
    return record;
  }

  private quotas(): Record<string, number> {
    return Object.fromEntries(this.participants.map((p) => [p.id, p.currentQuota]));
  }
}
