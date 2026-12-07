import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { deck, drawCards, getReading, groups } from '@/data/deck'

describe('tarot catalog', () => {
  it('has 78 unique cards with distinct artwork and readings in both languages', () => {
    expect(new Set(deck.map((card) => card.id)).size).toBe(78)
    for (const group of groups)
      expect(deck.filter((card) => card.group === group)).toHaveLength(
        group === 'major' ? 22 : 14,
      )
    expect(new Set(deck.map((card) => card.image)).size).toBe(78)
    for (const card of deck) {
      for (const language of ['en', 'pt-BR'] as const) {
        expect(card.names[language]).toBeTruthy()
        expect(getReading(card, language).summary).toBeTruthy()
      }
      expect(card.image, card.id).toBeTruthy()
      expect(
        existsSync(`public/art/${card.image?.split('/').at(-1)}`),
        card.id,
      ).toBe(true)
    }
  })

  it('draws five different cards without modifying the catalog', () => {
    const choice = drawCards(() => 0.5)
    expect(new Set(choice.map((card) => card.id)).size).toBe(5)
    expect(deck[0].id).toBe('the-fool')
  })
})
