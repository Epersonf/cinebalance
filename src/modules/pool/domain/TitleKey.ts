export class TitleKey {
  static of(title: string): string {
    return title.normalize('NFD').replace(/\p{Diacritic}/gu, '').trim().toLowerCase();
  }
}
