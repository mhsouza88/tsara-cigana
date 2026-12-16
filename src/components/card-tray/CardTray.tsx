import { ButtonBase } from '@mui/material'
import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Artwork } from '@/components/artwork/Artwork'
import { artUrl } from '@/data/deck'
import type { Card } from '@/data/deck'
import { animateShuffle } from '@/components/card-tray/shuffle'
import type { Language } from '@/i18n/i18n'
import '@/components/card-tray/card-tray.scss'

type Props = {
  cards: Card[]
  round: number
  selected: Card[]
  priority: boolean
  shuffling: boolean
  onSelect: (card: Card) => void
  onReady: (round: number) => void
}

export function CardTray({
  cards,
  round,
  selected,
  priority,
  shuffling,
  onSelect,
  onReady,
}: Props) {
  const tray = useRef<HTMLDivElement>(null)
  const { t, i18n } = useTranslation()
  const language = i18n.language as Language

  useLayoutEffect(() => {
    let active = true
    const frame = requestAnimationFrame(() => {
      if (tray.current)
        void animateShuffle(tray.current).finally(() => {
          if (active) onReady(round)
        })
    })
    return () => {
      active = false
      cancelAnimationFrame(frame)
    }
  }, [round, onReady])

  return (
    <div
      className={priority ? 'card-tray spread' : 'card-tray fan'}
      ref={tray}
      aria-busy={shuffling}
    >
      {cards.map((card, index) => {
        const revealed = selected.includes(card)
        return (
          <ButtonBase
            className={revealed ? 'draw-card revealed-card' : 'draw-card'}
            key={round + card.id}
            disabled={shuffling}
            onClick={() => onSelect(card)}
            aria-label={
              revealed
                ? card.names[language]
                : t('reveal', { number: index + 1 })
            }
          >
            {priority && <span className="number">{index + 1}</span>}
            {revealed && !card.image ? (
              card.names[language]
            ) : (
              <Artwork
                src={revealed ? card.image! : artUrl('card-back.webp')}
                alt=""
              />
            )}
          </ButtonBase>
        )
      })}
    </div>
  )
}
