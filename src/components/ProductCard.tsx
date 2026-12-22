import { useEffect, useRef, useState, type PointerEvent, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { Eye, Heart, ShoppingBag, GitCompareArrows, Minus, Plus, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { useStore } from '../store/useStore'
import { discountPercent, formatBDT } from '../lib/format'
import { typeBySlug } from '../data/taxonomy'
import { flyToBag } from '../lib/cartMotion'
import ProductImage from './ProductImage'
import { canLoadImage, imgSrc } from '../lib/image'
import BottomSheet from './BottomSheet'

interface GestureState { x: number; y: number; pointerId: number; timer: ReturnType<typeof setTimeout> | null; handled: boolean }

export default function ProductCard({ product }: { product: Product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const [gestureMessage, setGestureMessage] = useState('')
  const [secondaryReady, setSecondaryReady] = useState(false)
  const gesture = useRef<GestureState | null>(null)
  const suppressClick = useRef(false)
  const wished = useStore(state => state.wishlist.includes(product.id))
  const compared = useStore(state => state.compareIds.includes(product.id))
  const cartQuantity = useStore(state => state.cart.find(item => item.product.id === product.id)?.quantity ?? 0)
  const toggleWishlist = useStore(state => state.toggleWishlist)
  const toggleCompare = useStore(state => state.toggleCompare)
  const addToCart = useStore(state => state.addToCart)
  const updateQuantity = useStore(state => state.updateQuantity)
  const off = discountPercent(product.price, product.oldPrice)
  const typeName = typeBySlug(product.type)?.name ?? 'Gadget'
  const href = `/product/${product.slug}`
  const secondaryImage = product.gallery?.[0]

  useEffect(() => {
    setSecondaryReady(false)
    if (!secondaryImage || !canLoadImage(secondaryImage)) return
    const image = new Image()
    image.onload = () => setSecondaryReady(true)
    image.onerror = () => setSecondaryReady(false)
    image.src = imgSrc(secondaryImage, 640)
    return () => { image.onload = null }
  }, [secondaryImage])

  const clearGesture = () => { if (gesture.current?.timer) clearTimeout(gesture.current.timer); if (gesture.current) gesture.current.timer = null }
  useEffect(() => () => { if (gesture.current?.timer) clearTimeout(gesture.current.timer) }, [])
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
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { clearGesture(); gesture.current = null; return }
    if (Math.abs(dx) > 16) clearGesture()
    if (Math.abs(dx) >= 68 && Math.abs(dx) > Math.abs(dy) && !current.handled) {
      current.handled = true
      suppressClick.current = true
      if (dx > 0) { toggleWishlist(product.id); setGestureMessage(wished ? 'Removed from saved' : 'Saved for later') }
    }
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (gesture.current?.pointerId === event.pointerId) {
      clearGesture()
      if (gesture.current.handled) window.setTimeout(() => { suppressClick.current = false }, 120)
      gesture.current = null
    }
  }
  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!suppressClick.current) return
    event.preventDefault(); event.stopPropagation(); suppressClick.current = false
  }
  const addProduct = (source?: HTMLElement | null) => { addToCart(product); flyToBag(product.id, source) }

  return <article className="product-card" data-tilt>
    <div className="product-card__media" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onClickCapture={onClickCapture}>
      <button type="button" className={`wish-btn ${wished ? 'is-on' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label={wished ? `Remove ${product.name} from saved` : `Save ${product.name}`} aria-pressed={wished}><Heart size={17} fill={wished ? 'currentColor' : 'none'}/></button>
      <Link to={href} className="product-card__link" aria-label={product.name}>
        <motion.div layoutId={`product-visual-${product.id}`} className="product-card__shared-media"><ProductImage product={product}/></motion.div>
        {secondaryReady && <img className="product-card__secondary-image" src={imgSrc(secondaryImage!, 640)} alt="" aria-hidden="true" loading="lazy" decoding="async" />}
      </Link>
      <div className="product-card__secondary-actions">
        <button type="button" className={`compare-btn ${compared ? 'is-on' : ''}`} onClick={() => toggleCompare(product.id)} aria-label={compared ? `Remove ${product.name} from comparison` : `Compare ${product.name}`} aria-pressed={compared}><GitCompareArrows size={16}/></button>
        <button type="button" className="quick-view" onClick={() => setQuickViewOpen(true)} aria-label={`Quick view ${product.name}`}><Eye size={17}/></button>
      </div>
      {gestureMessage && <span className="product-card__gesture-status" role="status">{gestureMessage}</span>}
    </div>
    <div className="product-card__body">
      <div className="product-card__meta"><span>{typeName}</span>{product.brand !== 'Select' && <span>{product.brand}</span>}</div>
      <h3><Link to={href}>{product.name}</Link></h3>
      <div className="price-row"><strong>{formatBDT(product.price)}</strong>{product.oldPrice && <del>{formatBDT(product.oldPrice)}</del>}{off > 0 && <span className="off">-{off}%</span>}</div>
      {cartQuantity > 0 ? <div className="product-card__cart-control" aria-live="polite" aria-label={`${product.name}, quantity ${cartQuantity} in cart`}>
        <span className="product-card__added"><Check size={14}/> Added</span>
        <div className="qty"><button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => updateQuantity(product.id, cartQuantity - 1)}><Minus size={14}/></button><span>{cartQuantity}</span><button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => addProduct()}><Plus size={14}/></button></div>
      </div> : <button type="button" className="product-card__add" onClick={event => addProduct(event.currentTarget)}><ShoppingBag size={15}/> Add to cart</button>}
    </div>
    <BottomSheet open={quickViewOpen} onClose={() => setQuickViewOpen(false)} title="Quick view" className="quick-view-sheet">
      <div className="quick-view-sheet__product">
        <div className="quick-view-sheet__image"><ProductImage product={product} sizes="240px"/></div>
        <div className="quick-view-sheet__details">
          {product.brand !== 'Select' && <p className="eyebrow">{product.brand}</p>}
          <h3>{product.name}</h3>
          <div className="price-row price-row--lg"><strong>{formatBDT(product.price)}</strong>{product.oldPrice && <del>{formatBDT(product.oldPrice)}</del>}{off > 0 && <span className="off">-{off}%</span>}</div>
          <p>{product.description}</p>
          <div className="quick-view-sheet__actions">
            <button type="button" className="btn btn-primary" onClick={event => { addProduct(event.currentTarget); setQuickViewOpen(false) }}><ShoppingBag size={16}/> Add to cart</button>
            <button type="button" className={`btn btn-ghost ${compared ? 'is-active' : ''}`} onClick={() => toggleCompare(product.id)}><GitCompareArrows size={16}/>{compared ? 'Added to compare' : 'Compare'}</button>
            <Link to={href} className="btn btn-ghost" onClick={() => setQuickViewOpen(false)}>View details</Link>
          </div>
        </div>
      </div>
    </BottomSheet>
  </article>
}
