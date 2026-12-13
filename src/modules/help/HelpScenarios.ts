import { BalanceMode } from '../pool/domain/BalanceMode';
import { HelpScenario } from './HelpScenario';
import { HelpText } from './HelpText';

export class HelpScenarios {
  private static readonly winners = [0, 1];

  static get all(): HelpScenario[] {
    const { couple, trioFixed, trioFree, people } = HelpText;
    const pair = people.slice(0, 2);
    return [
      new HelpScenario(couple, pair, BalanceMode.FixedUrn, 3, HelpScenarios.winners),
      new HelpScenario(trioFixed, people, BalanceMode.FixedUrn, 2, HelpScenarios.winners),
      new HelpScenario(trioFree, people, BalanceMode.FreeCap, 3, HelpScenarios.winners),
    ];
  }
}
