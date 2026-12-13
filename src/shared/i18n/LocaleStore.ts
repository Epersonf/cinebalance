import { EventChannel } from '../events/EventChannel';
import { ActiveLocale } from './ActiveLocale';
import { DocumentLocale } from './DocumentLocale';
import type { Locale } from './Locale';
import { LocaleDetector } from './LocaleDetector';

export class LocaleStore {
  private static readonly key = 'cinebalance_locale';
  readonly changes = new EventChannel<Locale>();

  constructor(
    private readonly storage: Storage,
    preferred: readonly string[],
  ) {
    this.activate(LocaleDetector.detect(storage.getItem(LocaleStore.key), preferred));
  }

  get current(): Locale {
    return ActiveLocale.current;
  }

  select(locale: Locale): void {
    this.activate(locale);
    try {
      this.storage.setItem(LocaleStore.key, locale);
    } catch {
      // A full storage only loses the preference; the chosen language still applies now.
    }
    this.changes.publish(locale);
  }

  private activate(locale: Locale): void {
    ActiveLocale.current = locale;
    DocumentLocale.apply(locale);
  }
}
