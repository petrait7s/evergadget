export type Warranty = 'official' | 'international'

export interface Category {
  slug: string
  name: string
  tagline: string
  /** Lucide icon key, resolved by CategoryIcon. */
  icon: string
}

export interface Product {
  /** Stable catalogue ID; do not derive from array order. */
  id: number
  slug: string
  name: string
  brand: string
  /** Main taxonomy category slug. */
  category: string
  /** Taxonomy group slug. */
  group: string
  /** Taxonomy product type slug. */
  type: string
  /** Optional secondary taxonomy placements; does not duplicate the product. */
  secondaryTypes?: string[]
  price: number
  oldPrice?: number
  /** Legacy sample fields retained for data compatibility; never shown as customer claims. */
  rating?: number
  reviews?: number
  image: string
  gallery: string[]
  badge?: string
  description: string
  stock?: number
  warranty?: Warranty
  specs: Record<string, string>
}
