import type { DomainErrorCode } from '../../modules/pool/domain/DomainErrorCode';
import { ActiveLocale } from '../i18n/ActiveLocale';

export class ErrorText {
  static get byCode(): Record<DomainErrorCode, string> {
    return ActiveLocale.messages.errors;
  }
}
