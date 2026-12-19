export type Language = 'id' | 'en';
export type TranslationKey = string;
export type Dictionary = Record<string, string>;
export type TranslationParams = Record<string, string | number>;

export interface BilingualEntry {
  id: string;
  en: string;
}

export type BilingualMap = Record<string, BilingualEntry>;
