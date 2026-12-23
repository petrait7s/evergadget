import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Boxes, Check, ChevronRight, CircleAlert, Download, FileImage, LayoutDashboard, LogOut, Package, Plus, Search, ShieldCheck, Tags, Upload, X } from 'lucide-react'
import { AdminAuthProvider, useAdminAuth } from './AdminAuth'
import { requireSupabase } from '../lib/supabase'
import '../styles/admin.css'

type ProductRow = {
  id: string; name: string; slug: string; sku: string | null; status: 'draft'|'published'|'archived'
  base_price: number | null; currency: string; category_id: string | null; brand_id: string | null
  created_at: string; updated_at: string
}
type CategoryRow = { id: string; name: string; slug: string; is_active: boolean }
type BrandRow = { id: string; name: string; slug: string; is_active: boolean }
const money = (amount: number | null, currency = 'BDT') => amount == null ? '—' : new Intl.NumberFormat('en-BD', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function AdminLogin() {
  const { signIn, admin, session, loading, configured } = useAdminAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => { if (admin) navigate('/admin', { replace: true }) }, [admin, navigate])
  useEffect(() => { if (session && !admin && !loading) setError('This account does not have active store administrator access.') }, [session, admin, loading])
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError('')
    try { await signIn(email, password) } catch (err) { setError(err instanceof Error ? err.message : 'Unable to sign in.') }
    finally { setBusy(false) }
  }
  return <main className="eg-admin-login">
    <div className="eg-login-card">
      <Link to="/" className="eg-admin-wordmark">EVER <b>GADGET</b><span> / CONTROL</span></Link>
      <div className="eg-login-kicker"><ShieldCheck size={15}/> PRIVATE ADMIN ACCESS</div>
      <h1>Welcome back.</h1><p>Sign in to manage your product catalogue and storefront.</p>
      {!configured && <div className="eg-alert"><CircleAlert size={17}/> Supabase is not configured. Add the project URL and publishable key to your Vercel environment variables.</div>}
      {error && <div className="eg-alert"><CircleAlert size={17}/>{error}</div>}
      <form onSubmit={submit} className="eg-form">
        <label>Email address<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="owner@example.com"/></label>
        <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>
        <button className="eg-primary" disabled={!configured || busy || loading}>{busy ? 'Signing in…' : 'Sign in securely'}<ChevronRight size={17}/></button>
      </form>
      <div className="eg-login-foot"><ShieldCheck size={14}/> Single-owner access · Protected by Supabase RLS</div>
    </div>
  </main>
}

function Guard({ children }: { children: ReactNode }) {
  const { session, admin, loading, configured } = useAdminAuth()
  if (!configured) return <Navigate to="/admin/login" replace/>
  if (loading) return <div className="eg-admin-loading">Checking secure session…</div>
  if (!session) return <Navigate to="/admin/login" replace/>
  if (!admin) return <main className="eg-admin-denied"><ShieldCheck size={28}/><h1>Admin access not assigned</h1><p>This authenticated account is not registered as the active EVER GADGET administrator.</p><Link to="/admin/login">Return to login</Link></main>
  return <>{children}</>
}

function AdminShell({ children }: { children: ReactNode }) {
  const { admin, signOut } = useAdminAuth()
  const navigate = useNavigate()
  const [mobileOpen,setMobileOpen] = useState(false)
  async function logout() { await signOut(); navigate('/admin/login', { replace: true }) }
  const links = [
    { to:'/admin', label:'Overview', icon:LayoutDashboard, end:true },
    { to:'/admin/products', label:'Products', icon:Package },
    { to:'/admin/categories', label:'Categories', icon:Boxes },
    { to:'/admin/brands', label:'Brands', icon:Tags },
  ]
  return <div className="eg-admin">
    <aside className={`eg-sidebar ${mobileOpen?'is-open':''}`}>
      <Link to="/" className="eg-admin-wordmark">EVER <b>GADGET</b></Link>
      <div className="eg-sidebar-label">WORKSPACE</div>
      <nav>{links.map(item=><NavLink key={item.to} to={item.to} end={item.end} onClick={()=>setMobileOpen(false)}><item.icon size={18}/>{item.label}{item.end && <span className="eg-nav-dot"/>}</NavLink>)}</nav>
      <div className="eg-sidebar-bottom">
        <div className="eg-admin-user"><span className="eg-avatar">{(admin?.display_name || 'S').slice(0,1).toUpperCase()}</span><span><b>{admin?.display_name || 'Store Owner'}</b><small>Super Admin</small></span></div>
        <button onClick={logout} className="eg-logout"><LogOut size={17}/> Sign out</button>
        <Link to="/" className="eg-store-link">View storefront <ArrowUpRight size={14}/></Link>
      </div>
    </aside>
    {mobileOpen && <button className="eg-sidebar-scrim" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}/>}
    <section className="eg-admin-main">
      <header className="eg-topbar"><button className="eg-mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">☰</button><div><span className="eg-topbar-overline">EVER GADGET / ADMIN</span><b>Store control</b></div><div className="eg-topbar-right"><span className="eg-live"><i/> DATABASE CONNECTED</span><span className="eg-top-avatar">{(admin?.display_name || 'S').slice(0,1).toUpperCase()}</span></div></header>
      <div className="eg-admin-content">{children}</div>
    </section>
  </div>
}

