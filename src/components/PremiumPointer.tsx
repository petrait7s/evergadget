import { useEffect, useRef } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../lib/capabilities'

/** A restrained desktop-only pointer accent; native touch and reduced-motion users are untouched. */
export default function PremiumPointer() {
  const pointerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = pointerRef.current
    if (!node || !hasFinePointer() || prefersReducedMotion()) return
    const root = document.documentElement
    root.classList.add('has-premium-pointer')
    let frame = 0
    let x = -100, y = -100
    let activeMagnet: HTMLElement | null = null
    const resetMagnet = () => {
      if (activeMagnet) activeMagnet.style.transform = ''
      activeMagnet = null
    }
    const move = (event: PointerEvent) => {
      x = event.clientX; y = event.clientY
      if (!frame) frame = requestAnimationFrame(() => {
        node.style.setProperty('--pointer-x', `${x}px`)
        node.style.setProperty('--pointer-y', `${y}px`)
        frame = 0
      })
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.magnetic-cta') ?? null
      if (target !== activeMagnet) resetMagnet()
      activeMagnet = target
      if (target) {
        const rect = target.getBoundingClientRect()
        const dx = event.clientX - (rect.left + rect.width / 2)
        const dy = event.clientY - (rect.top + rect.height / 2)
        target.style.transform = `translate3d(${(dx * 0.12).toFixed(1)}px, ${(dy * 0.16).toFixed(1)}px, 0)`
      }
    }
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      node.classList.toggle('is-interactive', Boolean(target?.closest('a, button, [role="button"], input, select, textarea')))
    }
    const leave = () => { node.classList.add('is-hidden'); resetMagnet() }
    const enter = () => node.classList.remove('is-hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    document.documentElement.addEventListener('pointerenter', enter)
    return () => {
      window.removeEventListener('pointermove', move)
      resetMagnet()
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.removeEventListener('pointerenter', enter)
      if (frame) cancelAnimationFrame(frame)
      root.classList.remove('has-premium-pointer')
    }
  }, [])

  return <div ref={pointerRef} className="premium-pointer" aria-hidden="true"><span /></div>
}
