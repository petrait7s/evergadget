import { useCallback, useEffect, useMemo, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react'
import { categories, products } from '../data/products'
import { canLoadImage, imgSrc } from '../lib/image'
import ProductImage from './ProductImage'
import CategoryIcon from './CategoryIcon'
import Reveal from './Reveal'
import WalletCategoryStack from './WalletCategoryStack'

type BrowserVariant = 'coverflow' | 'wallet'
const getBrowserVariant = (): BrowserVariant => 'coverflow'

export default function Categories() {
  if (getBrowserVariant() === 'wallet') return <WalletCategoryStack />

  return <CoverflowCategoryBrowser />
}

function CoverflowCategoryBrowser() {
  const reduceMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    containScroll: false,
    loop: true,
    duration: reduceMotion ? 0 : 28,
  })

  const selectedCategory = categories[selectedIndex] ?? categories[0]
  const topProducts = useMemo(() => products
    .filter(product => product.category === selectedCategory.slug)
    .slice(0, 3), [selectedCategory.slug])

  const syncSelection = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setExpanded(false)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    syncSelection()
    emblaApi.on('select', syncSelection)
    emblaApi.on('reInit', syncSelection)
    return () => {
      emblaApi.off('select', syncSelection)
      emblaApi.off('reInit', syncSelection)
    }
  }, [emblaApi, syncSelection])

  const move = (direction: number) => {
    if (direction < 0) emblaApi?.scrollPrev()
    else emblaApi?.scrollNext()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(1)
    } else if (event.key === 'Enter' && event.target === event.currentTarget) {
      event.preventDefault()
      setExpanded(value => !value)
    } else if (event.key === 'Escape' && expanded) {
      event.preventDefault()
      setExpanded(false)
    }
  }

  const total = String(categories.length).padStart(2, '0')

  return (
    <section className={`section category-browser ${reduceMotion ? 'category-browser--reduced' : ''}`} id="categories">
      <Reveal className="container section__head category-browser__head">
        <div>
          <h2>Explore your<br /><span>kind of tech.</span></h2>
          <p className="category-browser__intro">A collection for every way you create, connect and play.</p>
        </div>
        <div className="category-browser__controls">
          <span className="category-browser__count" aria-live="polite">
            {String(selectedIndex + 1).padStart(2, '0')} <i /> {total}
          </span>
          <button type="button" onClick={() => move(-1)} aria-label="Previous category"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next category"><ArrowRight size={18} /></button>
        </div>
      </Reveal>

      <div
        className="category-cover"
        role="region"
        aria-roledescription="carousel"
        aria-label="Explore product categories"
        onKeyDown={handleKeyDown}
      >
        <div className="category-cover__viewport" ref={viewportRef} tabIndex={0}>
          <div className="category-cover__container">
            {categories.map((category, index) => {
              const offset = (index - selectedIndex + categories.length) % categories.length
              const position = offset === 0 ? 'active' : offset === 1 ? 'next' : offset === categories.length - 1 ? 'previous' : offset < categories.length / 2 ? 'far-right' : 'far-left'
              const isActive = offset === 0
              const categoryProducts = products
                .filter(product => product.category === category.slug)
                .slice(0, 3)

              return (
                <div
                  className={`category-cover__slide category-cover__slide--${position}`}
                  key={category.slug}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${categories.length}: ${category.name}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <article className="category-cover__card">
                    <motion.div
                      className="category-cover__visual"
                      layoutId={`category-cover-${category.slug}`}
                      transition={{ duration: reduceMotion ? 0.01 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {canLoadImage(category.image) ? (
                        <img src={imgSrc(category.image, 900)} alt="" width={900} height={1100} loading="lazy" decoding="async" />
                      ) : (
                        <span className="category-cover__art product-art">
                          <CategoryIcon name={category.icon} size={76} />
                        </span>
                      )}
                      <span className="category-cover__shade" aria-hidden="true" />
                    </motion.div>

                    <div className="category-cover__caption">
                      <h3>{category.name}</h3>
                      <p>{category.tagline}</p>
                    </div>

                    <button
                      type="button"
                      className="category-cover__expand"
                      aria-expanded={isActive && expanded}
                      aria-controls={isActive && expanded ? `category-sleeve-${category.slug}` : undefined}
                      aria-label={`${isActive && expanded ? 'Close' : 'Open'} ${category.name} collection`}
                      onClick={() => {
                        if (!isActive) {
                          emblaApi?.scrollTo(index)
                          setExpanded(false)
                          return
                        }
                        setExpanded(value => !value)
                      }}
                    >
                      {isActive && expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && expanded && (
                        <motion.div
                          id={`category-sleeve-${category.slug}`}
                          className="category-cover__sleeve"
                          initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0, rotateX: -68, y: -14 }}
                          animate={{ height: 'auto', opacity: 1, rotateX: 0, y: 0 }}
                          exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0, rotateX: -45, y: -8 }}
                          transition={{ duration: reduceMotion ? 0.01 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="category-cover__sleeve-products">
                            {categoryProducts.map(product => (
                              <Link key={product.id} to={`/product/${product.slug}`} className="category-cover__sleeve-product">
                                <span>{product.name}</span>
                                <ArrowUpRight size={14} />
                              </Link>
                            ))}
                            {!categoryProducts.length && <p>New products are being curated for this collection.</p>}
                          </div>
                          <Link
                            to={`/category/${category.slug}`}
                            className="category-cover__explore"
                            onClick={() => setExpanded(false)}
                          >
                            Explore collection <ArrowUpRight size={15} />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </div>
              )
            })}
          </div>
        </div>
        <p className="category-cover__hint container"><span /> DRAG OR SWIPE · USE ARROW KEYS <ArrowRight size={13} /></p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selectedCategory.slug}
            className="category-active container"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.24 }}
          >
            <div className="category-active__copy">
              <p className="eyebrow"><span className="eyebrow__line" /> SELECTED COLLECTION</p>
              <h3>{selectedCategory.name}</h3>
              <p>{selectedCategory.tagline}</p>
              <Link to={`/category/${selectedCategory.slug}`} className="text-link">
                Explore category <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="category-mini-strip" aria-label={`Products in ${selectedCategory.name}`}>
              {topProducts.map(product => (
                <Link to={`/product/${product.slug}`} className="category-mini-product" key={product.id}>
                  <span className="category-mini-product__image">
                    <ProductImage product={product} sizes="76px" />
                  </span>
                  <span className="category-mini-product__meta">
                    <strong>{product.name}</strong>
                  </span>
                </Link>
              ))}
              {!topProducts.length && <p className="category-mini-strip__empty">Products for this collection are coming soon.</p>}
            </div>
          </motion.div>
      </AnimatePresence>
    </section>
  )
}
