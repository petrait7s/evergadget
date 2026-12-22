import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

const useCases = [
  { id: 'work', label: 'Work & productivity', categories: ['computer-gaming', 'mobile-audio'] },
  { id: 'audio', label: 'Music & entertainment', categories: ['mobile-audio'] },
  { id: 'fitness', label: 'Fitness & everyday life', categories: ['smart-security', 'mobile-audio'] },
  { id: 'gaming', label: 'Gaming', categories: ['computer-gaming'] },
  { id: 'create', label: 'Photography & creation', categories: ['smart-security', 'mobile-audio', 'computer-gaming'] },
  { id: 'home', label: 'A smarter home', categories: ['smart-security', 'home-care-electrical', 'mobile-audio'] },
]
const budgets = [{ label: 'Under ৳5,000', max: 5000 }, { label: '৳5,000–৳20,000', max: 20000 }, { label: '৳20,000–৳60,000', max: 60000 }, { label: '৳60,000–৳120,000', max: 120000 }, { label: '৳120,000+', max: Infinity }]

export default function FindGadget() {
  const [params] = useSearchParams()
  const preset = params.get('use') ?? 'work'
  const [budget, setBudget] = useState(60000)
  const [useCase, setUseCase] = useState(useCases.some(item => item.id === preset) ? preset : 'work')
  const [brand, setBrand] = useState('Any brand')
  const [show, setShow] = useState(false)
  const selectedCase = useCases.find(item => item.id === useCase) ?? useCases[0]
  const recommendations = useMemo(() => products.filter(product => product.price <= budget && selectedCase.categories.includes(product.category) && (brand === 'Any brand' || product.brand.toLowerCase() === brand.toLowerCase())).sort((a, b) => a.price - b.price).slice(0, 4), [budget, selectedCase, brand])
  const brands = ['Any brand', ...Array.from(new Set(products.map(product => product.brand).filter(value => value !== 'Select'))).sort()]
  return <main className="page container find-gadget-page">
    <header className="page-head"><p className="eyebrow"><span className="eyebrow__line" /> PERSONAL GADGET GUIDE</p><h1>Find your <span>gadget.</span></h1><p>Three quick choices to narrow down the catalogue.</p></header>
    <div className="quiz-card">
      <section><span className="quiz-card__step">01 / BUDGET</span><h2>What is your budget?</h2><div className="quiz-options">{budgets.map(item => <button type="button" key={item.label} className={budget === item.max ? 'is-active' : ''} onClick={() => setBudget(item.max)}>{item.label}</button>)}</div></section>
      <section><span className="quiz-card__step">02 / USE CASE</span><h2>What will you use it for?</h2><div className="quiz-options">{useCases.map(item => <button type="button" key={item.id} className={useCase === item.id ? 'is-active' : ''} onClick={() => setUseCase(item.id)}>{item.label}</button>)}</div></section>
      <section><span className="quiz-card__step">03 / BRAND</span><h2>Any brand preference?</h2><label className="quiz-brand"><span className="sr-only">Preferred brand</span><select value={brand} onChange={event => setBrand(event.target.value)}>{brands.map(item => <option key={item}>{item}</option>)}</select></label></section>
      <button type="button" className="btn btn-primary" onClick={() => setShow(true)}>Show my matches <ArrowRight size={17} /></button>
    </div>
    {show && <section className="quiz-results" aria-live="polite"><p className="catalog-data-note" role="note">Recommendations use sample catalogue data. Confirm current price and availability with EVER GADGET.</p><div className="section__head"><div><p className="eyebrow">YOUR MATCHES</p><h2>Picked for your <span>needs.</span></h2></div><button type="button" className="text-link" onClick={() => setShow(false)}>Edit answers</button></div>{recommendations.length ? <div className="grid">{recommendations.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state">No exact match in the current demo catalogue. <Link to="/shop">Explore all products</Link> or adjust your choices.</div>}</section>}
    <p className="quiz-footnote">Recommendations use the current demonstration catalogue and are not sponsored rankings.</p>
  </main>
}
