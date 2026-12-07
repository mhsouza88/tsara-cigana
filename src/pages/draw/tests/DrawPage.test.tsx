import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { ThemeProvider } from '@mui/material'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it, vi } from 'vitest'
import { App } from '@/app/App'
import { theme } from '@/theme/theme'
import { setLanguage } from '@/i18n/i18n'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it('reveals a card, clears the reading on shuffle, and opens the localized study page', async () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
  await setLanguage('en')
  render(
    <ThemeProvider theme={theme}>
      <MemoryRouter>
        <App />
      </MemoryRouter>
    </ThemeProvider>,
  )
  const firstCard = () => screen.getByRole('button', { name: 'Reveal card 1' })
  await waitFor(() => expect(firstCard().hasAttribute('disabled')).toBe(false))
  fireEvent.click(firstCard())
  expect(screen.getByRole('link', { name: 'Study this card' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Shuffle again' }))
  await waitFor(() => expect(firstCard().hasAttribute('disabled')).toBe(false))
  expect(screen.queryByRole('link', { name: 'Study this card' })).toBeNull()
  fireEvent.click(firstCard())
  fireEvent.click(screen.getByRole('link', { name: 'Study this card' }))
  expect(screen.getByRole('link', { name: 'Back to the deck' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Português' }))
  expect(
    await screen.findByRole('link', { name: 'Voltar ao baralho' }),
  ).toBeTruthy()
})
