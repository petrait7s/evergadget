import { Grid2X2, Home, Search, ShoppingCart, Bookmark } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useCartCount } from '../store/useStore'

const tabs = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/categories', label: 'Categories', icon: Grid2X2, end: false },
  { to: '/search', label: 'Search', icon: Search, end: false },
  { to: '/cart', label: 'Cart', icon: ShoppingCart, end: false },
  { to: '/wishlist', label: 'Saved', icon: Bookmark, end: false },
]

export default function MobileTabBar() {
  const cartCount = useCartCount()
  const { pathname } = useLocation()
  return <nav className="mobile-tabs" aria-label="Mobile navigation">
    {tabs.map(({ to, label, icon: Icon, end }) => (
      <NavLink key={label} to={to} end={end} className={({ isActive }) => {
        const routeActive = (label === 'Categories' && (pathname.startsWith('/category/') || pathname === '/shop')) || (label === 'Cart' && pathname === '/checkout')
        return `mobile-tabs__item${isActive || routeActive ? ' is-active' : ''}`
      }} aria-label={label === 'Cart' ? `Cart, ${cartCount} items` : label}>
        <span className="mobile-tabs__icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true"/>{label === 'Cart' && cartCount > 0 && <span className="mobile-tabs__badge" aria-live="polite" aria-label={`${cartCount} items in cart`}>{cartCount > 99 ? '99+' : cartCount}</span>}</span>
        <span className="mobile-tabs__label">{label}</span>
      </NavLink>
    ))}
  </nav>
}
