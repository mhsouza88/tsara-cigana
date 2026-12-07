import type { ComponentProps } from 'react'
import '@/components/artwork/artwork.scss'

export function Artwork(props: ComponentProps<'img'>) {
  return (
    <img
      {...props}
      className="artwork"
      draggable={false}
      onContextMenu={(event) => event.preventDefault()}
    />
  )
}
