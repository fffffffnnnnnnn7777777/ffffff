export type Locale = 'ar' | 'tr' | 'en' | 'fr' | 'de' | 'es';
export const locales: Locale[] = ['ar', 'tr', 'en', 'fr', 'de', 'es'];
export function t(value: unknown, locale: Locale = 'ar', fallback: Locale = 'tr') {
  const record = (value ?? {}) as Record<string, string>;
  return record[locale] || record[fallback] || record.ar || record.tr || '';
}
