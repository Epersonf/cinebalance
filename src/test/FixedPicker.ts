import { RandomPicker } from '../modules/pool/domain/RandomPicker';

export class FixedPicker extends RandomPicker {
  constructor(private readonly index: number) {
    super();
  }

  override pick(length: number): number {
    return this.index % length;
  }
}
