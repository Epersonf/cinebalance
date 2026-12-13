import { IdentitySource } from '../domain/IdentitySource';

export class BrowserIdentity extends IdentitySource {
  override nextId(): string {
    return crypto.randomUUID();
  }

  override now(): string {
    return new Date().toISOString();
  }
}
