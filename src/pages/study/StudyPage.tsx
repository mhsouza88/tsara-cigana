import { usePageMetadata } from '@/app/usePageMetadata'
import { Button, Chip, Stack, Typography, TextField } from '@mui/material'
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { Language } from '@/i18n/i18n'
import { artUrl, deck, type Card } from '@/data/deck'
import { Artwork } from '@/components/artwork/Artwork'
import { ReadingDialog } from '@/components/reading-dialog/ReadingDialog'
import { NotFoundPage } from '@/pages/not-found/NotFoundPage'
import {
  filters,
  initial,
  searchDeck,
  type Search,
} from '@/pages/study/catalog'
import '@/pages/study/study-page.scss'

const labels = { arc: 'arcana', suit: 'suits', rank: 'court' }
const symbols = {
  major: '',
  pentacles: '♦',
  wands: '♣',
  swords: '♠',
  cups: '♥',
}
export function StudyPage({ sharedCard }: { sharedCard?: Card }) {
  const { t, i18n } = useTranslation()
  const language = i18n.language as Language
  const [search, setSearch] = useState(initial)
  const [selected, setSelected] = useState<Card>()
  usePageMetadata('study', sharedCard ?? selected)
  const { results, suggestions } = searchDeck(search, language)
  const update = (next: Partial<Search>) => setSearch({ ...search, ...next })
  function toggle(group: keyof typeof filters, key: string) {
    if (group === 'arc') update({ arc: key, suit: '', rank: '' })
    else update({ arc: 'minor', [group]: search[group] === key ? '' : key })
  }
  const clear = () => setSearch(initial)
  return (
    <Stack spacing={2} className="catalog">
      <Typography id="page-title" variant="h1">
        {t('studyTitle')}
      </Typography>
      <Stack spacing={2} direction={{ xs: 'column', md: 'row' }}>
        <TextField
          fullWidth
          type="search"
          slotProps={{ inputLabel: { shrink: true } }}
          label={t('search')}
          placeholder={t('nameExample')}
          value={search.name}
          onChange={(e) => update({ name: e.target.value })}
        />
        <TextField
          fullWidth
          type="search"
          slotProps={{ inputLabel: { shrink: true } }}
          label={t('keyword')}
          placeholder={t('tagExample')}
          value={search.keyword}
          onChange={(e) => update({ keyword: e.target.value, exact: '' })}
        />
      </Stack>
      <Stack sx={styles.tags} direction="row">
        {suggestions.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            aria-pressed={search.exact === tag}
            color={search.exact === tag ? 'primary' : 'default'}
            onClick={() => {
              const keyword = search.exact === tag ? '' : tag
              update({ keyword, exact: keyword })
            }}
          />
        ))}
      </Stack>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
        <Stack spacing={2} className="filters">
          {(Object.keys(filters) as (keyof typeof filters)[]).map((group) => (
            <Stack key={group} spacing={1}>
              <Typography color="primary">{t(labels[group])}</Typography>
              <Stack sx={styles.choices} direction="row">
                {filters[group].map((key) => (
                  <Chip
                    key={key}
                    label={t(key)}
                    aria-pressed={search[group] === key}
                    color={search[group] === key ? 'primary' : 'default'}
                    onClick={() => toggle(group, key)}
                  />
                ))}
              </Stack>
            </Stack>
          ))}
          <Button onClick={clear}>{t('clear')}</Button>
        </Stack>
        <Stack sx={styles.results} spacing={1}>
          <Typography color="primary" role="status">
            {t('count', { count: results.length })}
          </Typography>
          <div className="result-list">
            {results.map((card) => (
              <Button
                variant="outlined"
                key={card.id}
                onClick={() => setSelected(card)}
              >
                <span aria-hidden="true">
                  {symbols[card.group] || card.index}
                </span>
                {card.names[language]}
                <span aria-hidden="true">›</span>
              </Button>
            ))}
          </div>
          {!results.length && (
            <Stack sx={styles.empty} spacing={2} className="empty">
              <Artwork src={artUrl('aurora.webp')} alt="Aurora" />
              <Typography variant="h2">{t('empty')}</Typography>
              <Typography>{t('tryAgain')}</Typography>
              <Button onClick={clear}>{t('all')}</Button>
            </Stack>
          )}
        </Stack>
      </Stack>
      {selected && (
        <ReadingDialog
          card={selected}
          results={results}
          onMove={setSelected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </Stack>
  )
}
export function StudyCardPage() {
  const { cardId } = useParams()
  const navigate = useNavigate()
  const card = deck.find((item) => item.id === cardId)
  if (!card) return <NotFoundPage />
  return (
    <>
      <StudyPage sharedCard={card} />
      <ReadingDialog
        card={card}
        results={deck}
        onMove={(next) => navigate('/study/' + next.id, { replace: true })}
        onClose={() => navigate('/study', { replace: true })}
      />
    </>
  )
}

const styles = {
  tags: { gap: 1, flexWrap: 'wrap' },
  choices: { flexWrap: 'wrap', gap: 1 },
  results: { flex: 1 },
  empty: { alignItems: 'center' },
} as const
