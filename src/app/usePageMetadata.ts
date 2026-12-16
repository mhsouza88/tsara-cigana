import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { getReading, type Card } from '@/data/deck'
import type { Language } from '@/i18n/i18n'

export function usePageMetadata(
  page: 'draw' | 'study' | 'missing',
  card?: Card,
) {
  const { t, i18n } = useTranslation()
  const language = i18n.language as Language
  const name = card?.names[language]
  const title = card
    ? t('cardTitle', { name })
    : t(page === 'missing' ? 'missing' : page + 'Title')
  const description = card
    ? name + ' — ' + getReading(card, language).summary
    : t(page + 'Description')

  useEffect(() => {
    document.title = title + ' | Tsara Rosa dos Ventos'
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
  }, [title, description])
}
