import { ActiveLocale } from '../../shared/i18n/ActiveLocale';
import { Template } from '../../shared/i18n/Template';

export class HelpText {
  private static readonly spiritIcons = ['🗳️', '📽️', '🤝'];
  static get title(): string {
    return ActiveLocale.messages.help.title;
  }
  static get tabs(): string[] {
    return ActiveLocale.messages.help.tabs;
  }
  static get transparency(): string[] {
    return ActiveLocale.messages.help.transparency;
  }
  static get couple(): string {
    return ActiveLocale.messages.help.couple;
  }
  static get trioFixed(): string {
    return ActiveLocale.messages.help.trioFixed;
  }
  static get trioFree(): string {
    return ActiveLocale.messages.help.trioFree;
  }

  static get spirit(): [string, string][] {
    return ActiveLocale.messages.help.spirit.map((text, index) => [HelpText.spiritIcons[index]!, text]);
  }

  static get people(): string[] {
    return ActiveLocale.messages.help.people;
  }

  static session(position: number): string {
    return Template.fill(ActiveLocale.messages.help.session, { count: position });
  }

  static total(count: number): string {
    return Template.fill(ActiveLocale.messages.help.total, { count });
  }

  static wins(name: string): string {
    return Template.fill(ActiveLocale.messages.help.wins, { name });
  }
}
