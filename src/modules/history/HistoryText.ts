import { ActiveLocale } from '../../shared/i18n/ActiveLocale';

export class HistoryText {
  static get title(): string {
    return ActiveLocale.messages.history.title;
  }
  static get empty(): string {
    return ActiveLocale.messages.history.empty;
  }
}
