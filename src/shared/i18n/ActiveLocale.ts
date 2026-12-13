import { Locale } from './Locale';
import { LocaleCatalog } from './LocaleCatalog';
import type { Messages } from './Messages';

/** The language the text classes read from. Only LocaleStore changes it in the app. */
export class ActiveLocale {
  static current = Locale.En;

  static get messages(): Messages {
    return LocaleCatalog.messages(ActiveLocale.current);
  }
}
