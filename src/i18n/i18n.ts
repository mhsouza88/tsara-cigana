import en from '@/i18n/en.json'
import pt from '@/i18n/pt-BR.json'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

export const languageKey = 'tsara-language'
export type Language = 'en' | 'pt-BR'

export function getInitialLanguage(
  storage?: Pick<Storage, 'getItem'>,
  pathname = window.location.pathname,
): Language {
  const fallback =
    pathname.endsWith('/pt-br/') || pathname.endsWith('/pt-br/index.html')
      ? 'pt-BR'
      : 'en'
  try {
    const saved = (storage ?? window.localStorage).getItem(languageKey)
    return saved === 'pt-BR' || saved === 'en' ? saved : fallback
  } catch {
    return fallback
  }
}

const initialLanguage = getInitialLanguage()
document.documentElement.lang = initialLanguage
void i18n.use(initReactI18next).init({
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs: ['en', 'pt-BR'],
  resources: { en: { translation: en }, 'pt-BR': { translation: pt } },
  interpolation: { escapeValue: false },
})

export function setLanguage(language: Language) {
  document.documentElement.lang = language
  try {
    window.localStorage.setItem(languageKey, language)
  } catch {
    /* Session switching still works. */
  }
  return i18n.changeLanguage(language)
}
