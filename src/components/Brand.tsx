import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BRAND_LOGO_PATH } from '../config/brand'

interface Props {
  className?: string
  onClick?: () => void
}

export default function Brand({ className = '', onClick }: Props) {
  const [logoFailed, setLogoFailed] = useState(false)
  const showLogo = Boolean(BRAND_LOGO_PATH) && !logoFailed

  return (
    <Link to="/" className={`brand ${className}`.trim()} onClick={onClick} aria-label="EVER GADGET home">
      {showLogo ? (
        <img
          className="brand__logo"
          src={BRAND_LOGO_PATH}
          alt="EVER GADGET"
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <span className="brand__name">EVER <b>GADGET</b></span>
      )}
    </Link>
  )
}
