import { Box, Container, Stack, Typography } from '@mui/material'
import { Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'
import { BrandLogo } from '@/components/brand-logo/BrandLogo'
import { SiteHeader } from '@/components/site-header/SiteHeader'
import '@/components/site-layout/site-layout.scss'

export function SiteLayout() {
  const { t } = useTranslation()

  return (
    <Stack className="site-shell">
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
        maxWidth="lg"
        className="site-content"
      >
        <Outlet />
      </Container>
      <Box component="footer" className="site-footer">
        <Container maxWidth="lg">
          <Stack
            spacing={1}
            direction={{ xs: 'column', sm: 'row' }}
            className="site-footer-content"
          >
            <BrandLogo placement="footer" />
            <Typography variant="body2" color="text.secondary">
              {t('footer')} · @mhsouza88
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Stack>
  )
}
