import { useEffect, useRef, type ReactNode } from 'react'

type Cb = (el: Element) => void
const callbacks = new WeakMap<Element, Cb>()
let observer: IntersectionObserver | null = null

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) {
          callbacks.get(e.target)?.(e.target)
          observer?.unobserve(e.target)
          callbacks.delete(e.target)
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  }
  return observer
}

interface Props { children: ReactNode; className?: string; delay?: number; fill?: boolean }

/** Scroll-in reveal with a shallow 3D tilt (CSS-driven, one shared IntersectionObserver). */
export default function Reveal({ children, className = '', delay = 0, fill }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { el.classList.add('is-in'); return }
    callbacks.set(el, t => t.classList.add('is-in'))
    getObserver().observe(el)
    return () => { observer?.unobserve(el); callbacks.delete(el) }
  }, [])

  return (
    <div ref={ref} className={`reveal ${fill ? 'reveal--fill' : ''} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}
