import { Box, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { getReading } from '@/data/deck'
import type { Card } from '@/data/deck'
import '@/components/card-reading/card-reading.scss'
import type { Language } from '@/i18n/i18n'

export function CardReading({ card }: { card: Card }) {
  const { t, i18n } = useTranslation()
  const reading = getReading(card, i18n.language as Language)
  const topics = ['love', 'career', 'finances'] as const

  return (
    <Stack spacing={2}>
      <Typography>{reading.summary}</Typography>
      {reading.keywords && (
        <Typography color="text.secondary">
          {t('keywords')} · {reading.keywords}
        </Typography>
      )}
      {reading.love && (
        <Stack component="dl" spacing={1} className="reading-topics">
          {topics.map((topic) => (
            <Box key={topic}>
              <Typography component="dt" variant="subtitle2">
                {t(topic)}
              </Typography>
              <Typography component="dd">{reading[topic]}</Typography>
            </Box>
          ))}
        </Stack>
      )}
    </Stack>
  )
}
