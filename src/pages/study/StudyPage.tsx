import {
  Button,
  Grid,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Artwork } from '@/components/artwork/Artwork'
import { CardReading } from '@/components/card-reading/CardReading'
import { artUrl, deck, groups } from '@/data/deck'
import '@/pages/study/study-page.scss'
import type { Language } from '@/i18n/i18n'
import { NotFoundPage } from '@/pages/not-found/NotFoundPage'

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

export function StudyPage() {
  const { t, i18n } = useTranslation()
  const language = i18n.language as Language
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')
  const cards = deck.filter(
    (card) =>
      (group === 'all' || group === card.group) &&
      normalize(card.names[language]).includes(normalize(query)),
  )

  return (
    <Stack spacing={3}>
      <Typography component="h1" variant="h2">
        {t('studyTitle')}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          fullWidth
          label={t('search')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <TextField
          fullWidth
          select
          label={t('study')}
          value={group}
          onChange={(event) => setGroup(event.target.value)}
        >
          {['all', ...groups].map((value) => (
            <MenuItem key={value} value={value}>
              {t(value)}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      {!cards.length && <Typography role="status">{t('empty')}</Typography>}
      <Grid container component="ul" className="study-grid" spacing={2}>
        {cards.map((card) => (
          <Grid
            component="li"
            key={card.id}
            size={{ xs: 6, sm: 4, md: 3, lg: 2 }}
          >
            <Paper variant="outlined">
              <Stack spacing={1} className="study-tile">
                <Artwork
                  alt=""
                  src={card.image ?? artUrl('card-back.webp')}
                  loading="lazy"
                  width={240}
                  height={360}
                />
                <Button component={Link} to={`/study/${card.id}`}>
                  {card.names[language]}
                </Button>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}

export function StudyCardPage() {
  const { t, i18n } = useTranslation()
  const { cardId } = useParams()
  const card = deck.find((entry) => entry.id === cardId)
  if (!card) return <NotFoundPage />
  const name = card.names[i18n.language as Language]

  return (
    <Grid container spacing={3}>
      {card.image && (
        <Grid size={{ xs: 12, sm: 4 }}>
          <Artwork src={card.image} alt={name} width={640} height={960} />
        </Grid>
      )}
      <Grid size={{ xs: 12, sm: card.image ? 8 : 12 }}>
        <Stack spacing={2}>
          <Button component={Link} to="/study">
            {t('back')}
          </Button>
          <Typography component="h1" variant="h2">
            {name}
          </Typography>
          <CardReading card={card} />
          <Typography color="text.secondary">{t('pending')}</Typography>
        </Stack>
      </Grid>
    </Grid>
  )
}
