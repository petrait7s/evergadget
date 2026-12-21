import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories, products } from '../data/products'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

const tabs = [{ slug: 'all', name: 'All' }, ...categories.slice(0, 5).map(c => ({ slug: c.slug, name: c.name }))]

export default function Featured() {
  const [active, setActive] = useState('all')
  const rail = useRef<HTMLDivElement>(null)
  const list = useMemo(
    () => products.filter(p => active === 'all' || p.category === active).slice(0, 10),
    [active],
  )
  const move = (dir: number) => rail.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })

  return (
    <section className="section" id="featured">
      <Reveal className="container section__head">
        <div>
          <h2>Featured products</h2>
        </div>
        <Link to="/shop" className="text-link">VIEW THE COLLECTION <ArrowUpRight size={16} /></Link>
      </Reveal>

      <p className="container catalog-data-note" role="note">
        Product prices and availability are sample catalogue data. Confirm current details with EVER GADGET before ordering.
      </p>

      <div className="container featured__tabs">
        <div className="chips" role="tablist" aria-label="Featured categories">
          {tabs.map(t => (
            <button
              type="button"
              role="tab"
              aria-selected={active === t.slug}
              key={t.slug}
              className={active === t.slug ? 'is-active' : ''}
              onClick={() => setActive(t.slug)}
            >{t.name}</button>
          ))}
        </div>
        <div className="rail-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous products"><ArrowLeft size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next products"><ArrowRight size={18} /></button>
        </div>
      </div>

      <div className="rail rail--products" ref={rail} tabIndex={0} aria-label="Featured products">
        {list.map((p, i) => <Reveal fill className="rail__item" key={p.id} delay={Math.min(i, 5) * 70}><ProductCard product={p} /></Reveal>)}
      </div>
    </section>
  )
}
