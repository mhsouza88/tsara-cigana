import { Button, Divider, Grid, Paper, Stack, Typography } from '@mui/material'
import ShuffleOutlined from '@mui/icons-material/ShuffleOutlined'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { OracleScene } from '@/components/oracle-scene/OracleScene'
import { CardTray } from '@/components/card-tray/CardTray'
import { CardReading } from '@/components/card-reading/CardReading'
import { drawCards } from '@/data/deck'
import type { Card } from '@/data/deck'
import '@/pages/draw/draw-page.scss'
import type { Language } from '@/i18n/i18n'

export function DrawPage() {
  const { t, i18n } = useTranslation()
  const [deal, setDeal] = useState(() => ({ cards: drawCards(), round: 0 }))
  const [readyRound, setReadyRound] = useState(-1)
  const [selected, setSelected] = useState<Card>()
  const heading = useRef<HTMLHeadingElement>(null)
  const shuffling = readyRound !== deal.round
  const language = i18n.language as Language
  const onReady = useCallback((round: number) => setReadyRound(round), [])

  useEffect(() => {
    if (selected) heading.current?.focus()
  }, [selected])

  function shuffleAgain() {
    if (shuffling) return
    setSelected(undefined)
    setDeal((previous) => ({ cards: drawCards(), round: previous.round + 1 }))
  }

  return (
    <Grid container spacing={{ xs: 2, md: 4 }}>
      <Grid size={{ xs: 12, md: 7 }}>
        <OracleScene />
      </Grid>
      <Grid size={{ xs: 12, md: 5 }}>
        <Paper variant="outlined" component="section">
          <Stack spacing={2} className="draw-panel">
            <Typography component="h1" variant="h2">
              {t('title')}
            </Typography>
            <Typography role="status" color="text.secondary">
              {selected
                ? t('chosen', { name: selected.names[language] })
                : t(shuffling ? 'shuffling' : 'choose')}
            </Typography>
            <CardTray
              cards={deal.cards}
              round={deal.round}
              shuffling={shuffling}
              selected={selected}
              onReady={onReady}
              onSelect={setSelected}
            />
            <Button
              variant="outlined"
              startIcon={<ShuffleOutlined />}
              onClick={shuffleAgain}
              aria-disabled={shuffling}
            >
              {t('shuffle')}
            </Button>
            {selected && (
              <>
                <Divider />
                <Typography
                  ref={heading}
                  tabIndex={-1}
                  component="h2"
                  variant="h3"
                >
                  {selected.names[language]}
                </Typography>
                <CardReading card={selected} />
                <Button
                  variant="contained"
                  component={Link}
                  to={`/study/${selected.id}`}
                >
                  {t('studyCard')}
                </Button>
              </>
            )}
          </Stack>
        </Paper>
      </Grid>
    </Grid>
  )
}
