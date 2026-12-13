import { IdentitySource } from '../modules/pool/domain/IdentitySource';

export class SequenceIdentity extends IdentitySource {
  private count = 0;

  override nextId(): string {
    this.count += 1;
    return `id-${this.count}`;
  }

  override now(): string {
    return new Date(Date.UTC(2026, 0, 1, 0, 0, this.count)).toISOString();
  }
}
