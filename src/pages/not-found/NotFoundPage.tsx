import { Button, Stack, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <Stack spacing={2}>
      <Typography component="h1" variant="h2">
        {t('missing')}
      </Typography>
      <Typography>{t('missingText')}</Typography>
      <Button component={Link} to="/" variant="contained">
        {t('home')}
      </Button>
      <Button component={Link} to="/study">
        {t('study')}
      </Button>
    </Stack>
  )
}
