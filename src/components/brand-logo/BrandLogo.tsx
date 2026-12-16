import { Link } from 'react-router'
import { Artwork } from '@/components/artwork/Artwork'
import { artUrl } from '@/data/deck'
import '@/components/brand-logo/brand-logo.scss'

export function BrandLogo() {
  return (
    <Link to="/" className="brand-logo">
      <Artwork
        src={artUrl('tsara-logo.webp')}
        width={520}
        height={173}
        alt="Tsara Rosa dos Ventos"
      />
    </Link>
  )
}
