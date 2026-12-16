import { deck } from '@/data/deck'
export function dailyCard(day: Date) {
  const date = day.toDateString()
  const key = 'tsara.daily'
  try {
    const saved = localStorage.getItem(key)
    const found = deck.find((card) => date + card.id === saved)
    if (found) return found
  } catch {
    /* Storage is optional. */
  }
  const card = deck[Math.floor(Math.random() * deck.length)]
  try {
    localStorage.setItem(key, date + card.id)
  } catch {
    /* Private browsing */
  }
  return card
}
