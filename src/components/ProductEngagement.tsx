import { useState, type FormEvent } from 'react'
import { Bell, Calculator, MessageCircle } from 'lucide-react'
import type { Product } from '../types'
import { useStore } from '../store/useStore'
import { formatBDT } from '../lib/format'
import business from '../data/business.json'

const money = (value: number) => formatBDT(Math.round(value))

export function ProductAlert({ product }: { product: Product }) {
  const addAlert = useStore(state => state.addAlertSubscription)
  const [type, setType] = useState<'price-drop' | 'back-in-stock'>('price-drop')
  const [saved, setSaved] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    addAlert({ id: `${product.id}-${Date.now()}`, productId: product.id, type, createdAt: new Date().toISOString() })
    setSaved(true)
  }
  return <section className="product-tool-card" aria-labelledby="alert-heading">
    <div className="product-tool-card__heading"><Bell size={19} /><div><h3 id="alert-heading">Product alerts</h3><p>Keep an alert preference for this product in this page session.</p></div></div>
    <form className="product-alert-form" onSubmit={submit}>
      <label><span className="sr-only">Alert type</span><select value={type} onChange={event => { setType(event.target.value as typeof type); setSaved(false) }}><option value="price-drop">Price-drop reminder</option><option value="back-in-stock">Back-in-stock reminder</option></select></label>
      <button type="submit" className="btn btn-ghost">Save preference</button>
    </form>
    {saved && <p className="form-note" role="status">Preference held in this page session only. No email, SMS or push notification is sent.</p>}
  </section>
}

export function EmiCalculator({ price }: { price: number }) {
  const [months, setMonths] = useState(6)
  const [annualRate, setAnnualRate] = useState(0)
  const monthlyRate = annualRate / 1200
  const installment = monthlyRate === 0 ? price / months : price * monthlyRate * (1 + monthlyRate) ** months / ((1 + monthlyRate) ** months - 1)
  return <section className="product-tool-card emi-card" aria-labelledby="emi-heading">
    <div className="product-tool-card__heading"><Calculator size={19} /><div><h3 id="emi-heading">EMI estimator</h3><p>Illustrative instalments; bank terms may differ.</p></div></div>
    <div className="emi-card__controls">
      <label>Tenure<select value={months} onChange={event => setMonths(Number(event.target.value))}>{[3, 6, 9, 12, 18, 24].map(value => <option key={value} value={value}>{value} months</option>)}</select></label>
      <label>Annual rate<select value={annualRate} onChange={event => setAnnualRate(Number(event.target.value))}>{[0, 6, 9, 12, 15, 18].map(value => <option key={value} value={value}>{value}%</option>)}</select></label>
    </div>
    <div className="emi-card__result"><span>Estimated monthly payment</span><strong>{money(installment)}</strong><small>Estimated total: {money(installment * months)}</small></div>
  </section>
}

export function OrderContact({ product }: { product: Product }) {
  const text = encodeURIComponent(`Hello EVER GADGET, I would like to enquire about ${product.name}.`)
  const configuredNumber = String(import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')
  const whatsappNumber = configuredNumber || business.whatsappDigits
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`
  const messengerCandidate = import.meta.env.VITE_MESSENGER_URL?.trim() ?? ''
  let messengerUrl = ''
  try {
    const parsed = new URL(messengerCandidate)
    if (parsed.protocol === 'https:' && (parsed.hostname === 'm.me' || parsed.hostname === 'www.facebook.com' || parsed.hostname === 'facebook.com')) {
      messengerUrl = parsed.toString()
    }
  } catch {
    // Invalid or non-HTTPS optional endpoints are ignored.
  }
  return <div className="order-contact-links" aria-label="Product enquiry contact options">
    <a className="btn btn-ghost" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp enquiry</a>
    {messengerUrl && <a className="btn btn-ghost" href={messengerUrl} target="_blank" rel="noopener noreferrer">Messenger enquiry</a>}
  </div>
}
