import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mic, Search, X } from 'lucide-react'
import { products } from '../data/products'
import { useStore } from '../store/useStore'
import ProductImage from './ProductImage'

type RecognitionResult = { transcript: string }
type RecognitionEvent = { results: ArrayLike<ArrayLike<RecognitionResult>> }
type RecognitionInstance = { lang: string; interimResults: boolean; onresult: ((event: RecognitionEvent) => void) | null; onerror: (() => void) | null; onend: (() => void) | null; start: () => void; stop: () => void }
type RecognitionConstructor = new () => RecognitionInstance

export default function PredictiveSearch({ onClose }: { onClose: () => void }) {
  const search = useStore(state => state.search)
  const setSearch = useStore(state => state.setSearch)
  const recents = useStore(state => state.recentSearches)
  const addRecent = useStore(state => state.addRecentSearch)
  const navigate = useNavigate()
  const input = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<RecognitionInstance | null>(null)
  const [voiceState, setVoiceState] = useState<'idle' | 'listening' | 'unsupported'>('idle')
  const [voiceLanguage, setVoiceLanguage] = useState<'bn-BD' | 'en-US'>('bn-BD')
  const matches = useMemo(() => search.trim() ? products.filter(product => `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 5) : [], [search])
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
  const submit = (value = search) => { if (!value.trim()) return; setSearch(value.trim()); addRecent(value); navigate('/search'); onClose() }
  const startVoice = (language: 'bn-BD' | 'en-US') => {
    const host = window as Window & { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor }
    const Recognition = host.SpeechRecognition ?? host.webkitSpeechRecognition
    if (!Recognition) { setVoiceState('unsupported'); return }
    const previous = recognitionRef.current
    if (previous) {
      previous.onresult = null
      previous.onerror = null
      previous.onend = null
      try { previous.stop() } catch { /* recognition may already have ended */ }
    }
    const recognition = new Recognition()
    recognitionRef.current = recognition
    recognition.lang = language
    recognition.interimResults = false
    recognition.onresult = event => { const value = event.results[0]?.[0]?.transcript ?? ''; setSearch(value); submit(value) }
    recognition.onerror = () => { recognitionRef.current = null; setVoiceState('idle') }
    recognition.onend = () => { recognitionRef.current = null; setVoiceState('idle') }
    setVoiceState('listening')
    try {
      recognition.start()
    } catch {
      recognitionRef.current = null
      setVoiceState('idle')
    }
  }
  return <div className="predictive-search" role="dialog" aria-label="Search products">
    <div className="predictive-search__input"><Search size={18} /><input ref={input} value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => { if (event.key === 'Enter') submit(); if (event.key === 'Escape') onClose() }} placeholder="Search products, brands and more" aria-label="Search products and brands" /><button type="button" onClick={onClose} aria-label="Close search"><X size={17} /></button></div>
    <div className="predictive-search__voice" aria-label="Voice search language"><button type="button" className={voiceLanguage === 'bn-BD' ? 'is-active' : ''} onClick={() => setVoiceLanguage('bn-BD')}>বাংলা</button><button type="button" className={voiceLanguage === 'en-US' ? 'is-active' : ''} onClick={() => setVoiceLanguage('en-US')}>English</button><button type="button" onClick={() => startVoice(voiceLanguage)} aria-label="Start voice search" aria-pressed={voiceState === 'listening'}><Mic size={15} /> {voiceState === 'listening' ? 'Listening' : 'Speak'}</button></div>
    {voiceState === 'listening' && <p className="predictive-search__hint" role="status">Listening…</p>}
    {voiceState === 'unsupported' && <p className="predictive-search__hint" role="status">Voice search is not supported by this browser.</p>}
    {matches.length > 0 && <div className="predictive-search__results"><span className="predictive-search__label">SUGGESTED PRODUCTS</span>{matches.map(product => <Link to={`/product/${product.slug}`} key={product.id} onClick={() => { addRecent(search); onClose() }}><span className="predictive-search__thumb"><ProductImage product={product} sizes="56px" /></span><span><strong>{product.name}</strong><small>{product.category}</small></span></Link>)}<button type="button" className="predictive-search__all" onClick={() => submit()}>See all results</button></div>}
    {!search.trim() && recents.length > 0 && <div className="predictive-search__recents"><span className="predictive-search__label">RECENT SEARCHES</span>{recents.map(term => <button type="button" key={term} onClick={() => { setSearch(term); submit(term) }}>{term}</button>)}</div>}
  </div>
}