function PageHeading({ eyebrow, title, description, action }: {eyebrow:string;title:string;description:string;action?:ReactNode}) {
  return <div className="eg-page-heading"><div><div className="eg-eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>
}

function Dashboard() {
  const [counts,setCounts] = useState({products:0,published:0,drafts:0,categories:0,brands:0})
  const [recent,setRecent] = useState<ProductRow[]>([])
  const [error,setError] = useState('')
  useEffect(()=>{ let active=true; (async()=>{
    const db=requireSupabase()
    const [p,c,b] = await Promise.all([
      db.from('products').select('id,name,slug,sku,status,base_price,currency,category_id,brand_id,created_at,updated_at',{count:'exact'}),
      db.from('categories').select('id',{count:'exact',head:true}),
      db.from('brands').select('id',{count:'exact',head:true}),
    ])
    if (!active) return
    if(p.error || c.error || b.error) { setError(p.error?.message || c.error?.message || b.error?.message || 'Unable to load dashboard'); return }
    const rows=(p.data||[]) as ProductRow[]
    setCounts({products:p.count??rows.length,published:rows.filter(x=>x.status==='published').length,drafts:rows.filter(x=>x.status==='draft').length,categories:c.count??0,brands:b.count??0})
    setRecent([...rows].sort((a,b)=>b.updated_at.localeCompare(a.updated_at)).slice(0,5))
  })().catch(e=>setError(e.message)); return ()=>{active=false} },[])
  return <>
    <PageHeading eyebrow="STORE OVERVIEW" title="Good to see you." description="A clear view of your catalogue and storefront setup." action={<Link className="eg-primary eg-link-button" to="/admin/products/new"><Plus size={17}/> Add product</Link>}/>
    {error && <div className="eg-alert"><CircleAlert size={17}/>{error}</div>}
    <div className="eg-stat-grid">
      <Stat label="Total products" value={counts.products} icon={Package} note="In your catalogue"/>
      <Stat label="Published" value={counts.published} icon={Check} note="Visible on storefront"/>
      <Stat label="Drafts" value={counts.drafts} icon={FileImage} note="Not visible to customers"/>
      <Stat label="Categories" value={counts.categories} icon={Boxes} note={`${counts.brands} brands configured`}/>
    </div>
    <div className="eg-dashboard-grid">
      <section className="eg-panel eg-recent-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">LATEST CHANGES</span><h2>Recently updated</h2></div><Link to="/admin/products">All products <ArrowUpRight size={14}/></Link></div>
        {recent.length ? <div className="eg-table-wrap"><table><thead><tr><th>Product</th><th>Status</th><th>Price</th><th>Updated</th></tr></thead><tbody>{recent.map(p=><tr key={p.id}><td><b>{p.name}</b><small>{p.sku||p.slug}</small></td><td><Status status={p.status}/></td><td>{money(p.base_price,p.currency)}</td><td>{new Date(p.updated_at).toLocaleDateString()}</td></tr>)}</tbody></table></div> : <div className="eg-empty"><Package size={26}/><b>Your catalogue starts here.</b><span>Add verified products when you're ready. No demo items have been imported.</span><Link to="/admin/products/new" className="eg-primary eg-link-button"><Plus size={16}/> Add first product</Link></div>}
      </section>
      <section className="eg-panel eg-checklist"><span className="eg-eyebrow">STORE READINESS</span><h2>Set up your catalogue</h2><p>Build the foundations before publishing your first product.</p>
        <ChecklistItem done={counts.categories>0} title="Create product categories" detail="Organise the store taxonomy"/>
        <ChecklistItem done={counts.brands>0} title="Add your brands" detail="Keep brand details consistent"/>
        <ChecklistItem done={counts.products>0} title="Add your first product" detail="Use real product details and images"/>
        <ChecklistItem done={counts.published>0} title="Publish a product" detail="Only verified products go live"/>
      </section>
    </div>
  </>
}
function Stat({label,value,icon:Icon,note}:{label:string;value:number;icon:typeof Package;note:string}) { return <div className="eg-stat"><span className="eg-stat-icon"><Icon size={19}/></span><span className="eg-stat-label">{label}</span><b>{value}</b><small>{note}</small></div> }
function ChecklistItem({done,title,detail}:{done:boolean;title:string;detail:string}) { return <div className="eg-check-item"><span className={done?'is-done':''}>{done?<Check size={14}/>:<span/>}</span><div><b>{title}</b><small>{detail}</small></div></div> }
function Status({status}:{status:string}) { return <span className={`eg-status eg-status-${status}`}>{status}</span> }

type ProductListRow = ProductRow & {
  categories?: { name: string } | null
  brands?: { name: string } | null
  product_images?: { storage_path: string; is_primary: boolean }[]
  product_variants?: { stock_quantity: number; track_inventory: boolean; is_active: boolean }[]
}

function Products() {
  const [rows,setRows]=useState<ProductListRow[]>([])
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('all')
  const [categoryFilter,setCategoryFilter]=useState('all')
  const [brandFilter,setBrandFilter]=useState('all')
  const [sort,setSort]=useState('updated')
  const [categories,setCategories]=useState<CategoryRow[]>([])
  const [brands,setBrands]=useState<BrandRow[]>([])
  const [selected,setSelected]=useState<string[]>([])
  const [loading,setLoading]=useState(true)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const [confirm,setConfirm]=useState<ProductListRow|null>(null)
  const navigate=useNavigate()
  const db=requireSupabase()

  async function load(){
    setLoading(true);setError('')
    const [products,cats,brandRows]=await Promise.all([
      db.from('products').select('id,name,slug,sku,status,base_price,currency,category_id,brand_id,created_at,updated_at,categories(name),brands(name),product_images(storage_path,is_primary),product_variants(stock_quantity,track_inventory,is_active)').order('updated_at',{ascending:false}),
      db.from('categories').select('id,name,slug,is_active').order('name'),
      db.from('brands').select('id,name,slug,is_active').order('name'),
    ])
    if(products.error) setError(products.error.message)
    else setRows((products.data||[]) as unknown as ProductListRow[])
    if(cats.data)setCategories(cats.data as CategoryRow[])
    if(brandRows.data)setBrands(brandRows.data as BrandRow[])
    setSelected([]);setLoading(false)
  }
  useEffect(()=>{void load()},[])

  const visible=rows.filter(p=>{
    const matchesText=`${p.name} ${p.slug} ${p.sku||''}`.toLowerCase().includes(query.toLowerCase())
    return matchesText && (filter==='all'||p.status===filter) && (categoryFilter==='all'||p.category_id===categoryFilter) && (brandFilter==='all'||p.brand_id===brandFilter)
  }).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='price'?(a.base_price??0)-(b.base_price??0):sort==='oldest'?a.updated_at.localeCompare(b.updated_at):b.updated_at.localeCompare(a.updated_at))
  const allVisibleSelected=visible.length>0 && visible.every(p=>selected.includes(p.id))
  function toggleOne(id:string){setSelected(current=>current.includes(id)?current.filter(x=>x!==id):[...current,id])}
  function toggleVisible(){setSelected(current=>allVisibleSelected?current.filter(id=>!visible.some(p=>p.id===id)):[...new Set([...current,...visible.map(p=>p.id)])])}
  async function archiveSelected(){
    if(!selected.length)return
    setBusy(true);setError('')
    const {error}=await db.from('products').update({status:'archived'}).in('id',selected)
    if(error)setError(error.message)
    else await load()
    setBusy(false)
  }
  async function archiveOne(){
    if(!confirm)return
    setBusy(true);const {error}=await db.from('products').update({status:'archived'}).eq('id',confirm.id)
    setConfirm(null);if(error)setError(error.message);else await load();setBusy(false)
  }
  function exportCsv(){
    const headers=['Name','SKU','Slug','Category','Brand','Status','Price','Currency','Stock','Updated']
    const lines=visible.map(p=>{
      const stock=(p.product_variants||[]).filter(v=>v.is_active&&v.track_inventory).reduce((sum,v)=>sum+v.stock_quantity,0)
      return [p.name,p.sku||'',p.slug,p.categories?.name||'',p.brands?.name||'',p.status,p.base_price??'',p.currency,stock,new Date(p.updated_at).toISOString()]
    })
    const csv=[headers,...lines].map(row=>row.map(value=>`"${String(value).replace(/"/g,'""')}"`).join(',')).join('\r\n')
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const link=document.createElement('a');link.href=url;link.download='ever-gadget-products.csv';link.click();URL.revokeObjectURL(url)
  }
  function imageUrl(p:ProductListRow){const image=p.product_images?.find(i=>i.is_primary)||p.product_images?.[0];return image?db.storage.from('product-media').getPublicUrl(image.storage_path).data.publicUrl:''}

  return <>
    <PageHeading eyebrow="CATALOGUE" title="Products" description="Manage your real catalogue from one searchable workspace." action={<Link className="eg-primary eg-link-button" to="/admin/products/new"><Plus size={17}/> Add product</Link>}/>
    {error&&<div className="eg-alert"><CircleAlert size={17}/>{error}</div>}
    <div className="eg-product-summary">
      <button className={filter==='all'?'is-active':''} onClick={()=>setFilter('all')}><span>All products</span><b>{rows.length}</b></button>
      <button className={filter==='published'?'is-active':''} onClick={()=>setFilter('published')}><span>Published</span><b>{rows.filter(p=>p.status==='published').length}</b></button>
      <button className={filter==='draft'?'is-active':''} onClick={()=>setFilter('draft')}><span>Drafts</span><b>{rows.filter(p=>p.status==='draft').length}</b></button>
      <button className={filter==='archived'?'is-active':''} onClick={()=>setFilter('archived')}><span>Archived</span><b>{rows.filter(p=>p.status==='archived').length}</b></button>
    </div>
    <section className="eg-panel eg-product-manager">
      <div className="eg-product-toolbar">
        <label className="eg-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search product, SKU or model"/></label>
        <select aria-label="Filter by category" value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}><option value="all">All categories</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <select aria-label="Filter by brand" value={brandFilter} onChange={e=>setBrandFilter(e.target.value)}><option value="all">All brands</option>{brands.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select>
        <select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="updated">Recently updated</option><option value="oldest">Oldest updated</option><option value="name">Name A–Z</option><option value="price">Price low–high</option></select>
        <button className="eg-secondary eg-link-button" onClick={exportCsv} disabled={!visible.length}><Download size={16}/> Export CSV</button>
      </div>
      {selected.length>0&&<div className="eg-bulk-bar"><span>{selected.length} selected</span><button className="eg-secondary" onClick={()=>setSelected([])}>Clear selection</button><button className="eg-danger-button" disabled={busy} onClick={archiveSelected}>Archive selected</button></div>}
      <div className="eg-product-table-head"><div><span className="eg-eyebrow">PRODUCT LIBRARY</span><h2>{visible.length} {visible.length===1?'product':'products'}</h2></div><span className="eg-muted">Select rows to manage multiple products</span></div>
      {loading?<div className="eg-empty">Loading catalogue…</div>:visible.length?<>
        <div className="eg-table-wrap eg-product-table-wrap"><table className="eg-product-table"><thead><tr><th><input aria-label="Select all visible products" type="checkbox" checked={allVisibleSelected} onChange={toggleVisible}/></th><th>Product</th><th>Category / Brand</th><th>Price</th><th>Stock</th><th>Status</th><th>Updated</th><th/></tr></thead><tbody>{visible.map(p=>{
          const stockRows=(p.product_variants||[]).filter(v=>v.is_active&&v.track_inventory)
          const stock=stockRows.reduce((sum,v)=>sum+v.stock_quantity,0)
          const src=imageUrl(p)
          return <tr key={p.id}>
            <td><input aria-label={`Select ${p.name}`} type="checkbox" checked={selected.includes(p.id)} onChange={()=>toggleOne(p.id)}/></td>
            <td><div className="eg-product-cell"><div className="eg-product-thumb">{src?<img src={src} alt="" loading="lazy"/>:<FileImage size={19}/>}</div><span><b>{p.name}</b><small>{p.sku||'No SKU'} · {p.slug}</small></span></div></td>
            <td><b className="eg-table-main">{p.categories?.name||'Uncategorised'}</b><small className="eg-table-sub">{p.brands?.name||'No brand'}</small></td>
            <td>{money(p.base_price,p.currency)}</td>
            <td>{stockRows.length?stock:'Not tracked'}</td>
            <td><Status status={p.status}/></td>
            <td>{new Date(p.updated_at).toLocaleDateString()}</td>
            <td><div className="eg-row-actions"><button className="eg-icon-button" onClick={()=>navigate(`/admin/products/${p.id}`)} aria-label={`Edit ${p.name}`} title="Edit product"><ChevronRight size={18}/></button>{p.status!=='archived'&&<button className="eg-icon-button" onClick={()=>setConfirm(p)} aria-label={`Archive ${p.name}`} title="Archive product"><X size={16}/></button>}</div></td>
          </tr>
        })}</tbody></table></div>
        <div className="eg-product-mobile-list">{visible.map(p=>{const src=imageUrl(p);const stockRows=(p.product_variants||[]).filter(v=>v.is_active&&v.track_inventory);const stock=stockRows.reduce((sum,v)=>sum+v.stock_quantity,0);return <article className="eg-product-mobile-row" key={p.id}><label className="eg-mobile-select"><input type="checkbox" checked={selected.includes(p.id)} onChange={()=>toggleOne(p.id)}/></label><div className="eg-product-thumb">{src?<img src={src} alt="" loading="lazy"/>:<FileImage size={19}/>}</div><div className="eg-product-mobile-info"><b>{p.name}</b><small>{p.sku||'No SKU'} · {p.categories?.name||'Uncategorised'}</small><div><strong>{money(p.base_price,p.currency)}</strong><Status status={p.status}/></div><small>{stockRows.length?`Stock: ${stock}`:'Inventory not tracked'} · {new Date(p.updated_at).toLocaleDateString()}</small></div><button className="eg-icon-button" onClick={()=>navigate(`/admin/products/${p.id}`)} aria-label={`Edit ${p.name}`}><ChevronRight size={18}/></button></article>})}</div>
      </>:<div className="eg-empty"><Package size={26}/><b>No products found</b><span>{query||categoryFilter!=='all'||brandFilter!=='all'?'Adjust your search or filters.':'Your production catalogue is intentionally empty. Add real products when ready.'}</span><Link to="/admin/products/new" className="eg-primary eg-link-button"><Plus size={16}/> Add first product</Link></div>}
    </section>
    {confirm&&<div className="eg-modal-backdrop"><div className="eg-modal"><button className="eg-modal-close" onClick={()=>setConfirm(null)}><X/></button><h2>Archive product?</h2><p>{confirm.name} will no longer appear on the storefront. Its record remains in your catalogue.</p><button className="eg-primary" disabled={busy} onClick={archiveOne}>Archive product</button></div></div>}
  </>
}

