import Lenis from 'lenis'
import { hasFinePointer, prefersReducedMotion } from './capabilities'

let instance: Lenis | null = null
export const getLenis = () => instance

/** Starts Lenis on fine-pointer devices when motion is allowed. Returns a cleanup fn. */
export function startLenis(): () => void {
  if (prefersReducedMotion() || !hasFinePointer()) return () => {}
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 })
  instance = lenis
  let raf = 0
  const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
  raf = requestAnimationFrame(loop)
  return () => { cancelAnimationFrame(raf); lenis.destroy(); instance = null }
}
