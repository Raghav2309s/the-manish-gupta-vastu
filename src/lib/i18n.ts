export type Locale = "en" | "hi";

export interface LocalizedText {
  en: string;
  hi: string;
}

export function t(locale: Locale, text: LocalizedText): string {
  return locale === "hi" ? text.hi : text.en;
}
