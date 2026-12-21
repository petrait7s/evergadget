import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Promo() {
  return (
    <section className="container">
      <div className="promo">
        <div className="promo__copy">
          <h2>Shop technology with confidence.</h2>
          <p>Browse the collection, compare your options and find the right technology for everyday life.</p>
          <Link to="/shop" className="btn btn-primary">Explore the collection <ArrowUpRight size={18} /></Link>
        </div>
      </div>
    </section>
  )
}
