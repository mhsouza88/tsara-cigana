import {
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Typography,
  useColorScheme,
} from '@mui/material'
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import { NavLink, Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'
import { setLanguage } from '@/i18n/i18n'
import '@/components/site-layout/site-layout.scss'

export function SiteLayout() {
  const { t, i18n } = useTranslation()
  const { mode, systemMode, setMode } = useColorScheme()
  const dark = (mode === 'system' ? systemMode : mode) === 'dark'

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
      <Box component="header" className="site-top">
        <Container maxWidth="lg">
          <Box className="site-header">
            <Typography component="span" variant="h3">
              Tsara Rosa dos Ventos
            </Typography>
            <Stack
              component="nav"
              aria-label={t('home')}
              direction="row"
              spacing={1}
            >
              <Button component={NavLink} end to="/">
                {t('draw')}
              </Button>
              <Button component={NavLink} to="/study">
                {t('study')}
              </Button>
            </Stack>
            <Stack direction="row" spacing={0.5}>
              <Button
                onClick={() => void setLanguage('en')}
                aria-pressed={i18n.language === 'en'}
                lang="en"
              >
                English
              </Button>
              <Button
                onClick={() => void setLanguage('pt-BR')}
                aria-pressed={i18n.language === 'pt-BR'}
                lang="pt-BR"
              >
                Português
              </Button>
              <IconButton
                onClick={() => setMode(dark ? 'light' : 'dark')}
                aria-label={t('theme')}
              >
                {dark ? <LightModeOutlined /> : <DarkModeOutlined />}
              </IconButton>
            </Stack>
          </Box>
        </Container>
      </Box>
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
          <Typography variant="body2" color="text.secondary">
            {t('footer')} · @mhsouza88
          </Typography>
        </Container>
      </Box>
    </Stack>
  )
}
