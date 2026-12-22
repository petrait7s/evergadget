import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { taxonomy } from '../data/taxonomy'
import { productsForCategory, productsForGroup, productsForType } from '../data/products'
import business from '../data/business.json'
import CategoryIcon from '../components/CategoryIcon'

const enquiryUrl = (categoryName: string) => `${business.whatsappUrl}?text=${encodeURIComponent(`Hello EVER GADGET, I would like to enquire about ${categoryName}.`)}`
export default function CategoriesPage() {
  const [activeSlug, setActiveSlug] = useState(taxonomy[0].slug)
  const active = taxonomy.find(category => category.slug === activeSlug) ?? taxonomy[0]
  const activeProducts = useMemo(() => productsForCategory(active.slug), [active.slug])
  const emptyCategory = activeProducts.length === 0
  return <main className="page container categories-page">
    <header className="page-head">
      <h1>Shop by <span>category.</span></h1>
      <p>Browse the catalogue by product family, group and type.</p>
    </header>
    <div className="categories-browser">
      <nav className="categories-browser__rail" aria-label="Main categories">
        {taxonomy.map(category => {
          const count = productsForCategory(category.slug).length
          return <button type="button" key={category.slug} className={activeSlug === category.slug ? 'is-active' : ''} onClick={() => setActiveSlug(category.slug)} aria-pressed={activeSlug === category.slug}>
            <CategoryIcon name={category.icon} size={21} />
            <span>{category.name}</span>
            <small>{count || 'Soon'}</small>
          </button>
        })}
      </nav>
      <section className="categories-browser__content" aria-live="polite">
        <header className="categories-browser__heading">
          <div><p className="eyebrow">{activeProducts.length} PRODUCTS</p><h2>{active.name}</h2><p>{active.tagline}</p></div>
          {!emptyCategory && <Link to={`/category/${active.slug}`} className="text-link">View all <ArrowRight size={15}/></Link>}
        </header>
        {emptyCategory ? <div className="categories-browser__coming">
          <CategoryIcon name={active.icon} size={34}/>
          <h3>Coming soon</h3>
          <p>This category is part of the EVER GADGET catalogue plan. Contact the store to ask about availability.</p>
          <a className="btn btn-primary" href={enquiryUrl(active.name)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/> Enquire on WhatsApp</a>
        </div> : <div className="categories-browser__groups">
          {active.groups.map(group => {
            const groupProducts = productsForGroup(group.slug)
            const types = group.types.filter(type => productsForType(type.slug).length > 0)
            if (!groupProducts.length || !types.length) return null
            return <section className="categories-browser__group" key={group.slug}>
              <div className="categories-browser__group-head"><h3><CategoryIcon name={group.icon} size={16}/>{group.name}</h3><span>{groupProducts.length}</span></div>
              <div className="categories-browser__type-grid">
                {types.map(type => {
                  const count = productsForType(type.slug).length
                  return <Link key={type.slug} to={`/category/${active.slug}?type=${type.slug}`} className="categories-browser__type">
                    <CategoryIcon name={type.icon} size={20}/>
                    <span>{type.name}</span>
                    <small>{count}</small>
                  </Link>
                })}
              </div>
            </section>
          })}
        </div>}
      </section>
    </div>
    <p className="catalog-data-note" role="note">The current catalogue is a demonstration dataset. Confirm current products, prices and availability with EVER GADGET.</p>
  </main>
}
