import { useNavigate } from 'react-router-dom'
import { GitCompareArrows, X } from 'lucide-react'
import { useStore } from '../store/useStore'
import { products } from '../data/products'

export default function CompareTray() {
  const ids = useStore(state => state.compareIds)
  const toggle = useStore(state => state.toggleCompare)
  const navigate = useNavigate()
  const selected = ids.map(id => products.find(product => product.id === id)).filter((product): product is (typeof products)[number] => Boolean(product))
  if (!selected.length) return null
  return <aside className="compare-tray" aria-label="Selected products for comparison" aria-live="polite">
    <div className="compare-tray__items">
      <strong><GitCompareArrows size={17}/> Compare ({selected.length}/3)</strong>
      {selected.map(product => <span key={product.id} className="compare-tray__item">
        <span>{product.name}</span>
        <button type="button" onClick={() => toggle(product.id)} aria-label={`Remove ${product.name} from comparison`}><X size={13}/></button>
      </span>)}
    </div>
    <button type="button" className="btn btn-primary" disabled={selected.length < 2} onClick={() => navigate('/compare')}>Compare products</button>
  </aside>
}
