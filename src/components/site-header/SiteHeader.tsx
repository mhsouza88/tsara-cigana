import {
  AppBar,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
  useColorScheme,
  useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import MenuOutlined from '@mui/icons-material/MenuOutlined'
import { useState } from 'react'
import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { LanguageButtons } from '@/components/site-header/LanguageButtons'
import '@/components/site-header/site-header.scss'

const navigationItems = [
  { key: 'draw', path: '/', end: true },
  { key: 'study', path: '/study', end: false },
] as const

const menuId = 'site-navigation-menu'
const menuButtonId = 'site-navigation-button'

export function SiteHeader() {
  const { t } = useTranslation()
  const { mode, systemMode, setMode } = useColorScheme()
  const dark = (mode === 'system' ? systemMode : mode) === 'dark'
  const theme = useTheme()
  const desktop = useMediaQuery(theme.breakpoints.up('sm'))
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null)
  const menuOpen = Boolean(anchor?.isConnected)
  const closeMenu = () => setAnchor(null)

  return (
    <AppBar
      position="static"
      color="transparent"
      elevation={0}
      className="site-header"
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters className="site-toolbar">
          {!desktop && (
            <>
              <IconButton
                id={menuButtonId}
                aria-label={t('openNavigation')}
                aria-haspopup="menu"
                aria-controls={menuOpen ? menuId : undefined}
                aria-expanded={menuOpen}
                onClick={(event) => setAnchor(event.currentTarget)}
              >
                <MenuOutlined />
              </IconButton>
              <Menu
                anchorEl={anchor}
                open={menuOpen}
                onClose={closeMenu}
                slotProps={{
                  list: { id: menuId, 'aria-labelledby': menuButtonId },
                }}
              >
                {navigationItems.map(({ key, path, end }) => (
                  <MenuItem
                    key={key}
                    component={NavLink}
                    to={path}
                    end={end}
                    onClick={closeMenu}
                  >
                    {t(key)}
                  </MenuItem>
                ))}
              </Menu>
            </>
          )}
          <Typography
            component={NavLink}
            to="/"
            variant="h3"
            className="site-brand"
          >
            Tsara Rosa dos Ventos
          </Typography>
          {desktop && (
            <Stack
              component="nav"
              aria-label={t('navigation')}
              direction="row"
              spacing={1}
            >
              {navigationItems.map(({ key, path, end }) => (
                <Button
                  key={key}
                  component={NavLink}
                  to={path}
                  end={end}
                  className="site-nav-link"
                >
                  {t(key)}
                </Button>
              ))}
            </Stack>
          )}
          <Stack direction="row" className="site-header-actions">
            <LanguageButtons />
            <IconButton
              onClick={() => setMode(dark ? 'light' : 'dark')}
              aria-label={t('theme')}
            >
              {dark ? <LightModeOutlined /> : <DarkModeOutlined />}
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
