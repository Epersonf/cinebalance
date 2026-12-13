import type { BalanceMode } from '../pool/domain/BalanceMode';

export class HelpScenario {
  constructor(
    readonly label: string,
    readonly names: string[],
    readonly mode: BalanceMode,
    readonly quota: number,
    readonly winners: number[],
  ) {}
}
