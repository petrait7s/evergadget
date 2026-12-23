import { Link, useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Heart, ShoppingBag, GitCompareArrows, Share2 } from 'lucide-react'
import { categoryBySlug, productBySlug, products, productsForType } from '../data/products'
import { groupBySlug, typeBySlug } from '../data/taxonomy'
import { useStore } from '../store/useStore'
import { discountPercent, formatBDT } from '../lib/format'
import ProductCard from '../components/ProductCard'
import ProductGallery from '../components/ProductGallery'
import { EmiCalculator, OrderContact, ProductAlert } from '../components/ProductEngagement'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const product = productBySlug(slug)
  const addToCart = useStore(s => s.addToCart)
  const toggleWishlist = useStore(s => s.toggleWishlist)
  const wished = useStore(s => (product ? s.wishlist.includes(product.id) : false))
  const addRecentlyViewed = useStore(s => s.addRecentlyViewed)
  const toggleCompare = useStore(s => s.toggleCompare)
  const compared = useStore(s => product ? s.compareIds.includes(product.id) : false)
  const [shareMessage, setShareMessage] = useState('')
  useEffect(() => { if (product) addRecentlyViewed(product.id) }, [product?.id, addRecentlyViewed])
  if (!product) return <main className="empty-page container"><h2>Product not found</h2><Link to="/shop" className="btn btn-primary">Browse products</Link></main>
  const category = categoryBySlug(product.category)
  const off = discountPercent(product.price, product.oldPrice)
  const group = groupBySlug(product.group)
  const type = typeBySlug(product.type)
  const shareProduct = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: product.name, text: `View ${product.name} at EVER GADGET`, url })
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(url); setShareMessage('Product link copied') }
      else setShareMessage('Copy this page URL to share the product')
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') setShareMessage('Unable to share this link right now')
    }
  }
  const accessoryTypeMap: Record<string, string[]> = {
    smartphones: ['phone-cases-covers', 'screen-protectors', 'chargers-adapters', 'data-cables'],
    tablets: ['phone-cases-covers', 'screen-protectors', 'chargers-adapters', 'data-cables'],
    laptops: ['laptop-stands', 'laptop-bags', 'cooling-pads'],
  }
  const accessoryTypes = (accessoryTypeMap[product.type] ?? []).filter(typeSlug => productsForType(typeSlug).length > 0)
  const related = [...products.filter(p => p.type === product.type && p.id !== product.id),
    ...products.filter(p => p.group === product.group && p.type !== product.type && p.id !== product.id),
    ...products.filter(p => p.category === product.category && p.group !== product.group && p.id !== product.id),
  ].filter((item, index, all) => all.findIndex(other => other.id === item.id) === index).slice(0, 4)
  return <main className="page page--product container">
    <nav className="crumbs" aria-label="Breadcrumb"><Link to="/shop">Shop</Link> / {category && <Link to={`/category/${category.slug}`}>{category.name}</Link>} {group && <>/ <Link to={`/category/${product.category}?group=${group.slug}`}>{group.name}</Link></>} {type && <>/ <span>{type.name}</span></>} / <span>{product.name}</span></nav>
    <p className="catalog-data-note" role="note">
      Product details, specifications, prices and availability are sample data. Please confirm current details with EVER GADGET before ordering.
    </p>
    <div className="pdp">
      <ProductGallery product={product} />
      <div className="pdp__info">
        {product.brand !== 'Select' && <p className="eyebrow">{product.brand.toUpperCase()}</p>}<h1>{product.name}</h1>
        <div className="price-row price-row--lg"><strong>{formatBDT(product.price)}</strong>{product.oldPrice && <del>{formatBDT(product.oldPrice)}</del>}{off > 0 && <span className="off">-{off}%</span>}</div>
        <p className="pdp__desc">{product.description}</p>
        <div className="pdp__buy"><button type="button" className="btn btn-primary" onClick={() => addToCart(product)}><ShoppingBag size={17} /> Add to cart</button><button type="button" className="btn btn-ghost" onClick={() => { addToCart(product); navigate('/checkout') }}>Buy now</button><button type="button" className={`icon-btn icon-btn--bordered ${wished ? 'is-on' : ''}`} onClick={() => toggleWishlist(product.id)} aria-pressed={wished} aria-label="Toggle wishlist"><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button><button type="button" className={`icon-btn icon-btn--bordered ${compared ? 'is-on' : ''}`} onClick={() => toggleCompare(product.id)} aria-pressed={compared} aria-label={compared ? 'Remove from comparison' : 'Add to comparison'}><GitCompareArrows size={17}/></button><button type="button" className="icon-btn icon-btn--bordered" onClick={shareProduct} aria-label="Share product"><Share2 size={17}/></button></div>
        {shareMessage && <p className="form-note" role="status">{shareMessage}</p>}
        {accessoryTypes.length > 0 && <section className="pdp-accessories">
          <h2 className="pdp__h">Related accessories</h2>
          <div>{accessoryTypes.map(typeSlug => {
            const accessoryType = typeBySlug(typeSlug)
            return accessoryType ? <Link key={typeSlug} to={`/category/${accessoryType.categorySlug}?type=${typeSlug}`}>{accessoryType.name}</Link> : null
          })}</div>
          <p className="form-note">These are related catalogue categories, not a confirmation of device compatibility. Please check fit and compatibility with the store.</p>
        </section>}
        <OrderContact product={product} />
        <h2 className="pdp__h">Specifications</h2><dl className="specs">{Object.entries(product.specs).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <EmiCalculator price={product.price} />
        <ProductAlert product={product} />
      </div>
    </div>
    <div className="pdp-sticky-buy"><div><strong>{product.name}</strong><span>{formatBDT(product.price)}</span></div><button type="button" className="btn btn-primary" onClick={() => addToCart(product)}><ShoppingBag size={16} /> Add to cart</button></div>
    {related.length > 0 && <section className="related"><h2 className="pdp__h">You may also like</h2><div className="grid">{related.map(p => <ProductCard key={p.id} product={p} />)}</div></section>}
  </main>
}
