import type { DomainErrorCode } from './DomainErrorCode';

export class DomainError extends Error {
  constructor(readonly code: DomainErrorCode) {
    super(code);
  }
}
