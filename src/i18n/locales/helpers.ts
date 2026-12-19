import type { BilingualMap, Language } from '../types';

export function projectEntries<T extends BilingualMap>(
  entries: T,
  lang: Language,
): { [K in keyof T]: string } {
  const result = {} as { [K in keyof T]: string };
  for (const key of Object.keys(entries) as (keyof T)[]) {
    result[key] = entries[key][lang];
  }
  return result;
}
