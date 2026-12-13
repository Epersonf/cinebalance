import type { Locale } from './Locale';
import { LocaleCatalog } from './LocaleCatalog';

export class DocumentLocale {
  static apply(locale: Locale): void {
    const { tag, direction } = LocaleCatalog.messages(locale).language;
    document.documentElement.lang = tag;
    document.documentElement.dir = direction;
  }
}
