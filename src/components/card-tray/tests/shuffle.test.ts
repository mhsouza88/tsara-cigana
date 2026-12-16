import { expect, it, vi } from 'vitest'
import { animateShuffle } from '@/components/card-tray/shuffle'

function createTray(reducedMotion = false) {
  const motion = new AbortController()
  if (reducedMotion) motion.abort()
  const tray = document.createElement('div')
  const cards = Array.from({ length: 5 }, () => {
    const card = document.createElement('button')
    let resolve!: () => void
    let reject!: (reason: Error) => void
    const promise = new Promise<void>((finish, fail) => {
      resolve = finish
      reject = fail
    })
    const cancel = vi.fn(() =>
      reject(new DOMException('Cancelled', 'AbortError')),
    )
    const animate = vi.fn(() => ({ finished: promise, cancel }))
    Object.assign(card, { animate })
    tray.append(card)
    return { animate, cancel, resolve }
  })
  return { tray, cards, motion }
}

it('skips all animations when reduced motion is enabled', async () => {
  const { tray, cards, motion } = createTray(true)
  await animateShuffle(tray, motion.signal)
  for (const card of cards) expect(card.animate).not.toHaveBeenCalled()
})

it('animates the whole spread and removes the motion listener on completion', async () => {
  const { tray, cards, motion } = createTray()
  const shuffle = animateShuffle(tray, motion.signal)
  for (const card of cards) {
    expect(card.animate).toHaveBeenCalledOnce()
    card.resolve()
  }
  await shuffle
  motion.abort()
  for (const card of cards) expect(card.cancel).not.toHaveBeenCalled()
})

it('finishes the shuffle safely if reduced motion is enabled mid-animation', async () => {
  const { tray, cards, motion } = createTray()
  const shuffle = animateShuffle(tray, motion.signal)
  motion.abort()
  await expect(shuffle).resolves.toBeUndefined()
  for (const card of cards) expect(card.cancel).toHaveBeenCalledOnce()
})
