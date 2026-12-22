import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MessageCircle, Phone, MapPin, Truck } from 'lucide-react'
import { products, productById } from '../data/products'
import { useStore } from '../store/useStore'
import ProductCard from './ProductCard'
import type { Product } from '../types'
import business from '../data/business.json'

const budgets = [
  { label: 'Under ৳1,000', max: 1000 },
  { label: 'Under ৳5,000', max: 5000 },
  { label: 'Under ৳20,000', max: 20000 },
]
export default function HomeMore() {
  const recentlyViewed = useStore(state => state.recentlyViewed)
  const recentProducts = recentlyViewed.map(id => productById(id)).filter((product): product is Product => Boolean(product))
  const deals = products.filter(product => Boolean(product.oldPrice && product.oldPrice > product.price))
  return <>
    <section className="section budget-shortcuts">
      <div className="container section__head"><div><h2>Shop by budget</h2><p>Find options within a price range.</p></div></div>
      <div className="container budget-shortcuts__grid">
        {budgets.map(item => (
          <Link key={item.max} to={`/shop?max=${item.max}`} className="budget-shortcut">
            <span className="budget-shortcut__label">SHOP WITHIN</span>
            <strong>{item.label}</strong>
            <span className="budget-shortcut__action">Explore products <ArrowUpRight size={16}/></span>
          </Link>
        ))}
      </div>
    </section>
    {deals.length > 0 && <section className="section deals-section">
      <div className="container section__head"><div><h2>Current price reductions</h2><p>Items with a previous price in the sample catalogue.</p></div><Link to="/shop?deals=1" className="text-link">View all <ArrowRight size={15}/></Link></div>
      <div className="container grid">{deals.slice(0, 4).map(product => <ProductCard key={product.id} product={product}/>)}</div>
    </section>}
    {recentProducts.length > 0 && <section className="section recently-viewed">
      <div className="container section__head"><div><h2>Recently viewed</h2><p>Products you opened on this device.</p></div></div>
      <div className="container grid">{recentProducts.slice(0, 4).map(product => <ProductCard key={product.id} product={product}/>)}</div>
    </section>}
    <section className="section trust-strip">
      <div className="container trust-strip__inner">
        <div className="trust-strip__item"><span className="trust-strip__icon"><Truck size={19}/></span><span className="trust-strip__copy"><strong>{business.service} offered</strong><small>Confirm availability and charges with the store.</small></span></div>
        <a className="trust-strip__item" href={business.whatsappUrl} target="_blank" rel="noopener noreferrer"><span className="trust-strip__icon"><MessageCircle size={19}/></span><span className="trust-strip__copy"><strong>WhatsApp</strong><small>{business.whatsappDisplay}</small></span></a>
        <a className="trust-strip__item" href={`tel:${business.mobileTel}`}><span className="trust-strip__icon"><Phone size={19}/></span><span className="trust-strip__copy"><strong>Call EVER GADGET</strong><small>{business.mobileDisplay}</small></span></a>
        <a className="trust-strip__item" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address.display)}`} target="_blank" rel="noopener noreferrer"><span className="trust-strip__icon"><MapPin size={19}/></span><span className="trust-strip__copy"><strong>Visit the store</strong><small>{business.address.display}</small></span></a>
      </div>
    </section>
  </>
}
