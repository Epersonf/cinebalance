import { BalanceMode } from '../pool/domain/BalanceMode';
import { HelpScenario } from './HelpScenario';
import { HelpText } from './HelpText';

export class HelpScenarios {
  private static readonly couple = ['Ana', 'Bruno'];
  private static readonly trio = ['Ana', 'Bruno', 'Carla'];
  private static readonly winners = [0, 1];

  static readonly all = [
    new HelpScenario(HelpText.couple, HelpScenarios.couple, BalanceMode.FixedUrn, 3, HelpScenarios.winners),
    new HelpScenario(HelpText.trioFixed, HelpScenarios.trio, BalanceMode.FixedUrn, 2, HelpScenarios.winners),
    new HelpScenario(HelpText.trioFree, HelpScenarios.trio, BalanceMode.FreeCap, 3, HelpScenarios.winners),
  ];
}
