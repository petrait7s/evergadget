import { Grid2X2, Home, Search, ShoppingBag, UserRound } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useCartCount } from '../store/useStore'

const tabs = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/shop', label: 'Categories', icon: Grid2X2, end: false },
  { to: '/search', label: 'Search', icon: Search, end: false },
  { to: '/cart', label: 'Bag', icon: ShoppingBag, end: false },
  { to: '/wishlist', label: 'Me', icon: UserRound, end: false },
]

export default function MobileTabBar() {
  const cartCount = useCartCount()
  const { pathname } = useLocation()

  return (
    <nav className="mobile-tabs" aria-label="Mobile navigation">
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={label}
          to={to}
          end={end}
          className={({ isActive }) => {
            const routeActive =
              (label === 'Categories' && pathname.startsWith('/category/')) ||
              (label === 'Bag' && pathname === '/checkout')
            return `mobile-tabs__item${isActive || routeActive ? ' is-active' : ''}`
          }}
          aria-label={label === 'Bag' ? `Bag, ${cartCount} items` : label}
        >
          <span className="mobile-tabs__icon">
            <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            {label === 'Bag' && cartCount > 0 && (
              <span className="mobile-tabs__badge" aria-label={`${cartCount} items in bag`}>
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </span>
          <span className="mobile-tabs__label">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
