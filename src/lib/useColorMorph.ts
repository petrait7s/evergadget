import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from './capabilities'

type RGB = [number, number, number]
const parse = (hex: string): RGB => {
  const h = hex.trim().replace('#', '')
  const f = h.length === 3 ? h.split('').map(c => c + c).join('') : h
  return [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16)) as RGB
}
const mix = (a: RGB, b: RGB, t: number): RGB => a.map((v, i) => Math.round(v + (b[i] - v) * t)) as RGB

/**
 * Continuous background morph. Every `[data-tone="deep|mid|royal"]` block declares a tone (tokens.css).
 * Near a boundary between two blocks the page colour blends symmetrically, so there is never a hard colour edge.
 * Writes one CSS variable (--page-bg) per change, only while scrolling. Disabled for reduced motion.
 */
export function useColorMorph() {
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.documentElement
    root.style.removeProperty('--page-bg')
    if (prefersReducedMotion()) return

    const css = getComputedStyle(root)
    const fallback = css.getPropertyValue('--tone-deep').trim() || css.getPropertyValue('--color-bg').trim()
    const tone = (n: string) => parse(css.getPropertyValue(`--tone-${n}`) || fallback)
    const items = [...document.querySelectorAll<HTMLElement>('[data-tone]')].map(el => ({ el, color: tone(el.dataset.tone || 'deep') }))
    if (items.length < 2) return

    let raf = 0
    let last = ''
    const smooth = (s: number) => s * s * (3 - 2 * s)

    const update = () => {
      raf = 0
      const mid = window.innerHeight * 0.5
      const zone = window.innerHeight * 0.45
      const rects = items.map(i => i.el.getBoundingClientRect())
      let idx = rects.findIndex(r => r.top <= mid && r.bottom > mid)
      if (idx === -1) idx = mid < rects[0].top ? 0 : items.length - 1

      let c = items[idx].color
      const r = rects[idx]
      const toBottom = r.bottom - mid
      const toTop = mid - r.top
      if (toBottom < zone && toBottom <= toTop && items[idx + 1]) {
        c = mix(c, items[idx + 1].color, 0.5 * smooth(1 - toBottom / zone))
      } else if (toTop < zone && items[idx - 1]) {
        c = mix(c, items[idx - 1].color, 0.5 * smooth(1 - toTop / zone))
      }
      const value = `rgb(${c[0]} ${c[1]} ${c[2]})`
      if (value !== last) { last = value; root.style.setProperty('--page-bg', value) }
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(raf)
      root.style.removeProperty('--page-bg')
    }
  }, [pathname])
}