function ProductEditor() {
  const { id } = useProductRoute()
  const navigate=useNavigate()
  const [categories,setCategories]=useState<CategoryRow[]>([])
  const [brands,setBrands]=useState<BrandRow[]>([])
  const [name,setName]=useState(''); const [slug,setSlug]=useState(''); const [sku,setSku]=useState('')
  const [category,setCategory]=useState(''); const [brand,setBrand]=useState('')
  const [description,setDescription]=useState(''); const [shortDescription,setShortDescription]=useState('')
  const [price,setPrice]=useState(''); const [compare,setCompare]=useState('')
  const [status,setStatus]=useState<'draft'|'published'>('draft')
  const [specs,setSpecs]=useState<{label:string;value:string}[]>([{label:'',value:''}])
  const [image,setImage]=useState<File|null>(null); const [existingImage,setExistingImage]=useState('')
  const [busy,setBusy]=useState(false); const [error,setError]=useState(''); const [success,setSuccess]=useState('')
  useEffect(()=>{void (async()=>{
    const db=requireSupabase()
    const [c,b]=await Promise.all([db.from('categories').select('id,name').eq('is_active',true).order('sort_order'),db.from('brands').select('id,name').eq('is_active',true).order('sort_order')])
    if(c.data)setCategories(c.data as CategoryRow[]);if(b.data)setBrands(b.data as BrandRow[])
    if(id){const {data,error}=await db.from('products').select('*, product_specs(*), product_images(*)').eq('id',id).single();if(error){setError(error.message);return}const p=data as any;setName(p.name);setSlug(p.slug);setSku(p.sku||'');setCategory(p.category_id||'');setBrand(p.brand_id||'');setDescription(p.description||'');setShortDescription(p.short_description||'');setPrice(p.base_price?.toString()||'');setCompare(p.compare_at_price?.toString()||'');setStatus(p.status==='published'?'published':'draft');setSpecs(p.product_specs?.length?p.product_specs.map((s:any)=>({label:s.label,value:s.value})):[{label:'',value:''}]);const primary=p.product_images?.find((i:any)=>i.is_primary);if(primary){const {data:pub}=db.storage.from('product-media').getPublicUrl(primary.storage_path);setExistingImage(pub.publicUrl)}}
  })().catch(e=>setError(e.message))},[id])
  async function save(e:FormEvent){e.preventDefault();setBusy(true);setError('');setSuccess('')
    try{
      const db=requireSupabase()
      const payload={name,slug:slug||slugify(name),sku:sku||null,category_id:category||null,brand_id:brand||null,description:description||null,short_description:shortDescription||null,base_price:price?Number(price):null,compare_at_price:compare?Number(compare):null,status:'draft' as const,currency:'BDT'}
      if(!name.trim()||!category)throw new Error('Product name and category are required.')
      if(price && (!Number.isFinite(Number(price))||Number(price)<0))throw new Error('Enter a valid non-negative price.')
      let productId=id
      if(id){const {error}=await db.from('products').update(payload).eq('id',id);if(error)throw error}
      else{const {data,error}=await db.from('products').insert({...payload,created_by:(await db.auth.getUser()).data.user?.id}).select('id').single();if(error)throw error;productId=data.id}
      if(!productId)throw new Error('Product could not be saved.')
      await db.from('product_specs').delete().eq('product_id',productId)
      const validSpecs=specs.filter(s=>s.label.trim()&&s.value.trim())
      if(validSpecs.length){const {error}=await db.from('product_specs').insert(validSpecs.map((s,i)=>({product_id:productId,label:s.label.trim(),value:s.value.trim(),sort_order:i})));if(error)throw error}
      let imagePath=''
      if(image){if(!['image/jpeg','image/png','image/webp','image/avif'].includes(image.type))throw new Error('Use JPG, PNG, WebP or AVIF images.');if(image.size>8*1024*1024)throw new Error('Image must be 8 MB or smaller.');imagePath=`${productId}/${crypto.randomUUID()}-${image.name.replace(/[^a-zA-Z0-9._-]/g,'-')}`;const {error}=await db.storage.from('product-media').upload(imagePath,image,{contentType:image.type,upsert:false});if(error)throw error;const {error:demoteErr}=await db.from('product_images').update({is_primary:false}).eq('product_id',productId).eq('is_primary',true);if(demoteErr)throw demoteErr;const {error:imgErr}=await db.from('product_images').insert({product_id:productId,storage_path:imagePath,alt_text:name,is_primary:true});if(imgErr)throw imgErr}
      if(status==='published'){
        if(!image && !existingImage)throw new Error('Add a primary product image before publishing.')
        const {data:variants}=await db.from('product_variants').select('id').eq('product_id',productId).eq('is_default',true).eq('is_active',true).limit(1)
        if(!variants?.length){const {error}=await db.from('product_variants').insert({product_id:productId,title:'Default',price:Number(price||0),compare_at_price:compare?Number(compare):null,is_default:true,is_active:true});if(error)throw error}
        const {error}=await db.from('products').update({status:'published',published_at:new Date().toISOString(),updated_by:(await db.auth.getUser()).data.user?.id}).eq('id',productId);if(error)throw error
      }
      setSuccess('Product saved successfully.');navigate('/admin/products',{state:{notice:'Product saved'}})
    }catch(err){setError(err instanceof Error?err.message:'Unable to save product.')}
    finally{setBusy(false)}
  }
  return <>
    <PageHeading eyebrow="CATALOGUE / PRODUCT EDITOR" title={id?'Edit product':'Add a product'} description="Use verified product information. New products remain drafts until ready to publish." action={<Link className="eg-secondary eg-link-button" to="/admin/products">Cancel</Link>}/>
    {error&&<div className="eg-alert"><CircleAlert size={17}/>{error}</div>}{success&&<div className="eg-success">{success}</div>}
    <form className="eg-editor-grid" onSubmit={save}>
      <div className="eg-editor-main">
        <section className="eg-panel eg-form-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">PRODUCT INFORMATION</span><h2>Basic details</h2></div><Status status={status}/></div>
          <label>Product name *<input required value={name} onChange={e=>{setName(e.target.value);if(!id)setSlug(slugify(e.target.value))}} placeholder="Enter actual product name"/></label>
          <div className="eg-two-col"><label>URL slug<input value={slug} onChange={e=>setSlug(slugify(e.target.value))} placeholder="product-name"/></label><label>SKU / model number<input value={sku} onChange={e=>setSku(e.target.value)} placeholder="Optional unique SKU"/></label></div>
          <label>Short description<textarea rows={2} value={shortDescription} onChange={e=>setShortDescription(e.target.value)} placeholder="A concise, factual product summary"/></label>
          <label>Full description<textarea rows={5} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Verified product details and usage information"/></label>
        </section>
        <section className="eg-panel eg-form-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">TECHNICAL DETAILS</span><h2>Specifications</h2></div><button type="button" className="eg-secondary eg-link-button" onClick={()=>setSpecs([...specs,{label:'',value:''}])}><Plus size={15}/> Add row</button></div>
          {specs.map((s,i)=><div className="eg-spec-row" key={i}><input aria-label="Specification name" value={s.label} onChange={e=>setSpecs(specs.map((x,j)=>i===j?{...x,label:e.target.value}:x))} placeholder="e.g. Connectivity"/><input aria-label="Specification value" value={s.value} onChange={e=>setSpecs(specs.map((x,j)=>i===j?{...x,value:e.target.value}:x))} placeholder="e.g. Bluetooth 5.3"/><button type="button" className="eg-icon-button" onClick={()=>setSpecs(specs.filter((_,j)=>j!==i))} aria-label="Remove specification"><X size={16}/></button></div>)}
        </section>
      </div>
      <div className="eg-editor-side">
        <section className="eg-panel eg-form-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">PUBLISHING</span><h2>Visibility</h2></div></div>
          <label>Status<select value={status} onChange={e=>setStatus(e.target.value as 'draft'|'published')}><option value="draft">Draft</option><option value="published">Published</option></select></label>
          <p className="eg-field-note">Publishing requires an active category, a default variant and a primary image. Save as draft while preparing details.</p>
          <button className="eg-primary eg-full" disabled={busy}>{busy?'Saving…':status==='published'?'Save & publish':'Save as draft'}</button>
        </section>
        <section className="eg-panel eg-form-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">CLASSIFICATION</span><h2>Category & brand</h2></div></div>
          <label>Category *<select required value={category} onChange={e=>setCategory(e.target.value)}><option value="">Select category</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <label>Brand<select value={brand} onChange={e=>setBrand(e.target.value)}><option value="">No brand selected</option>{brands.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
          {!categories.length&&<p className="eg-field-note">Create an active category before adding products.</p>}
        </section>
        <section className="eg-panel eg-form-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">PRICING</span><h2>Price (BDT)</h2></div></div>
          <label>Regular price<input type="number" min="0" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} placeholder="0.00"/></label>
          <label>Compare-at price<input type="number" min="0" step="0.01" value={compare} onChange={e=>setCompare(e.target.value)} placeholder="Optional"/></label>
        </section>
        <section className="eg-panel eg-form-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">PRODUCT MEDIA</span><h2>Primary image</h2></div><FileImage size={18}/></div>
          {existingImage&&!image&&<img className="eg-image-preview" src={existingImage} alt="Current product"/>}
          <label className="eg-upload"><Upload size={20}/><b>{image?image.name:'Choose product image'}</b><small>JPG, PNG, WebP or AVIF · up to 8 MB</small><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>setImage(e.target.files?.[0]||null)}/></label>
        </section>
      </div>
    </form>
  </>
}
function useProductRoute(){const path=window.location.pathname;const parts=path.split('/');return {id:parts.length>3&&parts[3]!=='new'?parts[3]:undefined}}

