import { fireEvent, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { renderApp, button } from '@/app/tests/renderApp'
import { getInitialLanguage } from '@/i18n/i18n'

it('changes language twice without losing the selected suit', async () => {
  await renderApp('/study')
  fireEvent.click(button('Cups'))
  fireEvent.click(button('EN — Change language'))
  fireEvent.click(screen.getByRole('menuitem', { name: /Português/ }))
  expect(await screen.findByText('14 cartas')).toBeTruthy()
  expect(getInitialLanguage()).toBe('pt-BR')
  expect(button('Copas').getAttribute('aria-pressed')).toBe('true')
  fireEvent.click(button('PT-BR — Mudar idioma'))
  fireEvent.click(screen.getByRole('menuitem', { name: /English/ }))
  expect(await screen.findByText('14 cards')).toBeTruthy()
  expect(getInitialLanguage()).toBe('en')
})
