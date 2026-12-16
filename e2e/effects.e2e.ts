import { expect, test } from '@playwright/test'

test('motion and sound choices survive reloads and navigation', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('./')
  const scene = page.getByAltText(/Aurora at/)
  const effects = page.getByRole('button', { name: /Effects/ })
  const sound = page.getByLabel('Shuffle sound')
  const motion = page.getByLabel('Reduce animations')
  await expect(scene).toHaveAttribute('src', /scene\.gif$/)
  await effects.click()
  await expect(sound).toBeChecked()
  await motion.check()
  await sound.uncheck()
  await page.getByRole('button', { name: 'Close' }).click()
  await page.reload()
  await expect(scene).toHaveAttribute('src', /scene-still\.png$/)
  await page.getByRole('button', { name: 'Shuffle' }).click()
  await expect(
    page.getByRole('button', { name: 'Reveal card 1' }),
  ).toBeEnabled()
  await page.goto('./#/missing')
  const night = page.getByAltText(/Aurora under/)
  await expect(night).toHaveAttribute('src', /aurora\.webp$/)
  await effects.click()
  await expect(sound).not.toBeChecked()
  await motion.uncheck()
  await expect(night).toHaveAttribute('src', /starlight\.gif$/)
})
