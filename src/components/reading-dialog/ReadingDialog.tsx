import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  Button,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import Close from '@mui/icons-material/Close'
import ZoomIn from '@mui/icons-material/ZoomIn'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { Language } from '@/i18n/i18n'
import type { Card } from '@/data/deck'
import { Artwork } from '@/components/artwork/Artwork'
import { CardReading } from '@/components/card-reading/CardReading'
import '@/components/reading-dialog/reading-dialog.scss'

type Props = {
  card: Card
  onClose: () => void
  position?: string
  results?: Card[]
  onMove?: (card: Card) => void
}
export function ReadingDialog({
  card,
  onClose,
  position,
  results,
  onMove,
}: Props) {
  const { t, i18n } = useTranslation()
  const [zoom, setZoom] = useState(false)
  const [open, setOpen] = useState(true)
  const name = card.names[i18n.language as Language]
  const index = results?.indexOf(card) ?? -1
  const start =
    card.index < 22
      ? 5 + card.index * 2
      : 56 +
        Math.floor((card.index - 22) / 14) * 30 +
        ((card.index - 22) % 14) * 2
  function move(delta: number) {
    const next = results?.[index + delta]
    if (next && onMove) onMove(next)
  }
  const close = () => setOpen(false)
  return (
    <Dialog
      open={open}
      onClose={close}
      slotProps={{ transition: { onExited: onClose } }}
      maxWidth="md"
      aria-labelledby="reading-title"
      onKeyDown={(event) => {
        if (zoom) return
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}
    >
      <IconButton
        className="close-modal"
        aria-label={t('close')}
        onClick={close}
      >
        <Close />
      </IconButton>
      <DialogContent>
        <Stack
          className="reading"
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
        >
          <Button
            className="zoom-card"
            onClick={() => setZoom(true)}
            aria-label={t('zoom')}
          >
            <Artwork src={card.image} alt={name} />
            <ZoomIn />
            {t('zoom')}
          </Button>
          <Stack spacing={2} className="reading-copy">
            {position && (
              <Typography component="p" variant="h3" color="primary">
                {position}
              </Typography>
            )}
            <Typography variant="overline" color="primary">
              {t(card.group === 'major' ? 'major' : 'minor')}
            </Typography>
            <Typography
              variant="h2"
              id="reading-title"
              aria-live="polite"
              aria-atomic="true"
            >
              {name}
            </Typography>
            <CardReading card={card} />
            <Typography variant="caption" color="text.secondary">
              {t('book')} · {t('pages', { start, end: start + 1 })}
            </Typography>
            {results && results.length > 1 && (
              <Stack sx={styles.navigation} direction="row">
                <Button disabled={index === 0} onClick={() => move(-1)}>
                  ← {t('previous')}
                </Button>
                <Typography variant="caption">
                  {index + 1} / {results.length}
                </Typography>
                <Button
                  disabled={index === results.length - 1}
                  onClick={() => move(1)}
                >
                  {t('next')} →
                </Button>
              </Stack>
            )}
            {!results && (
              <Button component={Link} to={'/study/' + card.id}>
                {t('studyCard')}
              </Button>
            )}
          </Stack>
        </Stack>
      </DialogContent>
      <Dialog
        open={zoom}
        onClose={() => setZoom(false)}
        slotProps={{ paper: { 'aria-label': name } }}
        maxWidth="sm"
        className="full-card"
      >
        <IconButton
          className="close-modal"
          onClick={() => setZoom(false)}
          aria-label={t('close')}
        >
          <Close />
        </IconButton>
        <Artwork src={card.image} alt={name} />
      </Dialog>
    </Dialog>
  )
}

const styles = {
  navigation: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
} as const
