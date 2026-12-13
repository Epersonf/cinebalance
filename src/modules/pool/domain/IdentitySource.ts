export abstract class IdentitySource {
  abstract nextId(): string;
  abstract now(): string;
}
