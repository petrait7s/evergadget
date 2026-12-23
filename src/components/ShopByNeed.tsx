import { Link } from 'react-router-dom'
import { ArrowUpRight, BriefcaseBusiness, Headphones, Camera, House } from 'lucide-react'

const needs = [
  { title: 'Work & study', description: 'Laptops, tablets and input devices.', to: '/category/computer-gaming?group=computers', icon: BriefcaseBusiness },
  { title: 'Listen & enjoy', description: 'Earbuds, headphones and speakers.', to: '/category/mobile-audio', icon: Headphones },
  { title: 'Capture & create', description: 'Digital and action cameras.', to: '/category/smart-security?type=digital-action-cameras', icon: Camera },
  { title: 'Everyday living', description: 'Smart devices and home essentials.', to: '/category/smart-security?group=smart-home', icon: House },
]

export default function ShopByNeed() {
  return (
    <section className="section shop-by-need">
      <div className="container section__head">
        <div>
          <h2>Shop by need</h2>
          <p>Start with what you want to do.</p>
        </div>
      </div>
      <div className="container shop-by-need__grid">
        {needs.map(({ title, description, to, icon: Icon }) => (
          <Link key={title} to={to} className="shop-by-need__card">
            <span className="shop-by-need__icon"><Icon size={22} strokeWidth={1.8}/></span>
            <span className="shop-by-need__copy">
              <strong>{title}</strong>
              <span>{description}</span>
            </span>
            <span className="shop-by-need__action">Explore <ArrowUpRight size={16}/></span>
          </Link>
        ))}
      </div>
    </section>
  )
}
