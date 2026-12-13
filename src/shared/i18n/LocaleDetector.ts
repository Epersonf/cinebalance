import { Locale } from './Locale';

export class LocaleDetector {
  static detect(saved: string | null, preferred: readonly string[]): Locale {
    const candidates = [saved ?? '', ...preferred.map((tag) => tag.split('-')[0]!.toLowerCase())];
    return candidates.find((id) => LocaleDetector.isSupported(id)) ?? Locale.En;
  }

  private static isSupported(id: string): id is Locale {
    return (Object.values(Locale) as string[]).includes(id);
  }
}
