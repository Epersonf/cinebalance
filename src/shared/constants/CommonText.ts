import { ActiveLocale } from '../i18n/ActiveLocale';

export class CommonText {
  static readonly appName = 'CineBalance';
  static get back(): string {
    return ActiveLocale.messages.common.back;
  }
  static get close(): string {
    return ActiveLocale.messages.common.close;
  }
  static get hint(): string {
    return ActiveLocale.messages.common.hint;
  }
  static get howItWorks(): string {
    return ActiveLocale.messages.common.howItWorks;
  }
  static get saveFailed(): string {
    return ActiveLocale.messages.common.saveFailed;
  }
  static get language(): string {
    return ActiveLocale.messages.common.language;
  }
}
