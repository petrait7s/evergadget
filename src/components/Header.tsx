import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react'
import Brand from './Brand'
import PredictiveSearch from './PredictiveSearch'
import { useCartCount, useStore } from '../store/useStore'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const cartCount = useCartCount()
  const wishCount = useStore(s => s.wishlist.length)
  const setSearch = useStore(s => s.setSearch)

  useEffect(() => {
    // Keep the header available while its menu/search is open.
    if (menuOpen || searchOpen) {
      setHeaderHidden(false)
      return
    }

    let lastY = window.scrollY
    let downDistance = 0
    let upDistance = 0
    let frame = 0

    const updateVisibility = () => {
      const currentY = Math.max(0, window.scrollY)
      const delta = currentY - lastY

      if (currentY <= 24) {
        downDistance = 0
        upDistance = 0
        setHeaderHidden(false)
      } else if (delta > 0) {
        downDistance += delta
        upDistance = 0
        if (downDistance >= 14 && !headerRef.current?.contains(document.activeElement)) {
          setHeaderHidden(true)
        }
      } else if (delta < 0) {
        upDistance += -delta
        downDistance = 0
        if (upDistance >= 8) setHeaderHidden(false)
      }

      lastY = currentY
      frame = 0
    }

    const handleScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateVisibility)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [menuOpen, searchOpen])

  const closeMenu = () => setMenuOpen(false)

  const closeSearch = () => {
    setSearch('')
    setSearchOpen(false)
    if (location.pathname === '/search') navigate(-1)
  }

  return (
    <header ref={headerRef} className={`site-header${headerHidden ? ' is-hidden' : ''}`} inert={headerHidden}>
      <div className="container site-header__bar">
        <button
          type="button"
          className="icon-btn site-header__menu"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <Brand onClick={closeMenu} />

        <nav id="main-nav" className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/shop" onClick={closeMenu}>Shop</NavLink>
          <NavLink to="/find-gadget" onClick={closeMenu}>Find my gadget</NavLink>
          <NavLink to="/compare" onClick={closeMenu}>Compare</NavLink>
          <Link to="/#categories" onClick={closeMenu}>Categories</Link>
          <Link to="/#featured" onClick={closeMenu}>Featured</Link>
          <Link to="/info/contact" onClick={closeMenu}>Contact</Link>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className={`icon-btn ${searchOpen ? 'is-active' : ''}`}
            aria-label={searchOpen ? 'Close search' : 'Search'}
            aria-expanded={searchOpen}
            onClick={() => (searchOpen ? closeSearch() : setSearchOpen(true))}
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>
          <Link to="/wishlist" className="icon-btn" aria-label={`Wishlist, ${wishCount} items`}>
            <Heart size={19} />
            {wishCount > 0 && <span className="count">{wishCount}</span>}
          </Link>
          <Link to="/cart" className="icon-btn" aria-label={`Shopping bag, ${cartCount} items`}>
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="count">{cartCount}</span>}
          </Link>
        </div>
      </div>

      {searchOpen && <div className="search-bar"><div className="container"><PredictiveSearch onClose={() => { setSearchOpen(false); if (location.pathname === '/search') navigate('/search') }} /></div></div>}

      {menuOpen && <button type="button" className="nav-backdrop" aria-label="Close navigation menu" onClick={closeMenu} />}
    </header>
  )
}
