import { deck, getReading } from '@/data/deck'
import type { Language } from '@/i18n/i18n'

export const filters = {
  arc: ['all', 'major', 'minor'],
  suit: ['pentacles', 'wands', 'swords', 'cups'],
  rank: ['king', 'queen', 'knight', 'page'],
}
export const initial = {
  arc: 'all',
  suit: '',
  rank: '',
  name: '',
  keyword: '',
  exact: '',
}
export type Search = typeof initial
function normalise(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replaceAll('pajem', 'valete')
    .trim()
}
const entries = deck.map((card) => {
  const keywords = (language: Language) =>
    getReading(card, language).keywords.split(', ')
  return {
    card,
    names: Object.values(card.names).map(normalise),
    tags: { en: keywords('en'), 'pt-BR': keywords('pt-BR') },
  }
})
export function searchDeck(search: Search, language: Language) {
  const terms = normalise(search.name).split(/\s+/)
  const query = normalise(search.keyword)
  const counts = new Map<string, number>()
  const matches = entries.filter(({ card, names, tags }) => {
    const arc = card.group === 'major' ? 'major' : 'minor'
    if (search.arc !== 'all' && search.arc !== arc) return false
    if (search.suit && search.suit !== card.group) return false
    if (search.rank && !card.id.startsWith(search.rank + '-of-')) return false
    if (!terms.every((term) => names.some((name) => name.includes(term))))
      return false
    const match = (tag: string) =>
      search.exact ? search.exact === tag : normalise(tag).includes(query)
    const labels = tags[language].filter(match)
    if (!labels.length)
      labels.push(...tags[language === 'en' ? 'pt-BR' : 'en'].filter(match))
    for (const tag of labels) counts.set(tag, (counts.get(tag) ?? 0) + 1)
    return labels.length > 0
  })
  const suggestions = [...counts.keys()]
    .sort(
      (a, b) =>
        Number(normalise(b) === query) - Number(normalise(a) === query) ||
        counts.get(b)! - counts.get(a)! ||
        a.localeCompare(b, language),
    )
    .slice(0, 6)
  return { suggestions, results: matches.map((entry) => entry.card) }
}
