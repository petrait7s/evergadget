import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { useStore } from '../store/useStore'

export default function Wishlist() {
  const wishlist = useStore(s => s.wishlist)
  const saved = products.filter(p => wishlist.includes(p.id))
  return (
    <main className="page container">
      <header className="page-head"><p className="eyebrow"><span className="eyebrow__line" /> YOUR PERSONAL COLLECTION</p><h1>Saved with <span>love.</span></h1><p>Your wishlist, all in one place.</p></header>
      {saved.length
        ? <>
          <p className="catalog-data-note" role="note">Catalogue prices and availability are sample data. Confirm current details with EVER GADGET before ordering.</p>
          <div className="grid">{saved.map(p => <ProductCard key={p.id} product={p} />)}</div>
        </>
        : <div className="empty-page"><h2>No saved products yet.</h2><p>Tap the heart on anything you love.</p><Link to="/shop" className="btn btn-primary">Explore products</Link></div>}
    </main>
  )
}
