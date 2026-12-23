import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartTotal, useStore } from '../store/useStore'
import { deliveryCharge, districts } from '../data/districts'
import { formatBDT } from '../lib/format'

const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/
type Payment = 'cod' | 'bkash' | 'nagad'
export default function Checkout() {
  const cart = useStore(s => s.cart)
  const clearCart = useStore(s => s.clearCart)
  const createDemoOrder = useStore(s => s.createDemoOrder)
  const district = useStore(s => s.selectedDistrict)
  const setDistrict = useStore(s => s.setSelectedDistrict)
  const subtotal = useCartTotal()
  const navigate = useNavigate()
  const [payment, setPayment] = useState<Payment>('cod')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const delivery = deliveryCharge(district)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const phone = String(form.get('phone') ?? '').replace(/[\s-]/g, '')
    const area = String(form.get('area') ?? '').trim()
    const address = String(form.get('address') ?? '').trim()
    const next: Record<string, string> = {}
    if (!name) next.name = 'Please enter your name'
    if (!BD_PHONE.test(phone)) next.phone = 'Enter a valid Bangladesh mobile number (01XXXXXXXXX)'
    if (!district) next.district = 'Select your district'
    if (!area) next.area = 'Enter your area or thana'
    if (!address) next.address = 'Please enter your address'
    setErrors(next)
    if (Object.keys(next).length) return
    const id = `EG-${Date.now().toString(36).toUpperCase()}`
    createDemoOrder({ id, createdAt: new Date().toISOString(), customerName: name, phone, district, area, address, payment, items: cart, subtotal, delivery, total: subtotal + delivery })
    clearCart()
    navigate(`/order/${id}`)
  }
  if (!cart.length) return <main className="empty-page container"><h2>Your cart is empty</h2><Link to="/shop" className="btn btn-primary">Explore products</Link></main>
  return <main className="page container"><header className="page-head"><p className="eyebrow"><span className="eyebrow__line" /> ALMOST THERE</p><h1>Check<span>out.</span></h1><p>Demo checkout: payment selection is recorded locally; no payment is collected.</p></header>
    <form className="cart" onSubmit={submit} noValidate><div className="form">
      <label>Full name<input name="name" autoComplete="name" aria-invalid={!!errors.name} />{errors.name && <em>{errors.name}</em>}</label>
      <label>Mobile number<input name="phone" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" aria-invalid={!!errors.phone} />{errors.phone && <em>{errors.phone}</em>}</label>
      <label>District<select value={district} onChange={event => setDistrict(event.target.value)} aria-invalid={!!errors.district}><option value="">Select district</option>{districts.map(item => <option key={item}>{item}</option>)}</select>{errors.district && <em>{errors.district}</em>}</label>
      <label>Area / Thana<input name="area" autoComplete="address-level3" placeholder="Enter area or thana" aria-invalid={!!errors.area} />{errors.area && <em>{errors.area}</em>}</label>
      <label>Full address<textarea name="address" rows={3} autoComplete="street-address" aria-invalid={!!errors.address} />{errors.address && <em>{errors.address}</em>}</label>
      <fieldset><legend>Payment method</legend><label className="radio"><input type="radio" name="pay" checked={payment === 'cod'} onChange={() => setPayment('cod')} /> Cash on Delivery (demo selection)</label><label className="radio"><input type="radio" name="pay" checked={payment === 'bkash'} onChange={() => setPayment('bkash')} /> bKash (UI preview only)</label><label className="radio"><input type="radio" name="pay" checked={payment === 'nagad'} onChange={() => setPayment('nagad')} /> Nagad (UI preview only)</label></fieldset>
    </div><aside className="summary"><h3>Order summary</h3>{cart.map(item => <div key={item.product.id}><span>{item.product.name} × {item.quantity}</span><strong>{formatBDT(item.product.price * item.quantity)}</strong></div>)}<div><span>Subtotal</span><strong>{formatBDT(subtotal)}</strong></div><div><span>Demo delivery estimate</span><strong>{district ? formatBDT(delivery) : 'Select district'}</strong></div><div className="summary__total"><span>Total estimate</span><strong>{formatBDT(subtotal + delivery)}</strong></div><button type="submit" className="btn btn-primary">Place demo order</button><p>This demo order is held only in the current page session and is cleared on reload. No order is sent to the store. Product prices and delivery charges are sample values; real order processing, courier rates and payment require configured services.</p></aside></form>
  </main>
}
