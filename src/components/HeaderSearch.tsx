import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import { findType } from '../data/taxonomy'
import { matchingCategories, searchCatalogue } from '../lib/search'
import { useStore } from '../store/useStore'
import ProductImage from './ProductImage'

export default function HeaderSearch() {
  const search = useStore(state => state.search)
  const setSearch = useStore(state => state.setSearch)
  const addRecentSearch = useStore(state => state.addRecentSearch)
  const navigate = useNavigate()
  const location = useLocation()
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const query = search.trim()
  const categories = useMemo(() => matchingCategories(query).slice(0, 3), [query])
  const products = useMemo(() => searchCatalogue(query).slice(0, 5), [query])
  const suggestionCount = categories.length + products.length

  useEffect(() => {
    setIsOpen(false)
    setActiveIndex(-1)
  }, [location.pathname])

  useEffect(() => {
    const handleOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false)
        setActiveIndex(-1)
      }
    }
    document.addEventListener('pointerdown', handleOutsidePointer)
    return () => document.removeEventListener('pointerdown', handleOutsidePointer)
  }, [])

  const submit = (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault()
    if (!query) {
      navigate('/search')
      setIsOpen(false)
      return
    }
    addRecentSearch(query)
    navigate(`/search?q=${encodeURIComponent(query)}`)
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const chooseSuggestion = (index: number) => {
    if (index < categories.length) {
      addRecentSearch(query)
      navigate(`/category/${categories[index].slug}`)
    } else {
      const product = products[index - categories.length]
      if (product) {
        addRecentSearch(query)
        navigate(`/product/${product.slug}`)
      }
    }
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && suggestionCount) {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex(index => index < suggestionCount - 1 ? index + 1 : 0)
    } else if (event.key === 'ArrowUp' && suggestionCount) {
      event.preventDefault()
      setIsOpen(true)
      setActiveIndex(index => index > 0 ? index - 1 : suggestionCount - 1)
    } else if (event.key === 'Enter' && isOpen && activeIndex >= 0) {
      event.preventDefault()
      chooseSuggestion(activeIndex)
    } else if (event.key === 'Escape') {
      setIsOpen(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div className={`header-search${isOpen && query ? ' is-open' : ''}`} ref={rootRef}>
      <form className="header-search-form" role="search" onSubmit={submit}>
        <input
          ref={inputRef}
          type="text"
          value={search}
          onChange={event => {
            setSearch(event.target.value)
            setIsOpen(Boolean(event.target.value.trim()))
            setActiveIndex(-1)
          }}
          onFocus={() => { if (query) setIsOpen(true) }}
          onKeyDown={handleKeyDown}
          placeholder="Search products, brands and categories"
          aria-label="Search products, brands and categories"
          aria-autocomplete="list"
          aria-controls="header-search-suggestions"
          aria-expanded={Boolean(isOpen && query)}
          aria-activedescendant={activeIndex >= 0 ? `header-search-option-${activeIndex}` : undefined}
          autoComplete="off"
        />
        <button type="submit" aria-label="Search catalogue">
          <Search size={18} aria-hidden="true"/>
        </button>
      </form>

      {isOpen && query && (
        <div className="header-search__dropdown" id="header-search-suggestions">
          {suggestionCount > 0 ? (
            <div className="header-search__list" role="listbox" aria-label="Search suggestions">
              {categories.length > 0 && (
                <section className="header-search__section" role="group" aria-label="Matching categories">
                  <p className="header-search__section-title">Categories</p>
                  {categories.map((category, index) => (
                    <Link
                      id={`header-search-option-${index}`}
                      role="option"
                      aria-selected={activeIndex === index}
                      className={`header-search__category${activeIndex === index ? ' is-active' : ''}`}
                      key={category.slug}
                      to={`/category/${category.slug}`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => {
                        addRecentSearch(query)
                        setIsOpen(false)
                        setActiveIndex(-1)
                      }}
                    >
                      <span>{category.name}</span>
                      <small>Browse category</small>
                    </Link>
                  ))}
                </section>
              )}

              {products.length > 0 && (
                <section className="header-search__section" role="group" aria-label="Suggested products">
                  <p className="header-search__section-title">Products</p>
                  {products.map((product, index) => {
                    const optionIndex = categories.length + index
                    const typeName = findType(product.type)?.name
                    return (
                      <Link
                        id={`header-search-option-${optionIndex}`}
                        role="option"
                        aria-selected={activeIndex === optionIndex}
                        className={`header-search__product${activeIndex === optionIndex ? ' is-active' : ''}`}
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onMouseEnter={() => setActiveIndex(optionIndex)}
                        onClick={() => {
                          addRecentSearch(query)
                          setIsOpen(false)
                          setActiveIndex(-1)
                        }}
                      >
                        <span className="header-search__thumb">
                          <ProductImage product={product} sizes="48px"/>
                        </span>
                        <span className="header-search__product-copy">
                          <strong>{product.name}</strong>
                          <small>{product.brand === 'Select' ? (typeName ?? 'EVER GADGET catalogue') : `${product.brand}${typeName ? ` · ${typeName}` : ''}`}</small>
                        </span>
                        <ArrowRight size={15} aria-hidden="true"/>
                      </Link>
                    )
                  })}
                </section>
              )}
            </div>
          ) : (
            <div className="header-search__empty">
              <strong>No quick matches</strong>
              <span>Press Enter to search the full catalogue.</span>
            </div>
          )}

          <button className="header-search__all" type="button" onClick={() => submit()}>
            View all results for “{query}”
            <ArrowRight size={15} aria-hidden="true"/>
          </button>
        </div>
      )}
    </div>
  )
}
