import { Link, useNavigate, useParams } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { categoryBySlug, productBySlug, products } from '../data/products'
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
  if (!product) return <main className="empty-page container"><h2>Product not found</h2><Link to="/shop" className="btn btn-primary">Browse products</Link></main>
  const category = categoryBySlug(product.category)
  const off = discountPercent(product.price, product.oldPrice)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  return <main className="page container">
    <nav className="crumbs" aria-label="Breadcrumb"><Link to="/shop">Shop</Link> / {category && <Link to={`/category/${category.slug}`}>{category.name}</Link>} / <span>{product.name}</span></nav>
    <p className="catalog-data-note" role="note">
      Catalogue prices and availability are sample data. Please confirm current details with EVER GADGET before ordering.
    </p>
    <div className="pdp">
      <ProductGallery product={product} />
      <div className="pdp__info">
        {product.brand !== 'Select' && <p className="eyebrow">{product.brand.toUpperCase()}</p>}<h1>{product.name}</h1>
        <div className="price-row price-row--lg"><strong>{formatBDT(product.price)}</strong>{product.oldPrice && <del>{formatBDT(product.oldPrice)}</del>}{off > 0 && <span className="off">-{off}%</span>}</div>
        <p className="pdp__desc">{product.description}</p>
        <div className="pdp__buy"><button type="button" className="btn btn-primary" onClick={() => addToCart(product)}><ShoppingBag size={17} /> Add to bag</button><button type="button" className="btn btn-ghost" onClick={() => { addToCart(product); navigate('/checkout') }}>Buy now</button><button type="button" className={`icon-btn icon-btn--bordered ${wished ? 'is-on' : ''}`} onClick={() => toggleWishlist(product.id)} aria-pressed={wished} aria-label="Toggle wishlist"><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button></div>
        <OrderContact product={product} />
        <h2 className="pdp__h">Specifications</h2><dl className="specs">{Object.entries(product.specs).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <EmiCalculator price={product.price} />
        <ProductAlert product={product} />
      </div>
    </div>
    <div className="pdp-sticky-buy"><div><strong>{product.name}</strong><span>{formatBDT(product.price)}</span></div><button type="button" className="btn btn-primary" onClick={() => addToCart(product)}><ShoppingBag size={16} /> Add to bag</button></div>
    {related.length > 0 && <section className="related"><h2 className="pdp__h">You may also like</h2><div className="grid">{related.map(p => <ProductCard key={p.id} product={p} />)}</div></section>}
  </main>
}
