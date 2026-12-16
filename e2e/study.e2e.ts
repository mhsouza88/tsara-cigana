import { expect, test } from '@playwright/test'

test('search combines names and keywords, then clears an empty result', async ({
  page,
}) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'Study', exact: true }).click()
  await page.getByLabel('Card name').fill('A Estrela')
  const keyword = page.getByLabel('Keyword', { exact: true })
  await keyword.fill('hope')
  await page.getByRole('button', { name: 'hope', exact: true }).click()
  await expect(page.getByText('1 card', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'The Star' }).click()
  await expect(page.getByRole('dialog', { name: 'The Star' })).toBeVisible()
  await page.keyboard.press('Escape')
  await keyword.fill('zzzz')
  await expect(page.getByText('No cards found')).toBeVisible()
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(page.getByText('78 cards')).toBeVisible()
})

test('a shared reading follows the saved language across reloads', async ({
  page,
}) => {
  await page.goto('./#/study/the-star')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toHaveAccessibleName('The Star')
  await expect(page).toHaveTitle(/^The Star — Tarot card meaning/)
  const description = page.locator('meta[name="description"]')
  await expect(description).toHaveAttribute('content', /^The Star — /)
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Change language' }).click()
  await page.getByRole('menuitem', { name: /Português/ }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await page.goto('./#/study/the-star')
  await page.reload()
  await expect(dialog).toHaveAccessibleName('A Estrela')
  await expect(page).toHaveTitle(/^A Estrela — Significado no tarô/)
  await expect(description).toHaveAttribute('content', /^A Estrela — /)
  await expect(dialog.getByText('Amor', { exact: true })).toBeVisible()
  await dialog.getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: 'Mudar idioma' }).click()
  await page.getByRole('menuitem', { name: /English/ }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.reload()
  await expect(
    page.getByRole('heading', { name: 'Tarot study guide' }),
  ).toBeVisible()
})
