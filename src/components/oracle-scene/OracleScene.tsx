import { Button, Stack, useMediaQuery } from '@mui/material'
import PauseOutlined from '@mui/icons-material/PauseOutlined'
import PlayArrowOutlined from '@mui/icons-material/PlayArrowOutlined'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Artwork } from '@/components/artwork/Artwork'
import '@/components/oracle-scene/oracle-scene.scss'
import { artUrl } from '@/data/deck'

export function OracleScene() {
  const { t } = useTranslation()
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [playOverride, setPlayOverride] = useState<boolean>()
  const playing = playOverride ?? !reduceMotion
  return (
    <Stack component="figure" className="oracle-scene" spacing={1}>
      <div className="oracle-scene-art">
        <Artwork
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
      <Button
        size="small"
        startIcon={playing ? <PauseOutlined /> : <PlayArrowOutlined />}
        onClick={() => setPlayOverride(!playing)}
      >
        {t(playing ? 'pause' : 'play')}
      </Button>
    </Stack>
  )
}
