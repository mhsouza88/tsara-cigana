import { ThemeProvider } from '@mui/material'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, vi } from 'vitest'
import { App } from '@/app/App'
import { theme } from '@/theme/theme'
import { setLanguage } from '@/i18n/i18n'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  localStorage.clear()
  document.body.classList.remove('starry')
})

export async function renderApp(path = '/', reducedMotion = true) {
  vi.stubGlobal('matchMedia', (query: string) =>
    Object.assign(new EventTarget(), {
      matches: !query.includes('reduced-motion') || reducedMotion,
      addListener: vi.fn(),
      removeListener: vi.fn(),
    }),
  )
  await setLanguage('en')
  render(
    <ThemeProvider theme={theme}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>,
  )
}

export const button = (name: string | RegExp) =>
  screen.getByRole('button', { name })

export async function closeDialog() {
  fireEvent.click(button('Close'))
  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull()
  })
}
