import { Stack, Typography, Button, useMediaQuery } from '@mui/material'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Artwork } from '@/components/artwork/Artwork'
import { artUrl } from '@/data/deck'
export function NotFoundPage() {
  const { t } = useTranslation()
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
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
        <Typography variant="h3" color="primary">
          404
        </Typography>
        <Typography variant="h1">{t('missing')}</Typography>
        <Typography>{t('missingText')}</Typography>
        <Button component={Link} to="/" variant="contained">
          {t('home')}
        </Button>
      </Stack>
    </Stack>
  )
}

const styles = {
  layout: { alignItems: 'center', justifyContent: 'center' },
  picture: { maxWidth: 540 },
  message: { alignItems: 'center' },
} as const
