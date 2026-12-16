import { expect, test } from '@playwright/test'

test('a free draw reveals a card and shuffling clears it', async ({ page }) => {
  await page.goto('./')
  const cards = page.getByRole('button', { name: /^Reveal card / })
  await expect(page.getByRole('button', { name: 'Free draw' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(cards).toHaveCount(5)
  await cards.first().click()
  const dialog = page.getByRole('dialog')
  await expect(
    dialog.getByRole('link', { name: 'Study this card' }),
  ).toBeVisible()
  const name = await dialog.getByRole('heading', { level: 2 }).innerText()
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(page.getByRole('button', { name, exact: true })).toBeVisible()
  await expect(cards).toHaveCount(4)
  await page.getByRole('button', { name: 'Shuffle' }).click()
  await expect(cards).toHaveCount(5)
  await expect(cards.first()).toBeEnabled()
})

test('each priority position reveals a different card', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'My priorities' }).click()
  const positions = [
    'My main priority',
    'What is holding me back',
    'What I can change',
    'What I need to accept',
    'How this may unfold',
  ]
  const names = new Set<string>()
  for (const [index, position] of positions.entries()) {
    const card = page.getByRole('button', {
      name: 'Reveal card ' + (index + 1),
    })
    // The second card crosses the center of the first. Use the visible number.
    await card.getByText(String(index + 1), { exact: true }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByText(position, { exact: true })).toBeVisible()
    names.add(await dialog.getByRole('heading', { level: 2 }).innerText())
    await dialog.getByRole('button', { name: 'Close' }).click()
    await expect(dialog).toBeHidden()
  }
  expect(names.size).toBe(5)
})

test('a failed scene load still allows a reading with reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route('**/scene-still.png', (route) => route.abort())
  await page.goto('./')
  await expect(page.getByAltText(/Aurora at/)).toHaveAttribute(
    'src',
    /scene-still\.png$/,
  )
  await page.getByRole('button', { name: 'Reveal card 3' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
})
