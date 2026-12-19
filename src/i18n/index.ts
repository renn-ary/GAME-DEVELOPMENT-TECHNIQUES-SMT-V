import { ID } from './locales/id';
import { EN } from './locales/en';
import type { Dictionary, Language, TranslationParams } from './types';

const dictionaries: Record<Language, Dictionary> = { id: ID, en: EN };
let currentLanguage: Language = 'id';
const listeners = new Set<(language: Language) => void>();
const warnedMissing = new Set<string>();

export type { Language, TranslationKey, Dictionary, TranslationParams } from './types';

export function getLanguage(): Language {
  return currentLanguage;
}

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

function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}

export function t(
  key: string,
  paramsOrFallback?: TranslationParams | string,
  fallback?: string,
): string {
  const params = typeof paramsOrFallback === 'object' && paramsOrFallback !== null ? paramsOrFallback : undefined;
  const resolvedFallback = typeof paramsOrFallback === 'string' ? paramsOrFallback : (fallback ?? key);

  const active = dictionaries[currentLanguage];
  let template = active[key];

  if (template === undefined) {
    const isDev = typeof import.meta !== 'undefined' && (import.meta as { env?: { DEV?: boolean } }).env?.DEV;
    if (isDev) {
      const warnKey = `${currentLanguage}:${key}`;
      if (!warnedMissing.has(warnKey)) {
        warnedMissing.add(warnKey);
        console.warn(`[i18n] Missing translation for "${key}" in "${currentLanguage}"`);
      }
    }
    template = dictionaries.en[key] ?? dictionaries.id[key] ?? resolvedFallback;
  }

  return interpolate(template, params);
}

export function hasTranslation(key: string, language: Language = currentLanguage): boolean {
  return key in dictionaries[language];
}

export function getDictionary(language: Language): Readonly<Dictionary> {
  return dictionaries[language];
}

/** Translates literal UI copy passed through the shared DOM helper. */
export function translateText(value: string): string {
  return dictionaries[currentLanguage][`text.${value}`] ?? value;
}
