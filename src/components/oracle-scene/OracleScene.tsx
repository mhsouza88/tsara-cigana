import { Stack, useMediaQuery } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Artwork } from '@/components/artwork/Artwork'
import '@/components/oracle-scene/oracle-scene.scss'
import { artUrl } from '@/data/deck'

export function OracleScene({ onReady }: { onReady?: () => void }) {
  const { t } = useTranslation()
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const playing = !reduceMotion
  return (
    <Stack component="figure" className="oracle-scene" spacing={1}>
      <div className="oracle-scene-art">
        <Artwork
          onLoad={onReady}
          onError={onReady}
          width={960}
          height={640}
          alt={t('scene')}
          src={artUrl(playing ? 'scene.gif' : 'scene-still.png')}
        />
        {playing && (
          <div className="candle-light" aria-hidden="true">
            <span className="candle-glow candle-glow-left" />
            <span className="candle-glow candle-glow-right" />
          </div>
        )}
      </div>
    </Stack>
  )
}
