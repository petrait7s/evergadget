import { useMemo, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { motion } from 'framer-motion'
import CategoryIcon from '../components/CategoryIcon'
import { canLoadImage, imgSrc } from '../lib/image'
import { categories, categoryBySlug, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { useStore } from '../store/useStore'
import BottomSheet from '../components/BottomSheet'

/** One component for /shop, /category/:slug and /search. */
export default function Catalog() {
  const { slug = '' } = useParams()
  const { pathname } = useLocation()
  const isSearch = pathname === '/search'
  const search = useStore(s => s.search)
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const category = slug ? categoryBySlug(slug) : undefined
  const query = search.trim().toLowerCase()

  const list = useMemo(() => {
    const filtered = products.filter(p =>
      (!category || p.category === category.slug) &&
      (!isSearch || !query || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query)))
    return [...filtered].sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0)
  }, [category, isSearch, query, sort])

  if (slug && !category) {
    return <main className="empty-page container"><h2>Category not found</h2><Link to="/shop" className="btn btn-primary">Browse all products</Link></main>
  }

  const title = isSearch ? <>Search <span>results.</span></> : category ? <>{category.name}<span>.</span></> : <>Explore the <span>universe.</span></>
  const intro = isSearch ? (query ? `Showing results for “${search}”` : 'Type in the search bar to find products.') : category ? category.tagline : 'Find the technology that moves you.'

  return (
    <main className="page container">
      <header className={`page-head ${category ? 'page-head--category' : ''}`}>
        {category && (
          <motion.div layoutId={`category-cover-${category.slug}`} className="catalog-category-cover">
            {canLoadImage(category.image)
              ? <img src={imgSrc(category.image, 480)} alt="" width={480} height={480} />
              : <CategoryIcon name={category.icon} size={48} />}
          </motion.div>
        )}
        <p className="eyebrow"><span className="eyebrow__line" /> {isSearch ? 'SEARCH' : category ? 'COLLECTION' : 'THE COLLECTION'}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>

      <p className="catalog-data-note" role="note">
        Catalogue prices and availability are sample data. Please confirm current details with EVER GADGET before ordering.
      </p>

      <div className="toolbar">
        <div className="toolbar__desktop-controls">
          <div className="chips chips--scroll" aria-label="Filter by category">
            <Link to="/shop" className={!category && !isSearch ? 'is-active' : ''}>All</Link>
            {categories.map(c => (
              <Link key={c.slug} to={`/category/${c.slug}`} className={category?.slug === c.slug ? 'is-active' : ''}>{c.name}</Link>
            ))}
          </div>
          <label className="select">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
            </select>
          </label>
        </div>
        <button type="button" className="toolbar__filter-trigger" onClick={() => setFiltersOpen(true)}>
          <SlidersHorizontal size={16} /> Filter & sort
        </button>
      </div>

      <BottomSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filter & sort" className="catalog-filter-sheet">
        <div className="filter-sheet__section">
          <h3>Category</h3>
          <div className="filter-sheet__categories">
            <Link to="/shop" onClick={() => setFiltersOpen(false)} className={!category && !isSearch ? 'is-active' : ''}>All products</Link>
            {categories.map(c => (
              <Link key={c.slug} to={`/category/${c.slug}`} onClick={() => setFiltersOpen(false)} className={category?.slug === c.slug ? 'is-active' : ''}>{c.name}</Link>
            ))}
          </div>
        </div>
        <div className="filter-sheet__section">
          <h3>Sort by</h3>
          <label className="select filter-sheet__sort">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
            </select>
          </label>
        </div>
        <button type="button" className="btn btn-primary filter-sheet__done" onClick={() => setFiltersOpen(false)}>Show {list.length} products</button>
      </BottomSheet>

      {list.length ? (
        <div className="grid">{list.map((p, i) => <Reveal fill key={p.id} delay={(i % 4) * 60}><ProductCard product={p} /></Reveal>)}</div>
      ) : (
        <div className="empty-state">No products found. Try another search or category.</div>
      )}
    </main>
  )
}