function TaxonomyManager({kind}:{kind:'categories'|'brands'}) {
  const isCategory=kind==='categories'; const table=isCategory?'categories':'brands'
  const [rows,setRows]=useState<(CategoryRow|BrandRow)[]>([])
  const [name,setName]=useState(''); const [slug,setSlug]=useState(''); const [busy,setBusy]=useState(false); const [error,setError]=useState('')
  async function load(){const {data,error}=await requireSupabase().from(table).select('id,name,slug,is_active').order('name');if(error)setError(error.message);else setRows((data||[]) as (CategoryRow|BrandRow)[])}
  useEffect(()=>{void load()},[kind])
  async function add(e:FormEvent){e.preventDefault();setBusy(true);setError('');const {error}=await requireSupabase().from(table).insert({name,slug:slug||slugify(name),is_active:true});if(error)setError(error.message);else{setName('');setSlug('');await load()}setBusy(false)}
  async function toggle(row:CategoryRow|BrandRow){const {error}=await requireSupabase().from(table).update({is_active:!row.is_active}).eq('id',row.id);if(error)setError(error.message);else await load()}
  return <>
    <PageHeading eyebrow="CATALOGUE STRUCTURE" title={isCategory?'Categories':'Brands'} description={isCategory?'Organise products into a clear customer-facing taxonomy.':'Maintain a consistent brand directory for your catalogue.'}/>
    {error&&<div className="eg-alert"><CircleAlert size={17}/>{error}</div>}
    <div className="eg-taxonomy-grid"><section className="eg-panel eg-form-panel"><span className="eg-eyebrow">CREATE NEW</span><h2>Add {isCategory?'category':'brand'}</h2><form className="eg-form" onSubmit={add}><label>Name<input required value={name} onChange={e=>{setName(e.target.value);setSlug(slugify(e.target.value))}} placeholder={isCategory?'e.g. Mobile & Audio':'e.g. Sony'}/></label><label>Slug<input required value={slug} onChange={e=>setSlug(slugify(e.target.value))}/></label><button className="eg-primary" disabled={busy||!name.trim()}><Plus size={16}/> {busy?'Saving…':'Create '+(isCategory?'category':'brand')}</button></form></section>
    <section className="eg-panel"><div className="eg-panel-head"><div><span className="eg-eyebrow">DIRECTORY</span><h2>{rows.length} {isCategory?'categories':'brands'}</h2></div></div>{rows.length?<div className="eg-list">{rows.map(row=><div className="eg-list-row" key={row.id}><span><b>{row.name}</b><small>{row.slug}</small></span><button className={`eg-toggle ${row.is_active?'is-active':''}`} onClick={()=>toggle(row)}>{row.is_active?'Active':'Inactive'}</button></div>)}</div>:<div className="eg-empty">No {kind} added yet.</div>}</section></div>
  </>
}

function AdminRoutes() {
  const { session, admin }=useAdminAuth()
  return <Routes>
    <Route path="/admin/login" element={session&&admin?<Navigate to="/admin" replace/>:<AdminLogin/>}/>
    <Route path="/admin/*" element={<Guard><AdminShell><Routes>
      <Route index element={<Dashboard/>}/>
      <Route path="products" element={<Products/>}/>
      <Route path="products/new" element={<ProductEditor/>}/>
      <Route path="products/:id" element={<ProductEditor/>}/>
      <Route path="categories" element={<TaxonomyManager kind="categories"/>}/>
      <Route path="brands" element={<TaxonomyManager kind="brands"/>}/>
      <Route path="*" element={<Navigate to="/admin" replace/>}/>
    </Routes></AdminShell></Guard>}/>
    <Route path="*" element={<Navigate to="/admin" replace/>}/>
  </Routes>
}

export default function AdminApp() {
  return <AdminAuthProvider><AdminRoutes/></AdminAuthProvider>
}
