import { RandomPicker } from './RandomPicker';

export class CryptoRandomPicker extends RandomPicker {
  private static readonly range = 2 ** 32;

  override pick(length: number): number {
    // Rejection sampling: every index gets exactly the same probability.
    const limit = CryptoRandomPicker.range - (CryptoRandomPicker.range % length);
    const buffer = new Uint32Array(1);
    do {
      crypto.getRandomValues(buffer);
    } while (buffer[0]! >= limit);
    return buffer[0]! % length;
  }
}
