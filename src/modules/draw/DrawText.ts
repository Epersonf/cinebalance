export class DrawText {
  static readonly conferenceTitle = 'Conferência coletiva';
  static readonly conferenceHint =
    'Mostre a tela para todo mundo antes de rodar o projetor! Assim todos confirmam que os filmes da urna estão certos.';
  static readonly confirm = 'Todos conferiram a urna!';
  static readonly roll = 'Rodar o projetor';
  static readonly rolling = 'Projetando…';
  static readonly skip = 'Pular animação';
  static readonly winner = 'E o filme da noite é';
  static readonly nextRound = 'Vagas para o próximo encontro';
  static readonly done = 'Voltar à urna';

  static pickedBy(name: string): string {
    return `Indicado por ${name}`;
  }
}
