import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import PredictiveSearch from '../components/PredictiveSearch'
import ProductCard from '../components/ProductCard'
import { matchingCategories, searchCatalogue } from '../lib/search'
import { useStore } from '../store/useStore'
import business from '../data/business.json'
import { taxonomy } from '../data/taxonomy'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const setSearch = useStore(state => state.setSearch)
  useEffect(() => {
    setSearch(query)
  }, [query, setSearch])
  const sort = params.get('sort') ?? 'relevance'
  const matches = useMemo(() => {
    const result = searchCatalogue(query)
    if (sort === 'low') result.sort((a, b) => a.price - b.price)
    else if (sort === 'high') result.sort((a, b) => b.price - a.price)
    else if (sort === 'discount') result.sort((a, b) => ((b.oldPrice ?? 0) - b.price) - ((a.oldPrice ?? 0) - a.price))
    else if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name))
    return result
  }, [query, sort])
  const categoryMatches = matchingCategories(query)
  return <main className="page container search-page">
    <header className="page-head"><h1>Search <span>EVER GADGET.</span></h1><p>Find products by name, brand, category or product type. বাংলা সার্চও ব্যবহার করতে পারো।</p></header>
    <PredictiveSearch mode="page" onQueryChange={value => {
      const next = new URLSearchParams(params)
      if (value.trim()) next.set('q', value.trim()); else next.delete('q')
      setParams(next, { replace: true })
    }} />
    {query.trim() ? <section className="search-page__results" aria-live="polite">
      <div className="search-page__results-head"><div><p className="eyebrow">SEARCH RESULTS</p><h2>{matches.length} products for “{query}”</h2></div><label>Sort by<select value={sort} onChange={event => { const next = new URLSearchParams(params); next.set('sort', event.target.value); setParams(next, { replace: true }) }}><option value="relevance">Relevance</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="discount">Biggest discount</option><option value="name">Name</option></select></label></div>
      {categoryMatches.length > 0 && <div className="search-page__category-links">{categoryMatches.map(category => <Link to={`/category/${category.slug}`} key={category.slug}>{category.name}</Link>)}</div>}
      {matches.length > 0 && <p className="catalog-data-note" role="note">Catalogue prices and availability are sample data. Confirm current details with EVER GADGET.</p>}
      {matches.length ? <div className="grid">{matches.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><Search size={24}/><h3>No products found</h3><p>Try a broader search or browse one of the four product collections.</p><div className="search-page__no-result-categories">{taxonomy.map(category => <Link key={category.slug} to={`/category/${category.slug}`}>{category.name}</Link>)}</div><a href={`${business.whatsappUrl}?text=${encodeURIComponent(`Hello EVER GADGET, I am looking for: ${query}`)}`} target="_blank" rel="noopener noreferrer">Ask EVER GADGET on WhatsApp</a></div>}
    </section> : <div className="search-page__empty"><h2>What are you looking for?</h2><p>Start typing to see product and category matches.</p></div>}
  </main>
}
