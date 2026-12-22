import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data/hero-products'
import { products } from '../data/products'
import ProductImage from './ProductImage'

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 76])
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94])
  const active = heroSlides[activeIndex]
  const product = products.find(item => item.slug === active.productSlug)
  const moveToSlide = (index: number) => setActiveIndex(Math.min(heroSlides.length - 1, Math.max(0, index)))

  return (
    <section ref={sectionRef} className={`hero hero--editorial ${reduce ? 'hero--reduced' : ''}`} aria-label="Featured products">
      <div className="hero__ambient" aria-hidden="true" />
      <div className="container hero__grid">
        <motion.div className="hero__copy" key={`copy-${active.id}`}
          initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}>
          <h1>{active.headline.split('\n').map((line, index) => <span className="hero__title-line" key={`${active.id}-${index}`}>{line}</span>)}</h1>
          <p className="hero__lead">{active.description}</p>
          <div className="hero__actions">
            <Link to={`/product/${active.productSlug}`} className="btn btn-primary hero__primary-cta magnetic-cta">Discover {active.title}<ArrowUpRight size={17} /></Link>
            <Link to="/categories" className="hero__secondary-cta">Explore collections <ArrowDownRight size={16} /></Link>
          </div>
        </motion.div>

        <div className="hero__visual-wrap">
          <motion.div className={`hero__visual hero__visual--${active.id}`} key={active.id}
            style={{ y: visualY, scale: visualScale }}
            initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}>
            {product ? <ProductImage product={product} imageOverride={active.cutoutPath} sizes="(max-width: 899px) 90vw, 48vw" eager /> : null}
            <div className="hero__visual-caption"><strong>{active.title}</strong></div>
          </motion.div>
          <div className="hero__controls" aria-label="Featured product controls">
            <button type="button" className="hero__nav" aria-label="Previous featured product" onClick={() => moveToSlide(activeIndex - 1)} disabled={activeIndex === 0}>PREV</button>
            <button type="button" className="hero__nav" aria-label="Next featured product" onClick={() => moveToSlide(activeIndex + 1)} disabled={activeIndex === heroSlides.length - 1}>NEXT</button>
          </div>
        </div>
      </div>
    </section>
  )
}
