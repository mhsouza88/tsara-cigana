import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

export const languageKey = 'tsara-language'
export type Language = 'en' | 'pt-BR'

export function getInitialLanguage(
  storage?: Pick<Storage, 'getItem'>,
): Language {
  try {
    return (storage ?? window.localStorage).getItem(languageKey) === 'pt-BR'
      ? 'pt-BR'
      : 'en'
  } catch {
    return 'en'
  }
}

const en = {
  draw: 'Draw',
  study: 'Study',
  skip: 'Skip to content',
  theme: 'Switch color theme',
  navigation: 'Main navigation',
  openNavigation: 'Open navigation menu',
  title: 'Tarot reading',
  choose: 'Choose one of the five cards.',
  shuffling: 'Shuffling the cards…',
  shuffle: 'Shuffle again',
  reveal: 'Reveal card {{number}}',
  chosen: 'Your card is {{name}}.',
  studyCard: 'Study this card',
  pause: 'Pause scene',
  play: 'Play scene',
  scene: 'Tsara Rosa dos Ventos at her table, with candles and tarot cards',
  keywords: 'Keywords',
  love: 'Love',
  career: 'Career',
  finances: 'Finances',
  studyTitle: 'Study the deck',
  search: 'Search by card name',
  all: 'All cards',
  major: 'Major Arcana',
  wands: 'Wands',
  cups: 'Cups',
  swords: 'Swords',
  pentacles: 'Pentacles',
  empty: 'No cards found.',
  back: 'Back to the deck',
  missing: 'Page not found',
  missingText: 'This page or card could not be found.',
  home: 'Return to the reading',
  pending: 'The full study notes for this card are coming later.',
  footer: 'Illustrated tarot for reflection and study.',
}

const pt: Record<keyof typeof en, string> = {
  draw: 'Tiragem',
  study: 'Estudo',
  skip: 'Pular para o conteúdo',
  theme: 'Alternar tema',
  navigation: 'Navegação principal',
  openNavigation: 'Abrir menu de navegação',
  title: 'Tiragem de tarô',
  choose: 'Escolha uma das cinco cartas.',
  shuffling: 'Embaralhando as cartas…',
  shuffle: 'Embaralhar novamente',
  reveal: 'Revelar carta {{number}}',
  chosen: 'Sua carta é {{name}}.',
  studyCard: 'Estudar esta carta',
  pause: 'Pausar cena',
  play: 'Animar cena',
  scene: 'Tsara Rosa dos Ventos à mesa, com velas e cartas de tarô',
  keywords: 'Palavras-chave',
  love: 'Amor',
  career: 'Carreira',
  finances: 'Finanças',
  studyTitle: 'Estude o baralho',
  search: 'Busque pelo nome da carta',
  all: 'Todas as cartas',
  major: 'Arcanos Maiores',
  wands: 'Paus',
  cups: 'Copas',
  swords: 'Espadas',
  pentacles: 'Ouros',
  empty: 'Nenhuma carta encontrada.',
  back: 'Voltar ao baralho',
  missing: 'Página não encontrada',
  missingText: 'Esta página ou carta não foi encontrada.',
  home: 'Voltar à tiragem',
  pending: 'O conteúdo completo de estudo desta carta será adicionado depois.',
  footer: 'Tarô ilustrado para reflexão e estudo.',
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
