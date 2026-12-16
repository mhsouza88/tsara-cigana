import { ThemeProvider } from '@mui/material'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, it } from 'vitest'
import { App } from '@/app/App'
import { setLanguage } from '@/i18n/i18n'
import { theme } from '@/theme/theme'

afterEach(cleanup)

it.each([
  ['pt-BR', 'Página não encontrada', 'Voltar à tiragem'],
  ['en', 'Page not found', 'Return to the reading'],
] as const)(
  'centers the %s error heading and offers a way home',
  async (language, title, action) => {
    await setLanguage(language)
    render(
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={['/missing']}>
          <App />
        </MemoryRouter>
      </ThemeProvider>,
    )
    const heading = screen.getByRole('heading', { level: 1, name: title })
    expect(getComputedStyle(heading).textAlign).toBe('center')
    expect(
      screen.getByRole('link', { name: action }).getAttribute('href'),
    ).toBe('/')
  },
)
