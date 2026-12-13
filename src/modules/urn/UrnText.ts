export class UrnText {
  static readonly title = 'Sala da Urna';
  static readonly movie = 'Nome do filme';
  static readonly add = 'Pôr na urna';
  static readonly remove = 'Tirar da urna';
  static readonly alreadyDrawn = 'Esse filme já foi sorteado antes!';
  static readonly benched = 'Na fila (fora desta rodada)';
  static readonly confer = 'Conferir a urna';
  static readonly history = 'Histórico';
  static readonly rules = 'Regras do grupo';
  static readonly restBadge = '0 vagas';
  static readonly restFree =
    'Descanso merecido! Como você venceu seguidas vezes, fica de fora desta urna e já ganha 1 vaga de volta na próxima sessão.';
  static readonly restFixed =
    'Descanso merecido! Você fica de fora desta urna e está na frente da fila para ganhar vaga de volta.';

  static slots(used: number, quota: number): string {
    return `${used}/${quota} vagas`;
  }

  static quotaStory(change: number): string {
    if (change < 0) {
      return `Você ganhou o último sorteio, então cedeu ${-change} lugar(es) na urna desta semana para dar mais chance aos outros.`;
    }
    if (change > 0) return `Você ganhou ${change} vaga extra depois do último sorteio.`;
    return 'Estas são as suas vagas desta rodada.';
  }
}
