import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getLenis } from '../lib/lenis'

const HEADER_OFFSET = 88

/** Layout position (ignores CSS transforms from Curtain/Reveal, unlike getBoundingClientRect). */
function layoutTop(el: HTMLElement) {
  let y = 0
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop
  return y
}

/** Resets scroll on route change; scrolls to #hash targets. Uses Lenis when active, native otherwise. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const lenis = getLenis()
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const raf = requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (!el) return
        const top = Math.max(0, layoutTop(el) - HEADER_OFFSET)
        if (lenis) lenis.scrollTo(top)
        else window.scrollTo({ top, behavior: 'smooth' })
      })
      return () => cancelAnimationFrame(raf)
    }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}
