import { cleanup, render, screen } from '@testing-library/react'
import { ThemeProvider } from '@mui/material'
import { afterEach, expect, it } from 'vitest'
import { OracleScene } from '@/components/oracle-scene/OracleScene'
import '@/i18n/i18n'
import { theme } from '@/theme/theme'

function renderScene(reducedMotion: boolean) {
  return render(
    <ThemeProvider theme={theme}>
      <OracleScene reduced={reducedMotion} />
    </ThemeProvider>,
  )
}

afterEach(() => {
  cleanup()
})

it('renders candle light with the animated scene', () => {
  const { container } = renderScene(false)
  const glows = () => container.querySelectorAll('.candle-glow')
  expect(glows()).toHaveLength(2)
  expect(screen.getByRole('img').getAttribute('src')).toContain('scene.gif')
})

it('starts with the scene and candle light paused if reduced motion is preferred', () => {
  const { container } = renderScene(true)
  expect(container.querySelectorAll('.candle-glow')).toHaveLength(0)
  expect(screen.getByRole('img').getAttribute('src')).toContain(
    'scene-still.png',
  )
})
