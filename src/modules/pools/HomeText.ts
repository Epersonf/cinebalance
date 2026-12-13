export class HomeText {
  static readonly title = 'Minhas sessões';
  static readonly tagline = 'Sorteio de filmes com justiça de bilheteria';
  static readonly empty = 'A sala está vazia. Crie o primeiro grupo para abrir a bilheteria!';
  static readonly create = 'Nova sessão';
  static readonly remove = 'Excluir';
  static readonly confirmRemove = 'Excluir mesmo?';
  static readonly export = 'Exportar backup';
  static readonly import = 'Importar backup';
  static readonly imported = 'Backup importado!';
  static readonly invalidBackup = 'Esse arquivo não é um backup válido.';
  static readonly backupFile = 'cinebalance-backup.json';

  static sessions(count: number): string {
    return count === 1 ? '1 sessão realizada' : `${count} sessões realizadas`;
  }
}
