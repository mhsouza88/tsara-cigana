import { usePageMetadata } from '@/app/usePageMetadata'
import {
  Button,
  Stack,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'
import Shuffle from '@mui/icons-material/Shuffle'
import Sun from '@mui/icons-material/WbSunnyOutlined'
import { useState, useEffect, useRef } from 'react'
import type { EffectsState } from '@/components/effects/Effects'
import { useOutletContext } from 'react-router'
import { useTranslation } from 'react-i18next'
import { OracleScene } from '@/components/oracle-scene/OracleScene'
import { CardTray } from '@/components/card-tray/CardTray'
import { ReadingDialog } from '@/components/reading-dialog/ReadingDialog'
import { Artwork } from '@/components/artwork/Artwork'
import { artUrl, drawCards, type Card } from '@/data/deck'
import { dailyCard } from '@/pages/draw/daily'
import '@/pages/draw/draw-page.scss'

function deal() {
  return { cards: drawCards(), selected: [] as Card[] }
}
function Guide() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>{t('guide')}</Button>
      <Dialog open={open} onClose={close} aria-labelledby="guide-title">
        <DialogTitle id="guide-title">{t('priority')}</DialogTitle>
        <DialogContent>
          {t('instructions')}
          <ol>
            {Array.from({ length: 5 }, (_, index) => (
              <li key={index}>{t('positions.' + index)}</li>
            ))}
          </ol>
          <Typography variant="caption">
            {t('book')} · {t('spreadPage')}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={close}>{t('close')}</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
export function DrawPage() {
  const { t, i18n } = useTranslation()
  const { reduced, onShuffle } = useOutletContext<EffectsState>()
  const [mode, setMode] = useState<'free' | 'priority'>('free')
  const [hands, setHands] = useState(() => ({ free: deal(), priority: deal() }))
  const [round, setRound] = useState(0)
  const [ready, setReady] = useState(-1)
  const [loading, setLoading] = useState(true)
  const [reading, setReading] = useState<{ card: Card; day?: Date }>()
  usePageMetadata('draw', reading?.card)
  const [turning, setTurning] = useState(false)
  const timer = useRef<number>(0)
  const priority = mode === 'priority'
  const hand = hands[mode]
  const busy = ready !== round || turning
  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 4000)
    return () => {
      clearTimeout(timeout)
      clearTimeout(timer.current)
    }
  }, [])
  function select(card: Card) {
    if (busy) return
    if (hand.selected.includes(card)) return setReading({ card })
    setHands({
      ...hands,
      [mode]: { ...hand, selected: [...hand.selected, card] },
    })
    if (reduced) return setReading({ card })
    setTurning(true)
    timer.current = window.setTimeout(() => {
      setReading({ card })
      setTurning(false)
    }, 410)
  }
  function shuffle() {
    onShuffle()
    setHands({ ...hands, [mode]: deal() })
    setRound(round + 1)
  }
  function today() {
    const day = new Date()
    setReading({ day, card: dailyCard(day) })
  }
  function position() {
    if (!reading) return
    if (reading.day)
      return t('today') + ' · ' + reading.day.toLocaleDateString(i18n.language)
    if (priority) return t('positions.' + hand.cards.indexOf(reading.card))
  }
  return (
    <Stack
      sx={styles.layout}
      direction={{ xs: 'column', md: 'row' }}
      className="draw"
    >
      <Stack
        sx={styles.scene}
        className={priority ? 'compact-scene' : undefined}
      >
        <OracleScene reduced={reduced} onReady={() => setLoading(false)} />
      </Stack>
      <Stack
        sx={styles.panel}
        className={priority ? 'draw-panel priority' : 'draw-panel'}
      >
        <ToggleButtonGroup
          exclusive
          size="small"
          color="primary"
          value={mode}
          onChange={(_, value) => {
            if (value) setMode(value)
          }}
          disabled={busy}
          aria-label={t('method')}
        >
          <ToggleButton value="free">{t('free')}</ToggleButton>
          <ToggleButton value="priority">{t('priority')}</ToggleButton>
        </ToggleButtonGroup>
        <Typography id="page-title" variant="h1">
          {t(priority ? 'five' : 'choose')}
        </Typography>
        {priority ? (
          <Guide />
        ) : (
          <Typography color="text.secondary">{t('hint')}</Typography>
        )}
        {loading ? (
          <Stack
            sx={styles.loader}
            role="status"
            spacing={1}
            className="loading-card"
          >
            <Artwork alt="" src={artUrl('card-back.webp')} />
            {t('loading')}
          </Stack>
        ) : (
          <CardTray
            reduced={reduced}
            {...hand}
            priority={priority}
            shuffling={ready !== round}
            round={round}
            onReady={setReady}
            onSelect={select}
          />
        )}
        <Stack className="draw-actions" sx={styles.actions} direction="row">
          <Button
            variant="contained"
            startIcon={<Shuffle />}
            disabled={busy}
            onClick={shuffle}
          >
            {t('shuffle')}
          </Button>
          <Button
            variant="outlined"
            startIcon={<Sun />}
            disabled={busy}
            onClick={today}
          >
            {t('today')}
          </Button>
        </Stack>
      </Stack>
      {reading && (
        <ReadingDialog
          card={reading.card}
          position={position()}
          onClose={() => setReading(undefined)}
        />
      )}
    </Stack>
  )
}

const styles = {
  layout: {
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: { xs: 3.25, md: 0 },
  },
  scene: {
    width: { xs: '100%', md: '51%' },
    maxWidth: { xs: 540, md: 'none' },
  },
  panel: {
    alignItems: 'center',
    width: { xs: '100%', md: '46%' },
    maxWidth: { xs: 490, md: 'none' },
  },
  loader: { alignItems: 'center' },
  actions: {
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: { xs: 0.875, md: 1.5 },
  },
} as const
