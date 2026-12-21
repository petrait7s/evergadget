import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../types'

export interface CartItem { product: Product; quantity: number }
export interface DemoOrder {
  id: string
  createdAt: string
  customerName: string
  phone: string
  district: string
  area: string
  address: string
  payment: 'cod' | 'bkash' | 'nagad'
  items: CartItem[]
  subtotal: number
  delivery: number
  total: number
}
export interface AlertSubscription {
  id: string
  productId: number
  type: 'price-drop' | 'back-in-stock'
  createdAt: string
}

interface StoreState {
  cart: CartItem[]
  wishlist: number[]
  search: string
  recentSearches: string[]
  compareIds: number[]
  demoOrders: DemoOrder[]
  alertSubscriptions: AlertSubscription[]
  addToCart: (product: Product) => void
  updateQuantity: (id: number, quantity: number) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
  toggleWishlist: (id: number) => void
  setSearch: (value: string) => void
  addRecentSearch: (value: string) => void
  toggleCompare: (id: number) => void
  createDemoOrder: (order: DemoOrder) => void
  addAlertSubscription: (subscription: AlertSubscription) => void
}

export const useStore = create<StoreState>()(
  persist(
    set => ({
      cart: [],
      wishlist: [],
      search: '',
      recentSearches: [],
      compareIds: [],
      demoOrders: [],
      alertSubscriptions: [],
      addToCart: product => set(s => {
        const existing = s.cart.find(i => i.product.id === product.id)
        return {
          cart: existing
            ? s.cart.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
            : [...s.cart, { product, quantity: 1 }],
        }
      }),
      updateQuantity: (id, quantity) => set(s => ({
        cart: quantity < 1
          ? s.cart.filter(i => i.product.id !== id)
          : s.cart.map(i => i.product.id === id ? { ...i, quantity } : i),
      })),
      removeFromCart: id => set(s => ({ cart: s.cart.filter(i => i.product.id !== id) })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: id => set(s => ({
        wishlist: s.wishlist.includes(id) ? s.wishlist.filter(x => x !== id) : [...s.wishlist, id],
      })),
      setSearch: search => set({ search }),
      addRecentSearch: value => set(state => {
        const term = value.trim()
        return term ? { recentSearches: [term, ...state.recentSearches.filter(item => item.toLowerCase() !== term.toLowerCase())].slice(0, 6) } : {}
      }),
      toggleCompare: id => set(state => ({
        compareIds: state.compareIds.includes(id)
          ? state.compareIds.filter(item => item !== id)
          : state.compareIds.length < 3 ? [...state.compareIds, id] : [...state.compareIds.slice(1), id],
      })),
      createDemoOrder: order => set(state => ({ demoOrders: [order, ...state.demoOrders].slice(0, 20) })),
      addAlertSubscription: subscription => set(state => ({
        alertSubscriptions: [subscription, ...state.alertSubscriptions.filter(item => !(item.productId === subscription.productId && item.type === subscription.type))],
      })),
    }),
    {
      // v3: retain shopping preferences only. Customer contact/address data and alert emails
      // must not be written to persistent browser storage in this frontend-only demo.
      name: 'gadgetverse-store-v3',
      version: 3,
      migrate: persistedState => {
        const persisted = persistedState as Partial<StoreState>
        return { ...persisted, demoOrders: [], alertSubscriptions: [] } as StoreState
      },
      partialize: s => ({
        cart: s.cart,
        wishlist: s.wishlist,
        recentSearches: s.recentSearches,
        compareIds: s.compareIds,
      }),
      onRehydrateStorage: () => {
        // Remove the previous persisted store, which may contain demo customer names,
        // phone numbers, delivery addresses and alert email addresses.
        try {
          localStorage.removeItem('gadgetverse-store-v2')
        } catch {
          // Storage can be unavailable in private/restricted browser contexts.
        }
      },
    },
  ),
)

export const useCartCount = () => useStore(s => s.cart.reduce((n, i) => n + i.quantity, 0))
export const useCartTotal = () => useStore(s => s.cart.reduce((n, i) => n + i.product.price * i.quantity, 0))
