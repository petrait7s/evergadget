import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, WalletCards } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { categories, products } from '../data/products'
import CategoryIcon from './CategoryIcon'

/** P5-05 backup presentation: wallet-style layered category cards. */
export default function WalletCategoryStack() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const activeCategory = categories[activeIndex]
  const visibleCards = [0, 1, 2].map(depth => ({
    depth,
    category: categories[(activeIndex + depth) % categories.length],
  }))
  const count = products.filter(product => product.category === activeCategory.slug).length

  const move = (direction: number) => {
    setActiveIndex(current => (current + direction + categories.length) % categories.length)
  }
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
  }

  return (
    <section className="section wallet-category" id="categories" aria-label="Product categories">
      <div className="container section__head">
        <div>
          <p className="eyebrow"><span className="eyebrow__line" /> CURATED FOR THE CURIOUS</p>
          <h2>Explore your<br /><span>kind of tech.</span></h2>
        </div>
        <WalletCards size={28} aria-hidden="true" />
      </div>
      <div className="wallet-category__layout container">
        <div
          className={`wallet-category__deck ${reduceMotion ? 'is-reduced' : ''}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Wallet-style category stack"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          {visibleCards.slice().reverse().map(({ category, depth }) => (
            <motion.article
              key={`${category.slug}-${depth}`}
              className={`wallet-category__card wallet-category__card--${depth}`}
              initial={false}
              animate={{
                y: depth * 18,
                scale: 1 - depth * 0.055,
                rotate: reduceMotion ? 0 : (depth - 1) * 2.5,
              }}
              transition={{ duration: reduceMotion ? 0.01 : 0.32 }}
              aria-hidden={depth !== 0}
            >
              <span className="wallet-category__number">{String((activeIndex + depth) % categories.length + 1).padStart(2, '0')}</span>
              <CategoryIcon name={category.icon} size={54} />
              <span className="wallet-category__name">{category.name}</span>
              <span className="wallet-category__tagline">{category.tagline}</span>
            </motion.article>
          ))}
        </div>
        <div className="wallet-category__details">
          <p className="eyebrow">WALLET COLLECTION · {String(activeIndex + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}</p>
          <h3>{activeCategory.name}</h3>
          <p>{activeCategory.tagline}</p>
          <span className="wallet-category__count">{count} curated products</span>
          <Link to={`/category/${activeCategory.slug}`} className="btn btn-primary">Explore collection <ArrowUpRight size={16} /></Link>
          <div className="wallet-category__controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous category"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next category"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
