import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../types'
import { productById } from '../data/products'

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
interface PersistedCartItem { productId: number; quantity: number }
type PersistedStore = {
  cart?: PersistedCartItem[] | Array<{ product: Product; quantity: number }>
  wishlist?: number[]
  recentSearches?: string[]
  compareIds?: number[]
  selectedDistrict?: string
  recentlyViewed?: number[]
}

interface StoreState {
  cart: CartItem[]
  wishlist: number[]
  search: string
  recentSearches: string[]
  compareIds: number[]
  selectedDistrict: string
  recentlyViewed: number[]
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
  setSelectedDistrict: (district: string) => void
  addRecentlyViewed: (id: number) => void
  createDemoOrder: (order: DemoOrder) => void
  addAlertSubscription: (subscription: AlertSubscription) => void
}

const rebuildCart = (persisted?: PersistedStore['cart']): CartItem[] => {
  if (!Array.isArray(persisted)) return []
  return persisted.flatMap(item => {
    const id = 'productId' in item ? item.productId : item.product?.id
    const product = productById(Number(id))
    const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1))
    return product ? [{ product, quantity }] : []
  })
}

export const useStore = create<StoreState>()(
  persist(
    set => ({
      cart: [],
      wishlist: [],
      search: '',
      recentSearches: [],
      compareIds: [],
      selectedDistrict: '',
      recentlyViewed: [],
      demoOrders: [],
      alertSubscriptions: [],
      addToCart: product => set(state => {
        const current = productById(product.id) ?? product
        const existing = state.cart.find(item => item.product.id === current.id)
        return {
          cart: existing
            ? state.cart.map(item => item.product.id === current.id ? { ...item, product: current, quantity: item.quantity + 1 } : item)
            : [...state.cart, { product: current, quantity: 1 }],
        }
      }),
      updateQuantity: (id, quantity) => set(state => ({
        cart: quantity < 1
          ? state.cart.filter(item => item.product.id !== id)
          : state.cart.map(item => item.product.id === id ? { ...item, product: productById(id) ?? item.product, quantity } : item),
      })),
      removeFromCart: id => set(state => ({ cart: state.cart.filter(item => item.product.id !== id) })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: id => set(state => ({
        wishlist: state.wishlist.includes(id) ? state.wishlist.filter(value => value !== id) : [...state.wishlist, id],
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
      setSelectedDistrict: selectedDistrict => set({ selectedDistrict }),
      addRecentlyViewed: id => set(state => ({ recentlyViewed: [id, ...state.recentlyViewed.filter(item => item !== id)].slice(0, 12) })),
      createDemoOrder: order => set(state => ({ demoOrders: [order, ...state.demoOrders].slice(0, 20) })),
      addAlertSubscription: subscription => set(state => ({
        alertSubscriptions: [subscription, ...state.alertSubscriptions.filter(item => !(item.productId === subscription.productId && item.type === subscription.type))],
      })),
    }),
    {
      name: 'gadgetverse-store-v3',
      version: 4,
      migrate: persistedState => {
        const persisted = persistedState as PersistedStore
        return {
          cart: rebuildCart(persisted.cart),
          wishlist: Array.isArray(persisted.wishlist) ? persisted.wishlist : [],
          recentSearches: Array.isArray(persisted.recentSearches) ? persisted.recentSearches : [],
          compareIds: Array.isArray(persisted.compareIds) ? persisted.compareIds : [],
          selectedDistrict: typeof persisted.selectedDistrict === 'string' ? persisted.selectedDistrict : '',
          recentlyViewed: Array.isArray(persisted.recentlyViewed) ? persisted.recentlyViewed : [],
        } as StoreState
      },
      partialize: state => ({
        cart: state.cart.map(item => ({ productId: item.product.id, quantity: item.quantity })),
        wishlist: state.wishlist,
        recentSearches: state.recentSearches,
        compareIds: state.compareIds,
        selectedDistrict: state.selectedDistrict,
        recentlyViewed: state.recentlyViewed,
      }) as unknown as StoreState,
      merge: (persistedState, currentState) => {
        const persisted = persistedState as PersistedStore
        return {
          ...currentState,
          cart: rebuildCart(persisted.cart),
          wishlist: Array.isArray(persisted.wishlist) ? persisted.wishlist : currentState.wishlist,
          recentSearches: Array.isArray(persisted.recentSearches) ? persisted.recentSearches : currentState.recentSearches,
          compareIds: Array.isArray(persisted.compareIds) ? persisted.compareIds : currentState.compareIds,
          selectedDistrict: typeof persisted.selectedDistrict === 'string' ? persisted.selectedDistrict : '',
          recentlyViewed: Array.isArray(persisted.recentlyViewed) ? persisted.recentlyViewed : currentState.recentlyViewed,
        }
      },
      onRehydrateStorage: () => {
        try {
          localStorage.removeItem('gadgetverse-store-v2')
        } catch {
          // Storage can be unavailable in private/restricted browser contexts.
        }
      },
    },
  ),
)

export const useCartCount = () => useStore(state => state.cart.reduce((count, item) => count + item.quantity, 0))
export const useCartTotal = () => useStore(state => state.cart.reduce((total, item) => total + (productById(item.product.id)?.price ?? item.product.price) * item.quantity, 0))
