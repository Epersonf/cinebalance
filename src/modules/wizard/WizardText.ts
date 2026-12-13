import { ActiveLocale } from '../../shared/i18n/ActiveLocale';
import { Template } from '../../shared/i18n/Template';

export class WizardText {
  static get steps(): string[] {
    return ActiveLocale.messages.wizard.steps;
  }
  static get poolName(): string {
    return ActiveLocale.messages.wizard.poolName;
  }
  static get icon(): string {
    return ActiveLocale.messages.wizard.icon;
  }
  static get color(): string {
    return ActiveLocale.messages.wizard.color;
  }
  static get rules(): string {
    return ActiveLocale.messages.wizard.rules;
  }
  static get rulesHint(): string {
    return ActiveLocale.messages.wizard.rulesHint;
  }
  static get addMember(): string {
    return ActiveLocale.messages.wizard.addMember;
  }
  static get removeMember(): string {
    return ActiveLocale.messages.wizard.removeMember;
  }
  static get takePhoto(): string {
    return ActiveLocale.messages.wizard.takePhoto;
  }
  static get uploadPhoto(): string {
    return ActiveLocale.messages.wizard.uploadPhoto;
  }
  static get photoFailed(): string {
    return ActiveLocale.messages.wizard.photoFailed;
  }
  static get next(): string {
    return ActiveLocale.messages.wizard.next;
  }
  static get finish(): string {
    return ActiveLocale.messages.wizard.finish;
  }
  static get fixedUrn(): string {
    return ActiveLocale.messages.wizard.fixedUrn;
  }
  static get fixedUrnHint(): string {
    return ActiveLocale.messages.wizard.fixedUrnHint;
  }
  static get freeCap(): string {
    return ActiveLocale.messages.wizard.freeCap;
  }
  static get freeCapHint(): string {
    return ActiveLocale.messages.wizard.freeCapHint;
  }
  static get quota(): string {
    return ActiveLocale.messages.wizard.quota;
  }
  static get preview(): string {
    return ActiveLocale.messages.wizard.preview;
  }

  static memberName(position: number): string {
    return Template.fill(ActiveLocale.messages.wizard.memberName, { count: position });
  }
}
