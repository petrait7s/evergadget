import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

interface Props {
  tone: 'deep' | 'mid' | 'royal'
  z: number
  /** First block on the page: no rounded "lip" overlapping the previous block. */
  first?: boolean
  id?: string
  children: ReactNode
}

/**
 * A page block that behaves like a curtain: the next block slides over it (rounded lip + shadow),
 * while its own content recedes (slower, slightly smaller, fading) as it is covered.
 * Transforms use motion values => no React re-render while scrolling.
 */
export default function Curtain({ tone, z, first, id, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 80])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const opacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.9, 0.25])

  return (
    <div ref={ref} id={id} data-tone={tone} className={`curtain ${first ? 'curtain--first' : 'curtain--lift'}`} style={{ zIndex: z }}>
      <motion.div className="curtain__inner" style={reduce ? undefined : { y, scale, opacity }}>
        {children}
      </motion.div>
    </div>
  )
}
