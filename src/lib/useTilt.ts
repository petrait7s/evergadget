import { useEffect } from 'react'
import { hasFinePointer, prefersReducedMotion } from './capabilities'

/** Delegated pointer tilt + glare for every `[data-tilt]` element. Fine pointers only, never with reduced motion. */
export function useTilt() {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return
    let current: HTMLElement | null = null
    let raf = 0

    const reset = (el: HTMLElement) => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      el.style.setProperty('--glare', '0')
    }

    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('[data-tilt]') ?? null
      if (current && current !== target) { reset(current); current = null }
      if (!target) return
      current = target
      const { clientX, clientY } = e
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect()
        const px = (clientX - r.left) / r.width
        const py = (clientY - r.top) / r.height
        target.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`)
        target.style.setProperty('--rx', `${((0.5 - py) * 9).toFixed(2)}deg`)
        target.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        target.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
        target.style.setProperty('--glare', '1')
      })
    }
    const onLeave = () => { if (current) { reset(current); current = null } }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])
}
