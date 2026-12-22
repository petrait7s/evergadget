import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { taxonomy } from '../data/taxonomy'
import { productsForCategory, productsForGroup } from '../data/products'
import business from '../data/business.json'
import CategoryIcon from './CategoryIcon'
import ProductImage from './ProductImage'

const enquiryUrl = `${business.whatsappUrl}?text=${encodeURIComponent('Hello EVER GADGET, please share information about your upcoming Home, Personal Care & Electrical category.')}`

export default function Categories() {
  return <section className="section categories-section" id="categories">
    <div className="container section__head"><div><h2>Shop by category</h2><p>Browse the four product collections.</p></div><Link to="/categories" className="text-link">All categories <ArrowRight size={15}/></Link></div>
    <div className="container category-card-grid">
      {taxonomy.map(category => {
        const items = productsForCategory(category.slug)
        const firstProduct = items[0]
        const groups = category.groups.filter(group => productsForGroup(group.slug).length > 0).slice(0, 3)
        return <article className={`category-card${items.length ? '' : ' category-card--coming'}`} key={category.slug}>
          <Link
            to={items.length ? `/category/${category.slug}` : '/categories'}
            className="category-card__hit-area"
            aria-label={`Browse ${category.name} collection`}
          />
          <div className="category-card__visual">
            {firstProduct ? <ProductImage product={firstProduct} sizes="(max-width: 700px) 80vw, 42vw"/> : <CategoryIcon name={category.icon} size={54}/>}
          </div>
          <div className="category-card__body">
            <div><span>{items.length ? `${items.length} products` : 'Coming soon'}</span><h3>{category.name}</h3><p>{category.tagline}</p></div>
            {groups.length > 0 && <div className="category-card__groups">{groups.map(group => <Link key={group.slug} to={`/category/${category.slug}?group=${group.slug}`}>{group.name}</Link>)}</div>}
            {!items.length && <a href={enquiryUrl} className="text-link" target="_blank" rel="noopener noreferrer">Ask about this category <MessageCircle size={14}/></a>}
          </div>
        </article>
      })}
    </div>
  </section>
}
