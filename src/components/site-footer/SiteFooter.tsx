import {
  Button,
  Stack,
  Typography,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
} from '@mui/material'
import Close from '@mui/icons-material/Close'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Artwork } from '@/components/artwork/Artwork'
import { Effects, type EffectsState } from '@/components/effects/Effects'
import { artUrl } from '@/data/deck'
import '@/components/site-footer/site-footer.scss'
const entries = ['about', 'references', 'settings'] as const
function About() {
  const { t } = useTranslation()
  return (
    <Stack spacing={2}>
      <Typography>{t('creator')}</Typography>
      <Typography>{t('studyIntro')}</Typography>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        className="aurora-story"
      >
        <Artwork alt="Aurora" loading="lazy" src={artUrl('aurora.webp')} />
        <Stack spacing={1}>
          <Typography variant="h3" color="primary">
            {t('aurora')}
          </Typography>
          <Typography>{t('character')}</Typography>
          <Typography>{t('artwork')}</Typography>
        </Stack>
      </Stack>
      <Typography variant="h3" color="primary">
        ♫ {t('musicTitle')}
      </Typography>
      <Typography>{t('soundtrack')}</Typography>
    </Stack>
  )
}
export function SiteFooter({ effects }: { effects: EffectsState }) {
  const { t } = useTranslation()
  const [panel, setPanel] = useState<(typeof entries)[number] | null>(null)
  const close = () => setPanel(null)
  return (
    <footer className="site-footer">
      <span>© Tsara Rosa dos Ventos</span>
      <div>
        {entries.map((key) => (
          <Button key={key} onClick={() => setPanel(key)}>
            {key === 'settings' ? '✦ ' : ''}
            {t(key)}
          </Button>
        ))}
      </div>
      <Link
        href="https://github.com/mhsouza88"
        aria-label={t('profile')}
        target="_blank"
        rel="noopener noreferrer"
        underline="none"
      >
        ✦ @mhsouza88
      </Link>
      <Dialog
        open={!!panel}
        onClose={close}
        maxWidth={panel === 'about' ? 'sm' : 'xs'}
        aria-labelledby="footer-title"
      >
        <DialogTitle id="footer-title">
          {panel && t(panel)}
          <IconButton aria-label={t('close')} onClick={close}>
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {panel === 'about' ? (
            <About />
          ) : panel === 'settings' ? (
            <Effects state={effects} />
          ) : panel === 'references' ? (
            <Stack spacing={2}>
              <Typography color="primary">{t('book')}</Typography>
              <Typography>{t('source')}</Typography>
              <Typography>
                {t('priority')} · {t('spreadPage')}
              </Typography>
            </Stack>
          ) : null}
        </DialogContent>
      </Dialog>
    </footer>
  )
}
