import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { ArrowLeft, GitCompareArrows, X } from 'lucide-react'
import { products, categoryBySlug } from '../data/products'
import { typeBySlug, groupBySlug } from '../data/taxonomy'
import type { Product } from '../types'
import { useStore } from '../store/useStore'
import { formatBDT } from '../lib/format'
import ProductImage from '../components/ProductImage'

export default function Compare() {
  const ids = useStore(state => state.compareIds)
  const toggle = useStore(state => state.toggleCompare)
  const selected = ids.map(id => products.find(product => product.id === id)).filter((product): product is (typeof products)[number] => Boolean(product))
  const rows: Array<[string, (product: Product) => string]> = [
    ['Price', product => formatBDT(product.price)],
    ['Brand', product => product.brand === 'Select' ? 'Not specified' : product.brand],
    ['Category', product => categoryBySlug(product.category)?.name ?? product.category],
    ['Group', product => groupBySlug(product.group)?.name ?? product.group],
    ['Product type', product => typeBySlug(product.type)?.name ?? product.type],
    ...Array.from(new Set<string>(selected.flatMap(product => Object.keys(product.specs)))).map(key => [key, (product: Product) => product.specs[key] ?? '—'] as [string, (product: Product) => string]),
  ]
  const sameType = selected.length < 2 || selected.every(product => product.type === selected[0].type)
  return <main className="page container compare-page">
    <header className="page-head"><p className="eyebrow"><span className="eyebrow__line" /> SIDE BY SIDE</p><h1>Compare <span>gadgets.</span></h1><p>Compare up to three products using the available catalogue information. Prices and specifications are sample data; confirm details with the store.</p></header>
    {selected.length < 2 ? <div className="empty-state"><GitCompareArrows size={28} /><h2>Add at least two products</h2><p>Use Compare from a product detail page or quick view. You can compare up to three items.</p><Link to="/shop" className="btn btn-primary">Browse products</Link></div> : <>
      {!sameType && <p className="catalog-data-note" role="note">These products belong to different product types. Some specifications may not be directly comparable.</p>}
      <div className="compare-products" style={{ '--compare-count': selected.length } as CSSProperties & { '--compare-count': number }}>
        {selected.map(product => <article key={product.id} className="compare-product"><button type="button" className="compare-product__remove" onClick={() => toggle(product.id)} aria-label={`Remove ${product.name} from comparison`}><X size={16} /></button><Link to={`/product/${product.slug}`}><ProductImage product={product} sizes="180px" /><h3>{product.name}</h3></Link></article>)}
      </div>
      <div className="compare-table" style={{ '--compare-count': selected.length } as CSSProperties & { '--compare-count': number }} role="table" aria-label="Product comparison">
        {rows.map(([label, value]) => <div className="compare-table__row" role="row" key={label}><strong role="rowheader">{label}</strong>{selected.map(product => <span role="cell" key={product.id}>{value(product)}</span>)}</div>)}
      </div>
    </>}
    <Link to="/shop" className="text-link"><ArrowLeft size={15} /> Continue shopping</Link>
  </main>
}
