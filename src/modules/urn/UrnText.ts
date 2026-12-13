import { ActiveLocale } from '../../shared/i18n/ActiveLocale';
import { Template } from '../../shared/i18n/Template';

export class UrnText {
  static get title(): string {
    return ActiveLocale.messages.urn.title;
  }
  static get movie(): string {
    return ActiveLocale.messages.urn.movie;
  }
  static get add(): string {
    return ActiveLocale.messages.urn.add;
  }
  static get remove(): string {
    return ActiveLocale.messages.urn.remove;
  }
  static get alreadyDrawn(): string {
    return ActiveLocale.messages.urn.alreadyDrawn;
  }
  static get benched(): string {
    return ActiveLocale.messages.urn.benched;
  }
  static get confer(): string {
    return ActiveLocale.messages.urn.confer;
  }
  static get history(): string {
    return ActiveLocale.messages.urn.history;
  }
  static get rules(): string {
    return ActiveLocale.messages.urn.rules;
  }
  static get restBadge(): string {
    return ActiveLocale.messages.urn.restBadge;
  }
  static get restFree(): string {
    return ActiveLocale.messages.urn.restFree;
  }
  static get restFixed(): string {
    return ActiveLocale.messages.urn.restFixed;
  }

  static slots(used: number, quota: number): string {
    return Template.fill(ActiveLocale.messages.urn.slots, { used, count: quota });
  }

  static quotaStory(change: number): string {
    const { ceded, gained, unchanged } = ActiveLocale.messages.urn;
    if (change === 0) return unchanged;
    return Template.fill(change < 0 ? ceded : gained, { count: Math.abs(change) });
  }
}
