import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCartTotal, useStore } from '../store/useStore'
import { formatBDT } from '../lib/format'
import ProductImage from '../components/ProductImage'
import BottomSheet from '../components/BottomSheet'
import { deliveryCharge, districts } from '../data/districts'
import business from '../data/business.json'

export default function Cart() {
  const cart = useStore(s => s.cart)
  const updateQuantity = useStore(s => s.updateQuantity)
  const removeFromCart = useStore(s => s.removeFromCart)
  const district = useStore(s => s.selectedDistrict)
  const setDistrict = useStore(s => s.setSelectedDistrict)
  const total = useCartTotal()
  const navigate = useNavigate()
  const delivery = deliveryCharge(district)
  const orderMessage = [
    'Hello EVER GADGET, I would like to send a product order enquiry (not a confirmed order).',
    ...cart.map(({ product, quantity }) => `${product.name} × ${quantity}: ${window.location.origin}/product/${product.slug}`),
    `Sample subtotal: ${formatBDT(total)}`,
    `District: ${district || 'Not selected'}`,
    'Please confirm current price, availability and delivery charges.',
  ].join('\n')
  const whatsappOrderUrl = `${business.whatsappUrl}?text=${encodeURIComponent(orderMessage)}`
  const closeCart = () => {
    const historyIndex = window.history.state?.idx
    if (typeof historyIndex === 'number' && historyIndex > 0) navigate(-1)
    else navigate('/')
  }
  return <BottomSheet open onClose={closeCart} title="Your selection" pageMode className="cart-route-sheet">
    <main className="page container"><header className="page-head cart-page-head"><h1>Shopping <span>bag.</span></h1><p>Catalogue prices and delivery estimates are sample data. Confirm current details with EVER GADGET before ordering.</p></header>
      {cart.length ? <div className="cart"><ul className="cart__items">{cart.map(({ product, quantity }) => <li className="cart-item" key={product.id}><Link to={`/product/${product.slug}`} className="cart-item__img"><ProductImage product={product} sizes="120px" /></Link><div className="cart-item__info">{product.brand !== 'Select' && <span>{product.brand}</span>}<h3><Link to={`/product/${product.slug}`}>{product.name}</Link></h3><strong>{formatBDT(product.price)}</strong><div className="qty"><button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(product.id, quantity - 1)}><Minus size={14} /></button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(product.id, quantity + 1)}><Plus size={14} /></button></div></div><button type="button" className="icon-btn" aria-label={`Remove ${product.name}`} onClick={() => removeFromCart(product.id)}><Trash2 size={18} /></button></li>)}</ul>
        <aside className="summary"><h3>Order summary</h3><div><span>Subtotal</span><strong>{formatBDT(total)}</strong></div><label className="cart-delivery"><span>Demo delivery estimate by district</span><select value={district} onChange={event => setDistrict(event.target.value)}><option value="">Choose district</option>{districts.map(item => <option key={item}>{item}</option>)}</select></label><div><span>Demo delivery estimate</span><strong>{district ? formatBDT(delivery) : 'Choose district'}</strong></div><div className="summary__total"><span>Estimated total</span><strong>{formatBDT(total + delivery)}</strong></div><Link to="/checkout" className="btn btn-primary">Proceed to checkout</Link><a href={whatsappOrderUrl} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">Send order enquiry on WhatsApp</a></aside>
      </div> : <div className="empty-page"><ShoppingBag size={42} /><h2>Your bag is waiting.</h2><p>Looks like you haven't added anything yet.</p><Link to="/shop" className="btn btn-primary">Explore products</Link></div>}
    </main>
  </BottomSheet>
}
