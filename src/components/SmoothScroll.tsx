import { useEffect } from 'react'
import { startLenis } from '../lib/lenis'

/** Mounts Lenis smooth scrolling (desktop/fine pointer, motion allowed). Renders nothing. */
export default function SmoothScroll() {
  useEffect(() => startLenis(), [])
  return null
}
