import { ActiveLocale } from '../../shared/i18n/ActiveLocale';
import { Template } from '../../shared/i18n/Template';

export class HomeText {
  static readonly backupFile = 'cinebalance-backup.json';
  static get title(): string {
    return ActiveLocale.messages.home.title;
  }
  static get tagline(): string {
    return ActiveLocale.messages.home.tagline;
  }
  static get empty(): string {
    return ActiveLocale.messages.home.empty;
  }
  static get create(): string {
    return ActiveLocale.messages.home.create;
  }
  static get remove(): string {
    return ActiveLocale.messages.home.remove;
  }
  static get confirmRemove(): string {
    return ActiveLocale.messages.home.confirmRemove;
  }
  static get export(): string {
    return ActiveLocale.messages.home.export;
  }
  static get import(): string {
    return ActiveLocale.messages.home.import;
  }
  static get imported(): string {
    return ActiveLocale.messages.home.imported;
  }
  static get invalidBackup(): string {
    return ActiveLocale.messages.home.invalidBackup;
  }

  static sessions(count: number): string {
    return Template.fill(ActiveLocale.messages.home.sessions, { count });
  }
}
