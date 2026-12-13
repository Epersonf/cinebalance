export class WizardText {
  static readonly steps = ['Identidade', 'Elenco', 'Regras da urna'];
  static readonly poolName = 'Nome do grupo';
  static readonly icon = 'Ícone';
  static readonly color = 'Cor de destaque';
  static readonly rules = 'Regras combinadas (opcional)';
  static readonly rulesHint = 'Ex.: nada de repetir filme; duração máxima de 2h30';
  static readonly addMember = 'Adicionar pessoa';
  static readonly removeMember = 'Remover pessoa';
  static readonly takePhoto = 'Tirar foto';
  static readonly uploadPhoto = 'Enviar foto';
  static readonly photoFailed = 'Não consegui ler essa imagem.';
  static readonly next = 'Continuar';
  static readonly finish = 'Abrir a bilheteria';
  static readonly fixedUrn = 'Urna Fixa';
  static readonly fixedUrnHint =
    'O tamanho da pilha de filmes nunca muda! Quem vence passa suas fichas direto para os outros escolherem mais na semana que vem.';
  static readonly freeCap = 'Teto Livre';
  static readonly freeCapHint =
    'Cada um pode começar com quantos filmes quiser. Quem ganha tira 1 filme seu da próxima sessão; quem não ganhou recupera 1 vaga até voltar ao limite.';
  static readonly quota = 'Filmes por pessoa';
  static readonly preview = 'Como vai funcionar com o seu elenco';

  static memberName(position: number): string {
    return `Nome da pessoa ${position}`;
  }
}
