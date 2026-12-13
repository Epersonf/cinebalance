import { Locale } from './Locale';
import type { Messages } from './Messages';
import ptMessages from './locales/pt.json';
import enMessages from './locales/en.json';
import esMessages from './locales/es.json';
import frMessages from './locales/fr.json';
import itMessages from './locales/it.json';
import deMessages from './locales/de.json';
import zhMessages from './locales/zh.json';
import jaMessages from './locales/ja.json';
import koMessages from './locales/ko.json';
import ruMessages from './locales/ru.json';
import arMessages from './locales/ar.json';
import hiMessages from './locales/hi.json';

export class LocaleCatalog {
  private static readonly catalogs: Record<Locale, Messages> = {
    [Locale.Pt]: ptMessages,
    [Locale.En]: enMessages,
    [Locale.Es]: esMessages,
    [Locale.Fr]: frMessages,
    [Locale.It]: itMessages,
    [Locale.De]: deMessages,
    [Locale.Zh]: zhMessages,
    [Locale.Ja]: jaMessages,
    [Locale.Ko]: koMessages,
    [Locale.Ru]: ruMessages,
    [Locale.Ar]: arMessages,
    [Locale.Hi]: hiMessages,
  };

  static messages(locale: Locale): Messages {
    return LocaleCatalog.catalogs[locale];
  }
}
