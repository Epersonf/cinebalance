import { ActiveLocale } from '../../shared/i18n/ActiveLocale';
import { Template } from '../../shared/i18n/Template';

export class DrawText {
  static get conferenceTitle(): string {
    return ActiveLocale.messages.draw.conferenceTitle;
  }
  static get conferenceHint(): string {
    return ActiveLocale.messages.draw.conferenceHint;
  }
  static get confirm(): string {
    return ActiveLocale.messages.draw.confirm;
  }
  static get roll(): string {
    return ActiveLocale.messages.draw.roll;
  }
  static get rolling(): string {
    return ActiveLocale.messages.draw.rolling;
  }
  static get skip(): string {
    return ActiveLocale.messages.draw.skip;
  }
  static get winner(): string {
    return ActiveLocale.messages.draw.winner;
  }
  static get nextRound(): string {
    return ActiveLocale.messages.draw.nextRound;
  }
  static get done(): string {
    return ActiveLocale.messages.draw.done;
  }

  static pickedBy(name: string): string {
    return Template.fill(ActiveLocale.messages.draw.pickedBy, { name });
  }
}
