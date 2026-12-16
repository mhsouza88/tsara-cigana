import { expect, test } from '@playwright/test'

test('an unknown card leads back to the draw without horizontal scrolling', async ({
  page,
}) => {
  const fitsViewport = () =>
    page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    )
  await page.goto('./#/study/unknown-card')
  await expect(
    page.getByRole('heading', { name: 'Page not found' }),
  ).toBeVisible()
  expect(await fitsViewport()).toBe(true)
  await page.getByRole('link', { name: 'Return to the reading' }).click()
  await expect(page.getByRole('button', { name: 'Shuffle' })).toBeEnabled()
  expect(await fitsViewport()).toBe(true)
  await page.getByRole('link', { name: 'Study', exact: true }).click()
  await expect(page.getByText('78 cards')).toBeVisible()
  expect(await fitsViewport()).toBe(true)
})
