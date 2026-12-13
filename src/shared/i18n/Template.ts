export class Template {
  static fill(text: string, values: Record<string, string | number>): string {
    return text.replace(/\{(\w+)\}/g, (slot, key: string) => String(values[key] ?? slot));
  }
}
