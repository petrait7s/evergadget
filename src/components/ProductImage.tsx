import { canLoadImage, imgSrc, imgSrcSet } from '../lib/image'
import { categoryBySlug } from '../data/products'
import CategoryIcon from './CategoryIcon'
import type { Product } from '../types'

interface Props {
  product: Pick<Product, 'name' | 'image' | 'category'>
  sizes?: string
  eager?: boolean
}

/** Product photo with responsive srcset, or placeholder art when no photo exists yet. */
export default function ProductImage({ product, sizes = '(max-width: 700px) 50vw, 320px', eager }: Props) {
  if (!canLoadImage(product.image)) {
    return (
      <div className="product-art" role="img" aria-label={product.name}>
        <CategoryIcon name={categoryBySlug(product.category)?.icon ?? ''} size={56} />
      </div>
    )
  }
  return (
    <img
      src={imgSrc(product.image, 640)}
      srcSet={imgSrcSet(product.image)}
      sizes={sizes}
      alt={product.name}
      width={640}
      height={640}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
