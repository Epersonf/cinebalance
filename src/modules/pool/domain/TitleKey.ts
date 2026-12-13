export class TitleKey {
  /** Accents are optional when typing Latin titles; in other scripts the marks change the word. */
  static of(title: string): string {
    return title
      .normalize('NFD')
      .replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
      .normalize('NFC')
      .trim()
      .toLowerCase();
  }
}
