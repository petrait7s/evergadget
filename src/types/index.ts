export type Warranty = 'official' | 'international'

export interface Category {
  slug: string
  name: string
  tagline: string
  /** lucide icon key, see components/CategoryIcon.tsx */
  icon: string
  /** optional cover image; icon fallback is used when absent */
  image?: string
}

export interface Product {
  id: number
  slug: string
  name: string
  brand: string
  /** Category slug */
  category: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  /** Primary image URL. Empty string = placeholder art (no photo yet). */
  image: string
  gallery: string[]
  badge?: string
  description: string
  stock: number
  warranty: Warranty
  specs: Record<string, string>
}
