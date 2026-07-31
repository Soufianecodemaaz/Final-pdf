import en from '../../messages/en.json';
import lv from '../../messages/lv.json';
import lt from '../../messages/lt.json';
import et from '../../messages/et.json';
import { SupportedLocale } from '../types';

const TRANSLATIONS: Record<SupportedLocale, any> = {
  en,
  lv,
  lt,
  et,
};

export function getTranslations(locale: SupportedLocale) {
  return TRANSLATIONS[locale] || TRANSLATIONS.en;
}

export function isValidLocale(locale: string): locale is SupportedLocale {
  return ['lv', 'lt', 'et', 'en'].includes(locale);
}

export function parseUrlPath(pathname: string): { locale: SupportedLocale; slug: string } {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) {
    return { locale: 'en', slug: '' };
  }

  const firstPart = parts[0];
  if (isValidLocale(firstPart)) {
    const slug = parts.slice(1).join('/');
    return { locale: firstPart, slug };
  }

  return { locale: 'en', slug: parts.join('/') };
}
