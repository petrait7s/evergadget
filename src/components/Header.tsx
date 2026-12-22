import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, Heart, Menu, ChevronDown } from 'lucide-react'
import Brand from './Brand'
import BottomSheet from './BottomSheet'
import CategoryIcon from './CategoryIcon'
import { taxonomy } from '../data/taxonomy'
import { productsForType } from '../data/products'
import { useCartCount, useStore } from '../store/useStore'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(taxonomy[0].slug)
  const [headerHidden, setHeaderHidden] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const megaRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const cartCount = useCartCount()
  const wishCount = useStore(state => state.wishlist.length)
  const search = useStore(state => state.search)
  const setSearch = useStore(state => state.setSearch)
  const addRecentSearch = useStore(state => state.addRecentSearch)
  const active = taxonomy.find(category => category.slug === activeCategory) ?? taxonomy[0]

  useEffect(() => {
    let lastY = window.scrollY
    let downDistance = 0
    let upDistance = 0
    let frame = 0
    const updateVisibility = () => {
      const currentY = Math.max(0, window.scrollY)
      const delta = currentY - lastY
      if (currentY <= 24) {
        downDistance = 0; upDistance = 0; setHeaderHidden(false)
      } else if (delta > 0) {
        downDistance += delta; upDistance = 0
        if (downDistance >= 14 && !headerRef.current?.contains(document.activeElement) && !menuOpen && !megaOpen) setHeaderHidden(true)
      } else if (delta < 0) {
        upDistance += -delta; downDistance = 0
        if (upDistance >= 8) setHeaderHidden(false)
      }
      lastY = currentY; frame = 0
    }
    const handleScroll = () => { if (!frame) frame = window.requestAnimationFrame(updateVisibility) }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => { window.removeEventListener('scroll', handleScroll); if (frame) window.cancelAnimationFrame(frame) }
  }, [menuOpen, megaOpen])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMegaOpen(false); setMenuOpen(false) }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  useEffect(() => { setMegaOpen(false); setMenuOpen(false) }, [location.pathname, location.search])

  const closeMenu = () => setMenuOpen(false)
  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const term = search.trim()
    if (!term) { navigate('/search'); return }
    addRecentSearch(term)
    navigate(`/search?q=${encodeURIComponent(term)}`)
    setMegaOpen(false)
  }
  const selectCategory = (slug: string) => { setActiveCategory(slug); setMegaOpen(true) }

  return (
    <header ref={headerRef} className={`site-header${headerHidden ? ' is-hidden' : ''}`} inert={headerHidden}>
      <div className="container site-header__bar">
        <button type="button" className="icon-btn site-header__menu" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu-nav"><Menu size={20}/></button>
        <Brand onClick={closeMenu}/>
        <div className="category-mega" ref={megaRef} onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
          <button type="button" className={`category-mega__trigger${megaOpen ? ' is-active' : ''}`} aria-expanded={megaOpen} aria-controls="category-mega-panel" onClick={() => setMegaOpen(open => !open)} onFocus={() => setMegaOpen(true)}>
            All Categories <ChevronDown size={15}/>
          </button>
          {megaOpen && <div className="category-mega__panel" id="category-mega-panel" role="region" aria-label="Browse all categories">
            <nav className="category-mega__mains" aria-label="Main categories">
              {taxonomy.map(category => <button key={category.slug} type="button" className={activeCategory === category.slug ? 'is-active' : ''} onMouseEnter={() => setActiveCategory(category.slug)} onFocus={() => setActiveCategory(category.slug)} onClick={() => selectCategory(category.slug)}>
                <CategoryIcon name={category.icon} size={19}/><span>{category.name}</span>
              </button>)}
              <Link to="/categories" className="category-mega__all" onClick={() => setMegaOpen(false)}>Browse category directory</Link>
            </nav>
            <div className="category-mega__groups">
              <div className="category-mega__heading"><h3>{active.name}</h3><Link to={`/category/${active.slug}`} onClick={() => setMegaOpen(false)}>View all</Link></div>
              {active.groups.filter(group => group.types.some(type => productsForType(type.slug).length > 0)).map(group => <section key={group.slug}><h4><CategoryIcon name={group.icon} size={14}/>{group.name}</h4><div>{group.types.filter(type => productsForType(type.slug).length > 0).map(type => <Link key={type.slug} to={`/category/${active.slug}?type=${type.slug}`} onClick={() => setMegaOpen(false)}>{type.name}</Link>)}</div></section>)}
            </div>
          </div>}
        </div>
        <form className="header-search-form" role="search" onSubmit={submitSearch}>
          <Search size={18} aria-hidden="true"/>
          <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search products, brands and categories" aria-label="Search products, brands and categories"/>
          <button type="submit" aria-label="Submit search"><Search size={17}/></button>
        </form>
        <button type="button" className="mobile-search-trigger" onClick={() => navigate('/search')} aria-label="Search the catalogue"><Search size={17}/><span>Search gadgets</span></button>
        <nav className="header-utilities" aria-label="Store utilities">
          <Link to="/find-gadget">Find my gadget</Link>
          <Link to="/compare">Compare</Link>
          <Link to="/info/contact">Contact</Link>
        </nav>
        <div className="site-header__actions">
          <Link to="/wishlist" className="icon-btn header-wishlist" aria-label={`Wishlist, ${wishCount} items`}><Heart size={19}/>{wishCount > 0 && <span className="count" aria-live="polite">{wishCount}</span>}</Link>
          <Link to="/cart" className="icon-btn" aria-label={`Shopping bag, ${cartCount} items`}><ShoppingBag size={19}/>{cartCount > 0 && <span className="count" aria-live="polite">{cartCount}</span>}</Link>
        </div>
      </div>
      <nav className="site-category-row" aria-label="Shop categories">
        <div className="container">{taxonomy.map(category => <NavLink key={category.slug} to={`/category/${category.slug}`}>{category.name}</NavLink>)}</div>
      </nav>
      <BottomSheet open={menuOpen} onClose={closeMenu} title="Explore EVER GADGET" className="mobile-menu-sheet">
        <nav id="mobile-menu-nav" className="mobile-menu" aria-label="Mobile menu">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/categories" onClick={closeMenu}>All categories</NavLink>
          <NavLink to="/shop" onClick={closeMenu}>Shop all products</NavLink>
          <NavLink to="/find-gadget" onClick={closeMenu}>Find my gadget</NavLink>
          <NavLink to="/compare" onClick={closeMenu}>Compare products</NavLink>
          <NavLink to="/wishlist" onClick={closeMenu}>Saved products</NavLink>
          <NavLink to="/info/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>
      </BottomSheet>
    </header>
  )
}
