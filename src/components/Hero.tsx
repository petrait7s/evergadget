import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { heroSlides } from '../data/hero-products'
import { products } from '../data/products'
import ProductImage from './ProductImage'

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduce = useReducedMotion()
  const active = heroSlides[activeIndex]
  const product = products.find(item => item.slug === active.productSlug)

  const moveToSlide = (index: number) => {
    setActiveIndex(Math.min(heroSlides.length - 1, Math.max(0, index)))
  }

  return (
    <section className={`hero ${reduce ? 'hero--reduced' : ''}`} aria-label="Featured products">
      <div className="container hero__grid">
        <motion.div
          className="hero__copy"
          key={`copy-${active.id}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        >
          <h1>
            {active.headline.split('\n').map((line, index) => (
              <span className="hero__title-line" key={`${active.id}-${index}`}>{line}</span>
            ))}
          </h1>
          <p className="hero__lead">{active.description}</p>
          <div className="hero__actions">
            <Link to={`/product/${active.productSlug}`} className="btn btn-primary">
              Discover {active.title} <ArrowUpRight size={18} />
            </Link>
            <Link to="/#categories" className="btn btn-ghost">
              Explore all gadgets <ArrowDown size={16} />
            </Link>
          </div>
        </motion.div>

        <div className="hero__visual-wrap">
          <motion.div
            className={`hero__visual hero__visual--${active.id}`}
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
          >
            {product ? <ProductImage product={product} sizes="(max-width: 899px) 90vw, 48vw" eager /> : null}
            <div className="hero__visual-caption">{active.title}</div>
          </motion.div>
          <div className="hero__controls" aria-label="Featured product controls">
            <button
              type="button"
              className="icon-btn icon-btn--bordered"
              aria-label="Previous featured product"
              onClick={() => moveToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--bordered"
              aria-label="Next featured product"
              onClick={() => moveToSlide(activeIndex + 1)}
              disabled={activeIndex === heroSlides.length - 1}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
