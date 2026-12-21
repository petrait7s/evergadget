import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Eye, Heart, ShoppingBag, GitCompareArrows } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { useStore } from '../store/useStore'
import { discountPercent, formatBDT } from '../lib/format'
import { flyToBag } from '../lib/cartMotion'
import ProductImage from './ProductImage'
import BottomSheet from './BottomSheet'

interface GestureState {
  x: number
  y: number
  pointerId: number
  timer: ReturnType<typeof setTimeout> | null
  handled: boolean
}

export default function ProductCard({ product }: { product: Product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const [gestureMessage, setGestureMessage] = useState('')
  const gesture = useRef<GestureState | null>(null)
  const suppressClick = useRef(false)
  const wished = useStore(s => s.wishlist.includes(product.id))
  const compared = useStore(s => s.compareIds.includes(product.id))
  const toggleWishlist = useStore(s => s.toggleWishlist)
  const toggleCompare = useStore(s => s.toggleCompare)
  const addToCart = useStore(s => s.addToCart)
  const off = discountPercent(product.price, product.oldPrice)
  const href = `/product/${product.slug}`

  const clearGesture = () => {
    if (gesture.current?.timer) clearTimeout(gesture.current.timer)
    if (gesture.current) gesture.current.timer = null
  }
  useEffect(() => () => {
    if (gesture.current?.timer) clearTimeout(gesture.current.timer)
  }, [])
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'touch' || (event.target as HTMLElement).closest('button')) return
    clearGesture()
    gesture.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId, timer: null, handled: false }
    gesture.current.timer = setTimeout(() => {
      if (!gesture.current) return
      gesture.current.handled = true
      suppressClick.current = true
      setQuickViewOpen(true)
    }, 560)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = gesture.current
    if (!current || current.pointerId !== event.pointerId) return
    const dx = event.clientX - current.x
    const dy = event.clientY - current.y
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
      clearGesture()
      gesture.current = null
      return
    }
    if (Math.abs(dx) > 16) clearGesture()
    if (Math.abs(dx) >= 68 && Math.abs(dx) > Math.abs(dy) && !current.handled) {
      current.handled = true
      suppressClick.current = true
      if (dx > 0) {
        toggleWishlist(product.id)
        setGestureMessage(wished ? 'Removed from wishlist' : 'Saved to wishlist')
      }
    }
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (gesture.current?.pointerId === event.pointerId) {
      clearGesture()
      if (gesture.current.handled) window.setTimeout(() => { suppressClick.current = false }, 120)
      gesture.current = null
    }
  }
  const onClickCapture = (event: React.MouseEvent<HTMLElement>) => {
    if (!suppressClick.current) return
    event.preventDefault()
    event.stopPropagation()
    suppressClick.current = false
  }
  const addProduct = (source?: HTMLElement | null) => {
    addToCart(product)
    flyToBag(product.id, source)
  }

  return (
    <article className="product-card" data-tilt>
      <div
        className="product-card__media"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
      >
        <button
          type="button"
          className={`wish-btn ${wished ? 'is-on' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
        >
          <Heart size={17} fill={wished ? 'currentColor' : 'none'} />
        </button>
        <Link to={href} className="product-card__link" aria-label={product.name}>
          <ProductImage product={product} />
        </Link>
        <button type="button" className="quick-add" onClick={e => addProduct(e.currentTarget.closest('.product-card')?.querySelector('.product-card__link') as HTMLElement | null)}>
          <ShoppingBag size={15} /> Add to bag
        </button>
        <button
          type="button"
          className={`compare-btn ${compared ? 'is-on' : ''}`}
          onClick={() => toggleCompare(product.id)}
          aria-label={compared ? `Remove ${product.name} from comparison` : `Compare ${product.name}`}
          aria-pressed={compared}
        ><GitCompareArrows size={16} /></button>
        <button type="button" className="quick-view" onClick={() => setQuickViewOpen(true)} aria-label={`Quick view ${product.name}`}>
          <Eye size={17} />
        </button>
        {gestureMessage && <span className="product-card__gesture-status" role="status" onAnimationEnd={() => setGestureMessage('')}>{gestureMessage}</span>}
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          {product.brand !== 'Select' && <span>{product.brand}</span>}
        </div>
        <h3><Link to={href}>{product.name}</Link></h3>
        <div className="price-row">
          <strong>{formatBDT(product.price)}</strong>
          {product.oldPrice && <del>{formatBDT(product.oldPrice)}</del>}
          {off > 0 && <span className="off">-{off}%</span>}
        </div>
        <span className="product-card__gesture-hint">Press and hold for quick view · Swipe right to save</span>
      </div>

      <BottomSheet open={quickViewOpen} onClose={() => setQuickViewOpen(false)} title="Quick view" className="quick-view-sheet">
        <div className="quick-view-sheet__product">
          <div className="quick-view-sheet__image"><ProductImage product={product} sizes="240px" /></div>
          <div className="quick-view-sheet__details">
            {product.brand !== 'Select' && <p className="eyebrow">{product.brand}</p>}
            <h3>{product.name}</h3>
            <div className="price-row price-row--lg">
              <strong>{formatBDT(product.price)}</strong>
              {product.oldPrice && <del>{formatBDT(product.oldPrice)}</del>}
              {off > 0 && <span className="off">-{off}%</span>}
            </div>
            <p>{product.description}</p>
            <div className="quick-view-sheet__actions">
              <button type="button" className="btn btn-primary" onClick={e => { addProduct(e.currentTarget); setQuickViewOpen(false) }}>
                <ShoppingBag size={16} /> Add to bag
              </button>
              <Link to={href} className="btn btn-ghost" onClick={() => setQuickViewOpen(false)}>View details</Link>
            </div>
          </div>
        </div>
      </BottomSheet>
    </article>
  )
}
