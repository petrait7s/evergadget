import { Link, useParams } from 'react-router-dom'
import { Check, Clock3, Package, Truck } from 'lucide-react'
import { useStore } from '../store/useStore'
import { formatBDT } from '../lib/format'

export default function OrderTracking() {
  const { id = '' } = useParams()
  const order = useStore(state => state.demoOrders.find(item => item.id === id))
  if (!order) return <main className="empty-page container"><h2>Order not found</h2><p>This page session has no demo order with that reference. Reloading clears demo order details.</p><Link to="/shop" className="btn btn-primary">Continue shopping</Link></main>
  const steps = [
    { label: 'Order request placed', detail: new Date(order.createdAt).toLocaleString(), icon: Check, done: true },
    { label: 'Confirmation', detail: 'Awaiting store confirmation', icon: Clock3, done: false },
    { label: 'Packed', detail: 'Not started', icon: Package, done: false },
    { label: 'On the way', detail: 'Not started', icon: Truck, done: false },
    { label: 'Delivered', detail: 'Not started', icon: Check, done: false },
  ]
  return <main className="page container tracking-page"><header className="page-head"><p className="eyebrow"><span className="eyebrow__line" /> ORDER STATUS</p><h1>Track your <span>order.</span></h1><p>Reference: {order.id}</p></header>
    <div className="tracking-layout"><section className="tracking-timeline" aria-label="Order progress">{steps.map((step, index) => <div className={`tracking-step${step.done ? ' is-done' : ''}`} key={step.label}><span className="tracking-step__icon"><step.icon size={17} /></span><div><strong>{step.label}</strong><p>{step.detail}</p></div>{index < steps.length - 1 && <span className="tracking-step__line" />}</div>)}</section>
    <aside className="summary"><h3>Order summary</h3><p>{order.customerName} · {order.phone}</p><p>{order.area}, {order.district}</p>{order.items.map(item => <div key={item.product.id}><span>{item.product.name} × {item.quantity}</span><strong>{formatBDT(item.product.price * item.quantity)}</strong></div>)}<div><span>Subtotal</span><strong>{formatBDT(order.subtotal)}</strong></div><div><span>Delivery</span><strong>{formatBDT(order.delivery)}</strong></div><div className="summary__total"><span>Total</span><strong>{formatBDT(order.total)}</strong></div><p>This demo order exists only in the current page session and clears on reload. No live courier updates are connected.</p></aside></div>
  </main>
}
