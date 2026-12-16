import { SvgIcon, Button, Menu, MenuItem, ListItemIcon } from '@mui/material'
import { useState } from 'react'
import Translate from '@mui/icons-material/Translate'
import { useTranslation } from 'react-i18next'
import { setLanguage } from '@/i18n/i18n'
import type { Language } from '@/i18n/i18n'

function UnitedKingdomFlag() {
  return (
    <SvgIcon viewBox="0 0 60 36" aria-hidden="true">
      <path fill="#012169" d="M0 0h60v36H0z" />
      <path stroke="#fff" strokeWidth="7" d="m0 0 60 36M60 0 0 36" />
      <path
        fill="#c8102e"
        d="M0 0h4l26 15.6v2.4zM60 0v2.4L30 20.4V18zM0 36v-2.4l30-18V18zM60 36h-4L30 20.4V18z"
      />
      <path stroke="#fff" strokeWidth="12" d="M30 0v36M0 18h60" />
      <path stroke="#c8102e" strokeWidth="7" d="M30 0v36M0 18h60" />
    </SvgIcon>
  )
}

function BrazilFlag() {
  return (
    <SvgIcon viewBox="0 0 60 36" aria-hidden="true">
      <path fill="#009739" d="M0 0h60v36H0z" />
      <path fill="#ffdf00" d="m30 4 24 14-24 14L6 18Z" />
      <circle cx="30" cy="18" r="9" fill="#002776" />
      <path
        fill="#fff"
        d="M21.4 15.6a9 9 0 0 1 1-2.2c6.2.2 11.2 2.6 16.3 7a9 9 0 0 1-.9 1.9c-5-4.1-10.4-6.3-16.4-6.7Z"
      />
      <path
        fill="#fff"
        d="M28 19h1v1h-1zm3 2h1v1h-1zm3 2h1v1h-1zm-9-3h1v1h-1zm5 4h1v1h-1z"
      />
    </SvgIcon>
  )
}

const languageOptions = [
  { language: 'en', label: 'English', Flag: UnitedKingdomFlag },
  { language: 'pt-BR', label: 'Português', Flag: BrazilFlag },
] satisfies {
  language: Language
  label: string
  Flag: typeof UnitedKingdomFlag
}[]

export function LanguageButtons() {
  const { t, i18n } = useTranslation()
  const code = i18n.language.toUpperCase()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <>
      <Button
        className="language-button"
        aria-haspopup="menu"
        aria-label={code + ' — ' + t('language')}
        aria-expanded={!!anchor}
        onClick={(e) => setAnchor(e.currentTarget)}
      >
        <Translate />
        <span>{code}</span>
      </Button>
      <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
        {languageOptions.map(({ language, label, Flag }) => (
          <MenuItem
            key={language}
            lang={language}
            selected={i18n.language === language}
            onClick={() => {
              void setLanguage(language)
              setAnchor(null)
            }}
          >
            <ListItemIcon>
              <Flag />
            </ListItemIcon>
            {label} ({language.toUpperCase()})
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
