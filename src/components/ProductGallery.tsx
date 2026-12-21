import { useMemo, useRef, useState, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import type { Product } from '../types'
import { canLoadImage, imgSrc, imgSrcSet } from '../lib/image'
import CategoryIcon from './CategoryIcon'

export default function ProductGallery({ product }: { product: Product }) {
  const frames = useMemo(() => [...new Set([product.image, ...product.gallery].filter(Boolean))], [product.image, product.gallery])
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [zoomScale, setZoomScale] = useState(1)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const drag = useRef<{ x: number; last: number } | null>(null)
  const image = frames[active]
  const move = (delta: number) => setActive(index => (index + delta + Math.max(frames.length, 1)) % Math.max(frames.length, 1))
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return
    if (frames.length > 1) {
      event.currentTarget.setPointerCapture(event.pointerId)
      drag.current = { x: event.clientX, last: event.clientX }
    }
    if (event.pointerType !== 'mouse') {
      event.currentTarget.setPointerCapture(event.pointerId)
      pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
      if (pointers.current.size === 2) {
        setZoomed(true)
        setZoomScale(1)
      }
    }
  }
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId)
    if (drag.current) drag.current = null
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current && frames.length > 1 && !zoomed && pointers.current.size < 2) {
      const delta = event.clientX - drag.current.last
      if (Math.abs(delta) >= 18) {
        move(delta < 0 ? 1 : -1)
        drag.current.last = event.clientX
      }
    }
    if (pointers.current.has(event.pointerId)) {
      const before = Array.from(pointers.current.values())
      pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
      const after = Array.from(pointers.current.values())
      if (before.length === 2 && after.length === 2) {
        const oldDistance = Math.hypot(before[0].x - before[1].x, before[0].y - before[1].y)
        const newDistance = Math.hypot(after[0].x - after[1].x, after[0].y - after[1].y)
        if (oldDistance > 0) setZoomScale(scale => Math.max(1, Math.min(3, scale * (newDistance / oldDistance))))
      }
    }
  }

  return (
    <div className="pdp-gallery" aria-label={`${product.name} product gallery`}>
      <div
        className={`pdp-gallery__stage${zoomed ? ' is-zoomed' : ''}`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={event => { drag.current = null; pointers.current.delete(event.pointerId) }}
        onPointerMove={onPointerMove}
        onDoubleClick={() => setZoomed(value => !value)}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
          if (event.key === 'Escape') setZoomed(false)
        }}
        tabIndex={0}
        role="group"
        aria-roledescription={frames.length >= 4 ? '360-degree product viewer' : frames.length > 1 ? 'image carousel' : 'product image'}
        aria-label={`${active + 1} of ${frames.length} images. Double tap or use zoom control to enlarge.`}
      >
        {canLoadImage(image)
          ? <img style={{ transform: zoomed ? `scale(${Math.max(1.8, zoomScale)})` : undefined }} src={imgSrc(image, 1200)} srcSet={imgSrcSet(image, [640, 960, 1200])} sizes="(max-width: 900px) 100vw, 600px" alt={product.name} width="1200" height="1200" decoding="async" fetchPriority="high" />
          : <div className="product-art"><CategoryIcon name={product.category} size={100} /></div>}
        {frames.length > 1 && <>
          <button type="button" className="pdp-gallery__arrow is-prev" aria-label="Previous product image" onClick={() => move(-1)}><ChevronLeft size={20} /></button>
          <button type="button" className="pdp-gallery__arrow is-next" aria-label="Next product image" onClick={() => move(1)}><ChevronRight size={20} /></button>
          <span className="pdp-gallery__frame-count" aria-live="polite">{active + 1} / {frames.length} · DRAG TO ROTATE</span>
        </>}
        <button type="button" className="pdp-gallery__zoom" aria-label={zoomed ? 'Exit zoom' : 'Zoom product image'} aria-pressed={zoomed} onClick={() => { setZoomed(value => !value); setZoomScale(value => value > 1 ? 1 : 2) }}>
          {zoomed ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>
      </div>
      {frames.length > 1 ? <div className="pdp-gallery__thumbs" aria-label="Choose product image">
        {frames.map((frame, index) => <button key={frame} type="button" className={index === active ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`Show image ${index + 1}`} aria-pressed={index === active}>
          {canLoadImage(frame)
            ? <img src={imgSrc(frame, 160)} alt="" width="72" height="72" loading="lazy" />
            : <span className="product-art" aria-hidden="true"><CategoryIcon name={product.category} size={24} /></span>}
        </button>)}
      </div> : <p className="pdp-gallery__note">Product photography gallery · Additional 360° frames can be added with the verified catalogue assets.</p>}
    </div>
  )
}
