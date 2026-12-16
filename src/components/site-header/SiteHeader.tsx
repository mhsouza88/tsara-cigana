import { AppBar, Button, Toolbar } from '@mui/material'
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined'
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined'
import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { BrandLogo } from '@/components/brand-logo/BrandLogo'
import { LanguageButtons } from '@/components/site-header/LanguageButtons'
import '@/components/site-header/site-header.scss'
export function SiteHeader() {
  const { t } = useTranslation()
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar className="site-toolbar">
        <BrandLogo placement="header" />
        <nav aria-label={t('navigation')}>
          <Button
            component={NavLink}
            to="/"
            end
            startIcon={<AutoAwesomeOutlined />}
          >
            {t('draw')}
          </Button>
          <Button
            component={NavLink}
            to="/study"
            startIcon={<MenuBookOutlined />}
          >
            {t('study')}
          </Button>
        </nav>
        <LanguageButtons />
      </Toolbar>
    </AppBar>
  )
}
