import type { ReactNode } from 'react';

export class Choice<T> {
  constructor(
    readonly value: T,
    readonly label: string,
    readonly content: ReactNode = label,
  ) {}
}
