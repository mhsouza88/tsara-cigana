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
    expect(i18n.t('draw')).toBe('Reading')
  })

  it('uses the shared page language until the visitor chooses a preference', () => {
    const path = '/tsara-cigana/pt-br/'
    expect(getInitialLanguage(localStorage, path)).toBe('pt-BR')
    expect(localStorage.getItem(languageKey)).toBeNull()
    localStorage.setItem(languageKey, 'en')
    expect(getInitialLanguage(localStorage, path)).toBe('en')
    localStorage.setItem(languageKey, 'pt-BR')
    expect(getInitialLanguage(localStorage, '/tsara-cigana/')).toBe('pt-BR')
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

it('credits both fortune tellers and translates the soundtrack title', async () => {
  await setLanguage('en')
  expect(i18n.t('creator')).toContain('fortune teller')
  expect(i18n.t('character')).toContain('fortune teller')
  expect(i18n.t('musicTitle')).toBe('Luar de Veludo (Velvet Moonlight)')
  await setLanguage('pt-BR')
  expect(i18n.t('character')).toContain('cartomante')
})
