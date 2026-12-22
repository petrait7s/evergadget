import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mic, Search, X } from 'lucide-react'
import { taxonomy } from '../data/taxonomy'
import { matchingCategories, searchCatalogue } from '../lib/search'
import { useStore } from '../store/useStore'
import ProductImage from './ProductImage'

type RecognitionResult = { transcript: string }
type RecognitionEvent = { results: ArrayLike<ArrayLike<RecognitionResult>> }
type RecognitionInstance = { lang: string; interimResults: boolean; onresult: ((event: RecognitionEvent) => void) | null; onerror: (() => void) | null; onend: (() => void) | null; start: () => void; stop: () => void }
type RecognitionConstructor = new () => RecognitionInstance

export default function PredictiveSearch({ onClose, onQueryChange, mode = 'panel' }: { onClose?: () => void; onQueryChange?: (value: string) => void; mode?: 'panel' | 'page' }) {
  const search = useStore(state => state.search)
  const setSearch = useStore(state => state.setSearch)
  const recents = useStore(state => state.recentSearches)
  const addRecent = useStore(state => state.addRecentSearch)
  const navigate = useNavigate()
  const input = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<RecognitionInstance | null>(null)
  const [voiceState, setVoiceState] = useState<'idle' | 'listening' | 'unsupported'>('idle')
  const [voiceLanguage, setVoiceLanguage] = useState<'bn-BD' | 'en-US'>('bn-BD')
  const matches = useMemo(() => searchCatalogue(search).slice(0, mode === 'page' ? 6 : 5), [search, mode])
  const categoryMatches = useMemo(() => matchingCategories(search).slice(0, 4), [search])
  useEffect(() => { input.current?.focus() }, [])
  useEffect(() => () => {
    const active = recognitionRef.current
    recognitionRef.current = null
    if (active) {
      active.onresult = null
      active.onerror = null
      active.onend = null
      try { active.stop() } catch { /* recognition may already have ended */ }
    }
  }, [])
  const submit = (value = search) => {
    const term = value.trim()
    if (!term) return
    setSearch(term)
    addRecent(term)
    navigate(`/search?q=${encodeURIComponent(term)}`)
    onClose?.()
  }
  const startVoice = (language: 'bn-BD' | 'en-US') => {
    const host = window as Window & { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor }
    const Recognition = host.SpeechRecognition ?? host.webkitSpeechRecognition
    if (!Recognition) { setVoiceState('unsupported'); return }
    const previous = recognitionRef.current
    if (previous) {
      previous.onresult = null; previous.onerror = null; previous.onend = null
      try { previous.stop() } catch { /* recognition may already have ended */ }
    }
    const recognition = new Recognition()
    recognitionRef.current = recognition
    recognition.lang = language
    recognition.interimResults = false
    recognition.onresult = event => {
      const value = event.results[0]?.[0]?.transcript ?? ''
      setSearch(value)
      submit(value)
    }
    recognition.onerror = () => { recognitionRef.current = null; setVoiceState('idle') }
    recognition.onend = () => { recognitionRef.current = null; setVoiceState('idle') }
    setVoiceState('listening')
    try { recognition.start() } catch { recognitionRef.current = null; setVoiceState('idle') }
  }
  return <div className={`predictive-search predictive-search--${mode}`} role="search" aria-label="Search the catalogue">
    <form className="predictive-search__input" onSubmit={event => { event.preventDefault(); submit() }}>
      <Search size={19} aria-hidden="true" />
      <input ref={input} value={search} onChange={event => { setSearch(event.target.value); onQueryChange?.(event.target.value) }} onKeyDown={event => { if (event.key === 'Escape') onClose?.() }} placeholder="Search products, brands and categories" aria-label="Search products, brands and categories" />
      {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search"><X size={16}/></button>}
      {mode === 'panel' && <button type="button" onClick={onClose} aria-label="Close search"><X size={17} /></button>}
    </form>
    <div className="predictive-search__voice" aria-label="Voice search language">
      <button type="button" className={voiceLanguage === 'bn-BD' ? 'is-active' : ''} onClick={() => setVoiceLanguage('bn-BD')}>বাংলা</button>
      <button type="button" className={voiceLanguage === 'en-US' ? 'is-active' : ''} onClick={() => setVoiceLanguage('en-US')}>English</button>
      <button type="button" onClick={() => startVoice(voiceLanguage)} aria-label="Start voice search" aria-pressed={voiceState === 'listening'}><Mic size={15} /> {voiceState === 'listening' ? 'Listening' : 'Speak'}</button>
    </div>
    {voiceState === 'listening' && <p className="predictive-search__hint" role="status">Listening…</p>}
    {voiceState === 'unsupported' && <p className="predictive-search__hint" role="status">Voice search is not supported by this browser.</p>}
    {!search.trim() && <div className="predictive-search__shortcuts"><span className="predictive-search__label">BROWSE CATEGORIES</span>{taxonomy.map(category => <Link to={`/category/${category.slug}`} key={category.slug} onClick={onClose}>{category.name}</Link>)}</div>}
    {search.trim() && categoryMatches.length > 0 && <div className="predictive-search__categories"><span className="predictive-search__label">MATCHING CATEGORIES</span>{categoryMatches.map(category => <Link to={`/category/${category.slug}`} key={category.slug} onClick={onClose}>{category.name}</Link>)}</div>}
    {matches.length > 0 && <div className="predictive-search__results"><span className="predictive-search__label">SUGGESTED PRODUCTS</span>{matches.map(product => <Link to={`/product/${product.slug}`} key={product.id} onClick={() => { addRecent(search); onClose?.() }}><span className="predictive-search__thumb"><ProductImage product={product} sizes="56px" /></span><span><strong>{product.name}</strong><small>{product.brand === 'Select' ? 'EVER GADGET catalogue' : product.brand}</small></span></Link>)}{mode === 'panel' && <button type="button" className="predictive-search__all" onClick={() => submit()}>See all results</button>}</div>}
    {search.trim() && !matches.length && !categoryMatches.length && <p className="predictive-search__hint">No matching suggestions. Try another term or browse a category.</p>}
    {!search.trim() && recents.length > 0 && <div className="predictive-search__recents"><span className="predictive-search__label">RECENT SEARCHES</span>{recents.map(term => <button type="button" key={term} onClick={() => { setSearch(term); submit(term) }}>{term}</button>)}</div>}
  </div>
}
