import { usePageMetadata } from '@/app/usePageMetadata'
import { Stack, Typography, Button } from '@mui/material'
import { Link, useOutletContext } from 'react-router'
import type { EffectsState } from '@/components/effects/Effects'
import { useTranslation } from 'react-i18next'
import { Artwork } from '@/components/artwork/Artwork'
import { artUrl } from '@/data/deck'
export function NotFoundPage() {
  const { t } = useTranslation()
  usePageMetadata('missing')
  const { reduced } = useOutletContext<EffectsState>()
  return (
    <Stack
      sx={styles.layout}
      direction={{ xs: 'column', md: 'row' }}
      spacing={4}
    >
      <Stack sx={styles.picture}>
        <Artwork
          alt={t('stars')}
          src={artUrl(reduced ? 'aurora.webp' : 'starlight.gif')}
          width={540}
          height={360}
        />
      </Stack>
      <Stack sx={styles.message} spacing={2}>
        <Typography component="span" variant="h3" color="primary">
          404
        </Typography>
        <Typography id="page-title" variant="h1" align="center">
          {t('missing')}
        </Typography>
        <Typography align="center">{t('missingText')}</Typography>
        <Button component={Link} to="/" variant="contained">
          {t('home')}
        </Button>
      </Stack>
    </Stack>
  )
}

const styles = {
  layout: { alignItems: 'center', justifyContent: 'center' },
  picture: { maxWidth: 540, minWidth: 0 },
  message: { alignItems: 'center', minWidth: 0, maxWidth: '100%' },
} as const
