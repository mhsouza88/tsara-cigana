import { beforeEach, describe, expect, it } from 'vitest'
import i18n from 'i18next'
import { getInitialLanguage, languageKey, setLanguage } from '@/i18n/i18n'

describe('language preference', () => {
  beforeEach(() => localStorage.clear())

  it('defaults to English on a first visit', () => {
    expect(getInitialLanguage()).toBe('en')
  })

  it('persists a Portuguese choice and a switch back to English', async () => {
    await setLanguage('pt-BR')
    expect(getInitialLanguage()).toBe('pt-BR')
    expect(document.documentElement.lang).toBe('pt-BR')
    expect(i18n.t('draw')).toBe('Tiragem')
    await setLanguage('en')
    expect(localStorage.getItem(languageKey)).toBe('en')
    expect(getInitialLanguage()).toBe('en')
    expect(i18n.t('draw')).toBe('Draw')
  })

  it('uses English when storage is blocked', () => {
    expect(
      getInitialLanguage({
        getItem: () => {
          throw new Error('Blocked')
        },
      }),
    ).toBe('en')
  })
})
