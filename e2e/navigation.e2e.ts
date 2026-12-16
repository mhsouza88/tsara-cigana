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
  await expect(page).toHaveTitle(/^Page not found/)
  expect(await fitsViewport()).toBe(true)
  await page.getByRole('link', { name: 'Return to the reading' }).click()
  await expect(page.getByRole('button', { name: 'Shuffle' })).toBeEnabled()
  expect(await fitsViewport()).toBe(true)
  await page.getByRole('link', { name: 'Study', exact: true }).click()
  await expect(
    page.getByRole('main', { name: 'Tarot study guide' }),
  ).toBeFocused()
  await expect(page.getByText('78 cards')).toBeVisible()
  expect(await fitsViewport()).toBe(true)
})

test('the profile link is easy to tap and zoom returns focus to the reading', async ({
  page,
}) => {
  await page.goto('./#/study')
  const profile = page.getByRole('link', { name: /@mhsouza88/ })
  await expect(profile).toBeVisible()
  expect((await profile.boundingBox())?.height).toBeGreaterThanOrEqual(44)
  await page.getByRole('button', { name: 'The Star', exact: true }).click()
  const enlarge = page.getByRole('button', { name: 'Enlarge card' })
  await enlarge.click()
  const zoom = page
    .getByRole('dialog')
    .filter({ has: page.getByRole('img', { name: 'The Star' }) })
  await expect(zoom).toHaveAccessibleName('The Star')
  await page.keyboard.press('Escape')
  await expect(enlarge).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog')).toHaveAccessibleName('The Moon')
  await expect(enlarge).toBeFocused()
})
