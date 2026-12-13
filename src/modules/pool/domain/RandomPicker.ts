export abstract class RandomPicker {
  /** Returns an index in the range [0, length). */
  abstract pick(length: number): number;
}
