import { fireEvent, screen, within, waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import { renderApp, button, closeDialog } from '@/app/tests/renderApp'
import { deck, getReading } from '@/data/deck'

it('combines court and suit filters and resets them when switching arcana', async () => {
  await renderApp('/study')
  fireEvent.click(button('Cups'))
  fireEvent.click(button('Queen'))
  expect(screen.getByText('1 card')).toBeTruthy()
  fireEvent.click(button('Queen of Cups'))
  expect(screen.getByRole('dialog', { name: 'Queen of Cups' })).toBeTruthy()
  await closeDialog()
  fireEvent.click(button('Queen'))
  expect(screen.getByText('14 cards')).toBeTruthy()
  fireEvent.click(button('Major Arcana'))
  expect(screen.getByText('22 cards')).toBeTruthy()
  expect(button('Cups').getAttribute('aria-pressed')).toBe('false')
  fireEvent.click(button('Clear filters'))
  expect(screen.getByText('78 cards')).toBeTruthy()
})

it('combines bilingual names and keyword chips and recovers from empty results', async () => {
  await renderApp('/study')
  const keyword = getReading(deck[17], 'en').keywords.split(', ')[0]
  const search = screen.getByLabelText('Keyword')
  fireEvent.change(screen.getByLabelText('Card name'), {
    target: { value: 'a estrela' },
  })
  fireEvent.change(search, { target: { value: keyword } })
  fireEvent.click(button(keyword))
  expect(button(keyword).getAttribute('aria-pressed')).toBe('true')
  expect(button('The Star')).toBeTruthy()
  fireEvent.click(button(keyword))
  expect((search as HTMLInputElement).value).toBe('')
  fireEvent.change(search, { target: { value: 'xyzxyz' } })
  expect(screen.getByText('No cards found')).toBeTruthy()
  fireEvent.click(screen.getAllByRole('button', { name: 'All' }).at(-1)!)
  expect(screen.getByText('78 cards')).toBeTruthy()
})

it('navigates only the filtered set and restores the reading after zoom', async () => {
  await renderApp('/study')
  fireEvent.click(button('Major Arcana'))
  fireEvent.click(button(deck[0].names.en))
  const dialog = screen.getByRole('dialog')
  expect(button(/Previous/).hasAttribute('disabled')).toBe(true)
  fireEvent.keyDown(dialog, { key: 'ArrowRight' })
  expect(screen.getByText('2 / 22')).toBeTruthy()
  fireEvent.click(button(/Previous/))
  fireEvent.click(button(/Next/))
  fireEvent.click(button('Enlarge card'))
  const zoom = await screen.findByRole('dialog', { name: deck[1].names.en })
  expect(within(zoom).getByRole('img').getAttribute('alt')).toBe(
    deck[1].names.en,
  )
  fireEvent.keyDown(zoom, { key: 'ArrowLeft' })
  fireEvent.click(within(zoom).getByRole('button', { name: 'Close' }))
  await waitFor(() => expect(zoom.isConnected).toBe(false))
  expect(screen.getByText('2 / 22')).toBeTruthy()
  fireEvent.keyDown(dialog, { key: 'ArrowLeft' })
  expect(screen.getByText('1 / 22')).toBeTruthy()
})

it('opens a shared card and returns to the catalog', async () => {
  await renderApp('/study/' + deck[0].id)
  fireEvent.click(button(/Next/))
  expect(await screen.findByText('2 / 78')).toBeTruthy()
  await closeDialog()
  expect(screen.getByText('Tarot study guide')).toBeTruthy()
})

it('handles unknown card links', async () => {
  await renderApp('/study/unknown')
  expect(screen.getByText('Page not found')).toBeTruthy()
})
