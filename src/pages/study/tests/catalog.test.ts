import { it, expect } from 'vitest'
import { initial, searchDeck } from '@/pages/study/catalog'
import { deck, getReading } from '@/data/deck'
it('supports bilingual names, accent-insensitive queries and court filters', () => {
  expect(searchDeck(initial, 'en').results).toHaveLength(78)
  expect(
    searchDeck(
      { ...initial, rank: 'queen', suit: 'cups' },
      'pt-BR',
    ).results.map((card) => card.id),
  ).toEqual(['queen-of-cups'])
  expect(
    searchDeck({ ...initial, name: 'as de ouros' }, 'en').results[0].id,
  ).toBe('ace-of-pentacles')
})
it('combines a keyword with a card name and returns an empty result for mismatches', () => {
  const keyword = getReading(deck[17], 'en').keywords.split(', ')[0]
  expect(
    searchDeck({ ...initial, keyword, name: 'The Star' }, 'en').results,
  ).toEqual([deck[17]])
  expect(
    searchDeck({ ...initial, name: 'The Star', keyword: 'xyzzy' }, 'en')
      .results,
  ).toEqual([])
})
