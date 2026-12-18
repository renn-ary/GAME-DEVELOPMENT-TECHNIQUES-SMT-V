import { ID } from './locales/id';
import { EN } from './locales/en';
import type { Dictionary, Language } from './types';

const dictionaries: Record<Language, Dictionary> = { id: ID, en: EN };
let currentLanguage: Language = 'id';
const listeners = new Set<(language: Language) => void>();

export function getLanguage(): Language { return currentLanguage; }
export function setLanguage(language: Language): void {
  if (language !== 'id' && language !== 'en') return;
  if (currentLanguage === language) return;
  currentLanguage = language;
  for (const listener of listeners) listener(language);
}
export function onLanguageChange(listener: (language: Language) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
export function t(key: string, fallback = key): string {
  return dictionaries[currentLanguage][key] ?? dictionaries.en[key] ?? fallback;
}

/** Translates literal UI copy passed through the shared DOM helper. */
export function translateText(value: string): string {
  return dictionaries[currentLanguage][`text.${value}`] ?? value;
}
