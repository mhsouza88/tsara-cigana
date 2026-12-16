import { StarField } from '@/components/site-layout/StarField'
import { Container, Stack } from '@mui/material'
import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { SiteFooter } from '@/components/site-footer/SiteFooter'
import { useEffects } from '@/components/effects/Effects'
import { SiteHeader } from '@/components/site-header/SiteHeader'
import '@/components/site-layout/site-layout.scss'

export function SiteLayout() {
  const { t } = useTranslation()
  const effects = useEffects()
  const { pathname } = useLocation()
  const { cardId } = useParams()
  const previousPath = useRef(pathname)
  useEffect(() => {
    if (previousPath.current !== pathname && !cardId) {
      document.getElementById('main-content')?.focus()
    }
    previousPath.current = pathname
  }, [pathname, cardId])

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
        aria-labelledby="page-title"
        tabIndex={-1}
        disableGutters
        maxWidth={false}
        className="site-content"
      >
        <Outlet context={effects} />
      </Container>
      <SiteFooter effects={effects} />
    </Stack>
  )
}
