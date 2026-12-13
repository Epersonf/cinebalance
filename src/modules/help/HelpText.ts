export class HelpText {
  static readonly title = 'Como funciona a justiça da urna?';
  static readonly tabs = ['O espírito da coisa', 'Exemplo real', 'Transparência'];
  static readonly spirit = [
    ['🗳️', 'Todo mundo coloca seus filmes na urna.'],
    ['📽️', 'O projetor gira e escolhe 1 filme na sorte.'],
    ['🤝', 'Quem teve o filme escolhido dá espaço para os outros na próxima sessão.'],
  ];
  static readonly transparency = [
    'Não existe truque escondido: o aplicativo não favorece ninguém nos bastidores.',
    'O único momento de sorte é o giro da película. Todo o resto segue sempre a mesma regra.',
    'Na Urna Fixa, ninguém cede mais vagas do que tem. Elas vão primeiro para quem está com menos.',
  ];
  static readonly couple = 'Casal';
  static readonly trioFixed = 'Trio em Urna Fixa';
  static readonly trioFree = 'Trio em Teto Livre';

  static session(position: number): string {
    return `Sábado ${position}`;
  }

  static total(count: number): string {
    return `${count} na urna`;
  }

  static wins(name: string): string {
    return `O filme de ${name} é sorteado!`;
  }
}
