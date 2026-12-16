import {
  FormControlLabel,
  Stack,
  Switch,
  useMediaQuery,
  Alert,
} from '@mui/material'
import { useState, useEffect, useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { playMusic, stopMusic, rustle } from '@/components/effects/audio'

function preference(key: string, fallback = false) {
  try {
    const value = localStorage.getItem(key)
    return value === null ? fallback : value === 'true'
  } catch {
    return fallback
  }
}
export function useEffects() {
  const [sound, setSound] = useState(() => preference('tsara.sound', true))
  const [cursor, setCursor] = useState(() => preference('tsara.star'))
  const systemReduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [reduceMotion, setReduceMotion] = useState(() =>
    preference('tsara.reduceMotion'),
  )
  const reduced = systemReduced || reduceMotion
  useLayoutEffect(() => {
    document.body.classList.toggle('reduced-motion', reduced)
    return () => document.body.classList.remove('reduced-motion')
  }, [reduced])
  const [music, setMusic] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('starry', cursor)
    try {
      localStorage.setItem('tsara.reduceMotion', String(reduceMotion))
      localStorage.setItem('tsara.star', String(cursor))
      localStorage.setItem('tsara.sound', String(sound))
    } catch {
      /* Session only */
    }
  }, [cursor, sound, reduceMotion])
  useEffect(() => {
    const reset = () => {
      stopMusic()
      setMusic(false)
    }
    window.addEventListener('pagehide', reset)
    return () => {
      window.removeEventListener('pagehide', reset)
      stopMusic()
    }
  }, [])
  function toggleMusic() {
    setError(false)
    setMusic(!music)
    if (music) stopMusic()
    else
      void playMusic().catch(() => {
        setMusic(false)
        setError(true)
      })
  }
  function onShuffle() {
    if (sound) void rustle().catch(() => setError(true))
  }
  return {
    sound,
    setSound,
    reduced,
    systemReduced,
    setReduceMotion,
    cursor,
    setCursor,
    music,
    toggleMusic,
    error,
    onShuffle,
  }
}
export type EffectsState = ReturnType<typeof useEffects>
export function Effects({ state }: { state: EffectsState }) {
  const { t } = useTranslation()
  const desktop = useMediaQuery('(hover:hover) and (pointer:fine)')
  return (
    <Stack spacing={1}>
      <FormControlLabel
        labelPlacement="start"
        label={t('music')}
        control={<Switch checked={state.music} onChange={state.toggleMusic} />}
      />
      <FormControlLabel
        labelPlacement="start"
        label={t('sound')}
        control={
          <Switch
            checked={state.sound}
            onChange={(_, value) => state.setSound(value)}
          />
        }
      />
      <FormControlLabel
        labelPlacement="start"
        label={t(state.systemReduced ? 'systemMotion' : 'reduceMotion')}
        control={
          <Switch
            checked={state.reduced}
            disabled={state.systemReduced}
            onChange={(_, value) => state.setReduceMotion(value)}
          />
        }
      />
      <FormControlLabel
        labelPlacement="start"
        label={t('cursor') + (desktop ? '' : ' (desktop)')}
        control={
          <Switch
            checked={desktop && state.cursor}
            disabled={!desktop}
            onChange={(_, value) => state.setCursor(value)}
          />
        }
      />
      {state.error && <Alert severity="warning">{t('audioError')}</Alert>}
    </Stack>
  )
}
