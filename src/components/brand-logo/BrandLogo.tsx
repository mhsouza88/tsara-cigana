import { Link } from 'react-router'
import { Artwork } from '@/components/artwork/Artwork'
import { artUrl } from '@/data/deck'
import '@/components/brand-logo/brand-logo.scss'

type Props = { placement: 'header' | 'footer' }

export function BrandLogo({ placement }: Props) {
  return (
    <Link to="/" className={`brand-logo brand-logo-${placement}`}>
      <Artwork
        src={artUrl('tsara-logo.webp')}
        width={520}
        height={173}
        alt="Tsara Rosa dos Ventos"
      />
    </Link>
  )
}
