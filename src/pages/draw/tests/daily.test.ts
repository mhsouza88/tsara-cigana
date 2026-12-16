import { it, expect, vi } from 'vitest'
import { dailyCard } from '@/pages/draw/daily'
it('keeps the same card through the local day and draws again after midnight', () => {
  localStorage.clear()
  const random = vi
    .spyOn(Math, 'random')
    .mockReturnValueOnce(0)
    .mockReturnValueOnce(0.5)
  try {
    const card = dailyCard(new Date(2026, 0, 1))
    expect(dailyCard(new Date(2026, 0, 1, 23, 59))).toBe(card)
    expect(dailyCard(new Date(2026, 0, 2))).not.toBe(card)
  } finally {
    random.mockRestore()
  }
})
