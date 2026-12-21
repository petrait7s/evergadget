import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import { products } from '../data/products'
import ProductImage from './ProductImage'

interface FlightDetail {
  productId: number
  rect: { left: number; top: number; width: number; height: number } | null
}
interface FlightState extends FlightDetail {
  x: number
  y: number
  scale: number
  moving: boolean
}

export default function CartFlyToBag() {
  const reduceMotion = useReducedMotion()
  const [flight, setFlight] = useState<FlightState | null>(null)
  const timer = useRef<number | null>(null)
  const frame = useRef<number | null>(null)

  useEffect(() => {
    if (reduceMotion) return
    const handleFlight = (event: Event) => {
      const detail = (event as CustomEvent<FlightDetail>).detail
      if (!detail?.rect) return
      const product = products.find(item => item.id === detail.productId)
      if (!product) return

      const targets = Array.from(document.querySelectorAll<HTMLElement>(
        '.site-header__actions a[href="/cart"], .mobile-tabs a[href="/cart"]',
      ))
      const target = targets.find(element => !element.closest('.site-header')?.classList.contains('is-hidden') && element.getClientRects().length > 0)
        ?? targets.find(element => element.closest('.mobile-tabs') && element.getClientRects().length > 0)
      if (!target) return
      const destination = target.getBoundingClientRect()
      const start = detail.rect
      const x = destination.left + destination.width / 2 - (start.left + start.width / 2)
      const y = destination.top + destination.height / 2 - (start.top + start.height / 2)
      const scale = Math.max(0.12, Math.min(0.28, destination.width / Math.max(start.width, start.height)))

      if (timer.current !== null) window.clearTimeout(timer.current)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
      setFlight({ ...detail, x, y, scale, moving: false })
      frame.current = window.requestAnimationFrame(() => {
        setFlight(current => current ? { ...current, moving: true } : null)
      })
      timer.current = window.setTimeout(() => setFlight(null), 620)
    }

    window.addEventListener('ever-gadget:fly-to-bag', handleFlight)
    return () => {
      window.removeEventListener('ever-gadget:fly-to-bag', handleFlight)
      if (timer.current !== null) window.clearTimeout(timer.current)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
    }
  }, [reduceMotion])

  if (!flight?.rect) return null
  const product = products.find(item => item.id === flight.productId)
  if (!product) return null

  return (
    <div
      className={`cart-flight${flight.moving ? ' is-moving' : ''}`}
      aria-hidden="true"
      style={{
        left: flight.rect.left,
        top: flight.rect.top,
        width: flight.rect.width,
        height: flight.rect.height,
        '--flight-x': `${flight.x}px`,
        '--flight-y': `${flight.y}px`,
        '--flight-scale': flight.scale,
      } as CSSProperties}
    >
      <ProductImage product={product} sizes="120px" />
    </div>
  )
}
