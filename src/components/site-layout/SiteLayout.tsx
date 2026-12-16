import { StarField } from '@/components/site-layout/StarField'
import { Container, Stack } from '@mui/material'
import { Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'
import { SiteFooter } from '@/components/site-footer/SiteFooter'
import { useEffects } from '@/components/effects/Effects'
import { SiteHeader } from '@/components/site-header/SiteHeader'
import '@/components/site-layout/site-layout.scss'

export function SiteLayout() {
  const { t } = useTranslation()
  const effects = useEffects()

  return (
    <Stack className="site-shell">
      <StarField />
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        {t('skip')}
      </a>
      <SiteHeader />
      <Container
        component="main"
        id="main-content"
        tabIndex={-1}
        disableGutters
        maxWidth={false}
        className="site-content"
      >
        <Outlet context={effects.onShuffle} />
      </Container>
      <SiteFooter effects={effects} />
    </Stack>
  )
}
