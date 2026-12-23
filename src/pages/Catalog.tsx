import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { motion } from 'framer-motion'
import CategoryIcon from '../components/CategoryIcon'
import { canLoadImage, imgSrc } from '../lib/image'
import { products, productsForCategory } from '../data/products'
import { taxonomy, findCategory, findGroup, findType } from '../data/taxonomy'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import BottomSheet from '../components/BottomSheet'
import { formatBDT } from '../lib/format'
import business from '../data/business.json'

const money = (value: string | null) => value && Number.isFinite(Number(value)) ? Number(value) : undefined
export default function Catalog() {
  const { slug = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const category = slug ? findCategory(slug) : undefined
  const categoryProduct = category ? productsForCategory(category.slug)[0] : undefined
  const selectedGroup = params.get('group') ?? ''
  const selectedType = params.get('type') ?? ''
  const selectedBrand = params.get('brand') ?? ''
  const minPrice = money(params.get('min'))
  const maxPrice = money(params.get('max'))
  const dealsOnly = params.get('deals') === '1'
  const sort = params.get('sort') ?? 'featured'
  const categoryProducts = category ? productsForCategory(category.slug) : products
  const brands = Array.from(new Set(categoryProducts.map(product => product.brand).filter(brand => brand !== 'Select'))).sort()
  const countForGroup = (groupSlug: string) => categoryProducts.filter(product => product.group === groupSlug).length
  const countForType = (typeSlug: string) => categoryProducts.filter(product => product.type === typeSlug || product.secondaryTypes?.includes(typeSlug)).length
  const countForBrand = (brand: string) => categoryProducts.filter(product => product.brand === brand).length
  const dealsCount = categoryProducts.filter(product => Boolean(product.oldPrice && product.oldPrice > product.price)).length
  const availableGroups = (category ? category.groups : taxonomy.flatMap(item => item.groups)).filter(group => products.some(product => product.group === group.slug))
  const availableTypes = (category ? category.groups : taxonomy.flatMap(item => item.groups)).flatMap(group => group.types).filter(type => products.some(product => product.type === type.slug || product.secondaryTypes?.includes(type.slug)))
  const filtered = useMemo(() => products.filter(product =>
    (!category || product.category === category.slug) &&
    (!selectedGroup || product.group === selectedGroup) &&
    (!selectedType || product.type === selectedType || product.secondaryTypes?.includes(selectedType)) &&
    (!selectedBrand || product.brand === selectedBrand) &&
    (minPrice === undefined || product.price >= minPrice) &&
    (maxPrice === undefined || product.price <= maxPrice) &&
    (!dealsOnly || Boolean(product.oldPrice && product.oldPrice > product.price))
  ), [category, selectedGroup, selectedType, selectedBrand, minPrice, maxPrice, dealsOnly])
  const list = useMemo(() => {
    const sorted = [...filtered]
    if (sort === 'low') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'high') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'discount') sorted.sort((a, b) => (b.oldPrice ?? 0) - b.price - ((a.oldPrice ?? 0) - a.price))
    else if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name))
    return sorted
  }, [filtered, sort])

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next)
  }
  const clearFilters = () => setParams({})
  const activeGroup = selectedGroup ? findGroup(selectedGroup) : undefined
  const activeType = selectedType ? findType(selectedType) : undefined
  const activeFilters = [
    selectedGroup ? { key: 'group', label: activeGroup?.name ?? selectedGroup } : null,
    selectedType ? { key: 'type', label: activeType?.name ?? selectedType } : null,
    selectedBrand ? { key: 'brand', label: selectedBrand } : null,
    minPrice !== undefined ? { key: 'min', label: `From ${formatBDT(minPrice)}` } : null,
    maxPrice !== undefined ? { key: 'max', label: `To ${formatBDT(maxPrice)}` } : null,
    dealsOnly ? { key: 'deals', label: 'Discounted only' } : null,
  ].filter((item): item is { key: string; label: string } => Boolean(item))
  const title = category?.name ?? 'All products'
  const groupChips = category ? availableGroups : taxonomy.flatMap(item => item.groups).filter(group => products.some(product => product.group === group.slug))

  if (slug && !category) return <main className="empty-page container"><h2>Category not found</h2><Link to="/categories" className="btn btn-primary">Browse categories</Link></main>
  if (category && productsForCategory(category.slug).length === 0) return <main className="page container categories-browser__coming">
    <CategoryIcon name={category.icon} size={38}/><h1>{category.name}</h1><h2>Coming soon</h2><p>{category.tagline} This category is planned for the catalogue; contact the store to ask about availability.</p>
    <a className="btn btn-primary" href={`${business.whatsappUrl}?text=${encodeURIComponent(`Hello EVER GADGET, I would like to enquire about ${category.name}.`)}`} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
  </main>

  return <main className="page container catalog-page">
    <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/categories">Categories</Link>{category && <> / <span>{category.name}</span></>}</nav>
    <header className="page-head page-head--catalog">
      {category && <motion.div layoutId={`category-cover-${category.slug}`} className="catalog-category-cover">{categoryProduct && canLoadImage(categoryProduct.image) ? <img src={imgSrc(categoryProduct.image, 480)} alt="" width={480} height={480}/> : <CategoryIcon name={category.icon} size={42}/>}</motion.div>}
      <div><h1>{title}<span>.</span></h1><p>{category?.tagline ?? 'Browse the complete EVER GADGET catalogue.'}</p></div>
    </header>
    <p className="catalog-data-note" role="note">Catalogue prices and availability are sample data. Confirm current details with EVER GADGET before ordering.</p>
    {category && <div className="catalog-group-chips" aria-label="Filter by product group"><Link to={`/category/${category.slug}`} className={!selectedGroup && !selectedType ? 'is-active' : ''}>All groups</Link>{groupChips.map(group => <button type="button" key={group.slug} className={selectedGroup === group.slug ? 'is-active' : ''} onClick={() => { const next = new URLSearchParams(params); next.set('group', group.slug); next.delete('type'); setParams(next) }}>{group.name}</button>)}</div>}
    <div className="catalog-toolbar-mobile">
      <button type="button" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16}/> Filter{activeFilters.length > 0 && <span>{activeFilters.length}</span>}</button>
      <button type="button" onClick={() => setFiltersOpen(true)}>Sort: {sort === 'low' ? 'Price low–high' : sort === 'high' ? 'Price high–low' : sort === 'discount' ? 'Discount' : sort === 'name' ? 'Name' : 'Featured'}</button>
    </div>
    <div className="catalog-layout">
      <aside className="catalog-filter-sidebar" aria-label="Product filters">
        <div className="catalog-filter-sidebar__heading"><h2>Filters</h2><button type="button" onClick={clearFilters}>Clear all</button></div>
        <label>Product group<select value={selectedGroup} onChange={event => update('group', event.target.value)}><option value="">All groups</option>{availableGroups.map(group => <option key={group.slug} value={group.slug}>{group.name} ({countForGroup(group.slug)})</option>)}</select></label>
        <label>Product type<select value={selectedType} onChange={event => update('type', event.target.value)}><option value="">All types</option>{availableTypes.filter(type => !selectedGroup || findType(type.slug)?.groupSlug === selectedGroup).map(type => <option key={type.slug} value={type.slug}>{type.name} ({countForType(type.slug)})</option>)}</select></label>
        <label>Brand<select value={selectedBrand} onChange={event => update('brand', event.target.value)}><option value="">All brands</option>{brands.map(brand => <option key={brand} value={brand}>{brand} ({countForBrand(brand)})</option>)}</select></label>
        <fieldset><legend>Price range (BDT)</legend><input type="number" min="0" placeholder="Minimum" value={params.get('min') ?? ''} onChange={event => update('min', event.target.value)} aria-label="Minimum price"/><input type="number" min="0" placeholder="Maximum" value={params.get('max') ?? ''} onChange={event => update('max', event.target.value)} aria-label="Maximum price"/></fieldset>
        <label className="catalog-filter-check"><input type="checkbox" checked={dealsOnly} onChange={event => update('deals', event.target.checked ? '1' : '')}/> Discounted products only ({dealsCount})</label>
      </aside>
      <section className="catalog-results">
        <div className="catalog-results__toolbar"><p aria-live="polite"><strong>{list.length}</strong> products</p><label>Sort by<select value={sort} onChange={event => update('sort', event.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="discount">Biggest discount</option><option value="name">Name</option></select></label></div>
        {activeFilters.length > 0 && <div className="catalog-active-filters" aria-label="Active filters">{activeFilters.map(item => <button type="button" key={item.key} onClick={() => update(item.key, '')}>{item.label}<X size={13}/></button>)}<button type="button" onClick={clearFilters}>Clear all</button></div>}
        {list.length ? <div className="grid">{list.map((product, index) => <Reveal fill key={product.id} delay={(index % 4) * 45}><ProductCard product={product}/></Reveal>)}</div> : <div className="empty-state"><h2>No products match these filters.</h2><p>Try removing a filter or exploring another group.</p><button type="button" className="btn btn-primary" onClick={clearFilters}>Clear filters</button></div>}
      </section>
    </div>
    <BottomSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filter and sort" className="catalog-filter-sheet">
      <div className="filter-sheet__section">
        <label>Product group<select value={selectedGroup} onChange={event => update('group', event.target.value)}><option value="">All groups</option>{availableGroups.map(group => <option key={group.slug} value={group.slug}>{group.name} ({countForGroup(group.slug)})</option>)}</select></label>
        <label>Product type<select value={selectedType} onChange={event => update('type', event.target.value)}><option value="">All types</option>{availableTypes.filter(type => !selectedGroup || findType(type.slug)?.groupSlug === selectedGroup).map(type => <option key={type.slug} value={type.slug}>{type.name} ({countForType(type.slug)})</option>)}</select></label>
        <label>Brand<select value={selectedBrand} onChange={event => update('brand', event.target.value)}><option value="">All brands</option>{brands.map(brand => <option key={brand} value={brand}>{brand} ({countForBrand(brand)})</option>)}</select></label>
        <div className="catalog-filter-sheet__prices"><label>Minimum BDT<input type="number" min="0" value={params.get('min') ?? ''} onChange={event => update('min', event.target.value)} /></label><label>Maximum BDT<input type="number" min="0" value={params.get('max') ?? ''} onChange={event => update('max', event.target.value)} /></label></div>
        <label className="catalog-filter-check"><input type="checkbox" checked={dealsOnly} onChange={event => update('deals', event.target.checked ? '1' : '')}/> Discounted products only ({dealsCount})</label>
      </div>
      <div className="filter-sheet__section"><label>Sort by<select value={sort} onChange={event => update('sort', event.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="discount">Biggest discount</option><option value="name">Name</option></select></label></div>
      <button type="button" className="btn btn-primary filter-sheet__done" onClick={() => setFiltersOpen(false)}>Show {list.length} products</button>
    </BottomSheet>
  </main>
}
