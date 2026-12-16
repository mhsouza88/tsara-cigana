import { afterEach, expect, it, vi } from 'vitest'
import { animateShuffle } from '@/components/card-tray/shuffle'

afterEach(() => vi.unstubAllGlobals())

function createTray(reducedMotion = false) {
  const motion = Object.assign(new EventTarget(), { matches: reducedMotion })
  vi.stubGlobal('matchMedia', () => motion)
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
  const { tray, cards } = createTray(true)
  await animateShuffle(tray)
  for (const card of cards) expect(card.animate).not.toHaveBeenCalled()
})

it('animates the whole spread and removes the motion listener on completion', async () => {
  const { tray, cards, motion } = createTray()
  const shuffle = animateShuffle(tray)
  for (const card of cards) {
    expect(card.animate).toHaveBeenCalledOnce()
    card.resolve()
  }
  await shuffle
  motion.dispatchEvent(new Event('change'))
  for (const card of cards) expect(card.cancel).not.toHaveBeenCalled()
})

it('finishes the shuffle safely if reduced motion is enabled mid-animation', async () => {
  const { tray, cards, motion } = createTray()
  const shuffle = animateShuffle(tray)
  motion.matches = true
  motion.dispatchEvent(new Event('change'))
  await expect(shuffle).resolves.toBeUndefined()
  for (const card of cards) expect(card.cancel).toHaveBeenCalledOnce()
})
