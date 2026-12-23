import { useEffect, useState } from 'react'
import { canLoadImage, imgSrc, imgSrcSet } from '../lib/image'
import { categoryBySlug } from '../data/products'
import { groupBySlug, typeBySlug } from '../data/taxonomy'
import CategoryIcon from './CategoryIcon'
import type { Product } from '../types'

interface Props {
  product: Pick<Product, 'name' | 'image' | 'category' | 'group' | 'type'>
  sizes?: string
  eager?: boolean
  onImageError?: (src: string) => void
  imageOverride?: string
}
function Placeholder({ product }: { product: Props['product'] }) {
  return <div className="product-art" role="img" aria-label={product.name}>
    <CategoryIcon name={typeBySlug(product.type)?.icon ?? groupBySlug(product.group)?.icon ?? categoryBySlug(product.category)?.icon ?? 'box'} size={56}/>
    <span className="product-art__label">{product.name}</span>
  </div>
}

/** Approved local product image, or a named category placeholder until owner assets arrive. */
export default function ProductImage({ product, sizes = '(max-width: 700px) 50vw, 320px', eager, onImageError, imageOverride }: Props) {
  const [failed, setFailed] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(imageOverride ?? product.image)
  useEffect(() => { setCurrentSrc(imageOverride ?? product.image); setFailed(false) }, [imageOverride, product.image])
  if (!canLoadImage(currentSrc) || failed) return <Placeholder product={product}/>
  return <img
    src={imgSrc(currentSrc, 640)}
    srcSet={imgSrcSet(currentSrc)}
    sizes={sizes}
    alt={product.name}
    width={640}
    height={640}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    onError={() => {
      if (imageOverride && currentSrc === imageOverride) { setCurrentSrc(product.image); return }
      setFailed(true)
      onImageError?.(currentSrc)
    }}
  />
}
