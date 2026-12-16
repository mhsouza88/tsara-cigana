import { fireEvent, screen, waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import { setLanguage } from '@/i18n/i18n'
import { renderApp, button, closeDialog } from '@/app/tests/renderApp'

async function startDraw(reducedMotion = true) {
  await renderApp('/', reducedMotion)
  fireEvent.error(screen.getByAltText(/Aurora at/))
  await waitFor(() =>
    expect(button('Reveal card 1').hasAttribute('disabled')).toBe(false),
  )
}

it('reveals a card, clears the reading on shuffle, and opens the localized study page', async () => {
  await startDraw()
  const firstCard = () => button('Reveal card 1')
  fireEvent.click(firstCard())
  expect(
    await screen.findByRole('link', { name: 'Study this card' }),
  ).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  fireEvent.click(screen.getByRole('button', { name: 'Shuffle' }))
  await waitFor(() => expect(firstCard().hasAttribute('disabled')).toBe(false))
  fireEvent.click(screen.getByRole('button', { name: 'My priorities' }))
  fireEvent.click(firstCard())
  expect(await screen.findByText('My main priority')).toBeTruthy()
  fireEvent.click(screen.getByRole('link', { name: 'Study this card' }))
  expect(await screen.findByText(/\d+ \/ 78/)).toBeTruthy()
  await setLanguage('pt-BR')
  expect(await screen.findByText('Amor')).toBeTruthy()
})

it('keeps the daily card separate from the five priority positions', async () => {
  await startDraw()
  fireEvent.click(button('Card of the day'))
  const name = screen.getByRole('heading', { level: 2 }).textContent
  expect(screen.getByText(/^Card of the day ·/)).toBeTruthy()
  await closeDialog()
  fireEvent.click(button('My priorities'))
  fireEvent.click(button('How do I read this spread?'))
  expect(screen.getAllByRole('listitem')).toHaveLength(5)
  await closeDialog()
  fireEvent.click(button('Reveal card 5'))
  expect(screen.getByText('How this may unfold')).toBeTruthy()
  await closeDialog()
  fireEvent.click(button('Free draw'))
  expect(button('Reveal card 5')).toBeTruthy()
  fireEvent.click(button('Card of the day'))
  expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(name)
})

it('locks the draw while turning and reopens the revealed card', async () => {
  await startDraw(false)
  fireEvent.click(button('Reveal card 2'))
  expect(button('Shuffle').hasAttribute('disabled')).toBe(true)
  fireEvent.click(button('Reveal card 3'))
  await screen.findByRole('dialog')
  const name = screen.getByRole('heading', { level: 2 }).textContent!
  await closeDialog()
  expect(button('Reveal card 3')).toBeTruthy()
  fireEvent.click(button(name))
  expect(screen.getByRole('dialog', { name })).toBeTruthy()
})
