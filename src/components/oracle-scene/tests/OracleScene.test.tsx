import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ThemeProvider } from '@mui/material'
import { afterEach, expect, it, vi } from 'vitest'
import { OracleScene } from '@/components/oracle-scene/OracleScene'
import '@/i18n/i18n'
import { theme } from '@/theme/theme'

function renderScene(reducedMotion: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: reducedMotion && query.includes('prefers-reduced-motion'),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    })),
  )
  return render(
    <ThemeProvider theme={theme}>
      <OracleScene />
    </ThemeProvider>,
  )
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it('pauses and restores the candle light with the scene', () => {
  const { container } = renderScene(false)
  const glows = () => container.querySelectorAll('.candle-glow')
  expect(glows()).toHaveLength(2)
  fireEvent.click(screen.getByRole('button', { name: 'Pause scene' }))
  expect(glows()).toHaveLength(0)
  expect(screen.getByRole('img').getAttribute('src')).toContain(
    'scene-still.png',
  )
  fireEvent.click(screen.getByRole('button', { name: 'Play scene' }))
  expect(glows()).toHaveLength(2)
  expect(screen.getByRole('img').getAttribute('src')).toContain('scene.gif')
})

it('starts with the scene and candle light paused if reduced motion is preferred', () => {
  const { container } = renderScene(true)
  expect(container.querySelectorAll('.candle-glow')).toHaveLength(0)
  expect(screen.getByRole('button', { name: 'Play scene' })).toBeTruthy()
})
