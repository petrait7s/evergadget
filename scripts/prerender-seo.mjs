import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const distRoot = join(projectRoot, 'dist')
const template = await readFile(join(distRoot, 'index.html'), 'utf8')
const productsSource = await readFile(join(projectRoot, 'src/data/products.ts'), 'utf8')
const business = JSON.parse(await readFile(join(projectRoot, 'src/data/business.json'), 'utf8'))

const readEnvFile = async path => {
  const content = await readFile(path, 'utf8').catch(() => '')
  const match = content.match(/^\s*VITE_SITE_URL\s*=\s*(.*?)\s*$/m)
  return match?.[1]?.replace(/^(['"])(.*)\1$/, '$2') ?? ''
}
const envFiles = [
  '.env.production.local',
  '.env.local',
  '.env.production',
  '.env',
]
let envSiteUrl = ''
for (const file of envFiles) {
  envSiteUrl = await readEnvFile(join(projectRoot, file))
  if (envSiteUrl) break
}
const rawSiteUrl = (process.env.VITE_SITE_URL || envSiteUrl).trim()
let siteUrl = ''
if (rawSiteUrl) {
  let parsed
  try {
    parsed = new URL(rawSiteUrl)
  } catch {
    throw new Error('VITE_SITE_URL must be a valid HTTPS origin, e.g. https://your-domain.com')
  }
  if (parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.search || parsed.hash || parsed.username || parsed.password) {
    throw new Error('VITE_SITE_URL must be an HTTPS origin only (no path, query, credentials or fragment).')
  }
  siteUrl = parsed.origin
}

const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const slugify = value => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ElectronicsStore',
  name: business.name,
  description: 'Electronics retailer in Chittagong, Bangladesh.',
  ...(siteUrl ? { url: siteUrl } : {}),
  telephone: business.mobileTel,
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.streetAddress,
    addressLocality: business.address.addressLocality,
    postalCode: business.address.postalCode,
    addressCountry: business.address.addressCountry,
  },
  openingHours: 'Mo-Su 00:00-23:59',
  sameAs: [business.tiktokUrl],
}

const routes = [
  { route: '', title: 'EVER GADGET | Electronics in Chittagong, Bangladesh', description: 'Explore gadgets and electronics at EVER GADGET, Rezwan Complex, Reazuddin Bazar, Chittagong.', type: 'website', business: true },
  { route: 'shop', title: 'Shop gadgets and electronics | EVER GADGET', description: 'Browse the EVER GADGET catalogue of electronics and accessories. Confirm current pricing and availability with the store.', type: 'website' },
  { route: 'find-gadget', title: 'Find a gadget | EVER GADGET', description: 'Explore catalogue products by budget, use and brand at EVER GADGET.', type: 'website' },
  { route: 'info/contact', title: 'Contact EVER GADGET | Chittagong', description: 'Contact EVER GADGET by phone, email or WhatsApp, or find the supplied business address in Reazuddin Bazar, Chittagong.', type: 'website', business: true },
  { route: 'info/shipping', title: 'Delivery information | EVER GADGET', description: 'Contact EVER GADGET to confirm delivery availability, charges and timing.', type: 'website' },
  { route: 'info/returns', title: 'Returns and warranty information | EVER GADGET', description: 'Contact EVER GADGET to confirm applicable product return, replacement and warranty terms.', type: 'website' },
  { route: 'info/faq', title: 'Frequently asked questions | EVER GADGET', description: 'Information about product enquiries, availability, delivery and demo checkout limitations.', type: 'website' },
]

const publicRoutes = new Set(routes.map(item => item.route))
for (const match of productsSource.matchAll(/\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)'/g)) {
  const [, slug, name] = match
  const route = `category/${slug}`
  routes.push({
    route,
    title: `${name} | EVER GADGET`,
    description: `Browse the ${name.toLowerCase()} catalogue at EVER GADGET. Confirm current product details with the store.`,
    type: 'website',
  })
  publicRoutes.add(route)
}

for (const match of productsSource.matchAll(/^\s*\['([^']+)',\s*'([^']+)',\s*'([^']+)',\s*(\d+),/gm)) {
  const [, name, brand, category] = match
  const route = `product/${slugify(name)}`
  // Do not publish mock prices, stock, ratings, review counts or offers as structured data.
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    category,
    ...(brand && brand !== 'Select' ? { brand: { '@type': 'Brand', name: brand } } : {}),
    ...(siteUrl ? { url: `${siteUrl}/${route}` } : {}),
  }
  routes.push({
    route,
    title: `${name} | EVER GADGET`,
    description: `Product catalogue information for ${name} at EVER GADGET. Confirm current price and availability with the store.`,
    type: 'product',
    product: productSchema,
  })
  publicRoutes.add(route)
}

// These are application/customer-session routes, not public search landing pages.
const privateRoutes = [
  { route: 'search', title: 'Search | EVER GADGET', description: 'Search the EVER GADGET catalogue.', type: 'website' },
  { route: 'wishlist', title: 'Wishlist | EVER GADGET', description: 'Saved products in this browser session.', type: 'website', noindex: true },
  { route: 'cart', title: 'Shopping bag | EVER GADGET', description: 'Review the items in your shopping bag.', type: 'website', noindex: true },
  { route: 'checkout', title: 'Checkout demo | EVER GADGET', description: 'Demonstration checkout only; no payment or live order is submitted.', type: 'website', noindex: true },
  { route: 'compare', title: 'Compare products | EVER GADGET', description: 'Compare catalogue product information.', type: 'website', noindex: true },
  { route: 'order', title: 'Demo order tracking | EVER GADGET', description: 'Local demonstration order timeline.', type: 'website', noindex: true },
]
for (const item of privateRoutes) routes.push({ ...item, noindex: true })

for (const item of routes) {
  const routePath = item.route ? `/${item.route}` : '/'
  const canonical = siteUrl && !item.noindex ? `<link rel="canonical" href="${siteUrl}${routePath}" />` : ''
  const robots = item.noindex ? '<meta name="robots" content="noindex, nofollow" data-route-managed="true" />' : ''
  const jsonLdObjects = [
    item.business ? businessSchema : null,
    item.product ?? null,
  ].filter(Boolean)
  const jsonLd = jsonLdObjects.map(schema =>
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`
  ).join('\n')
  const ogUrl = siteUrl && !item.noindex ? `<meta property="og:url" content="${siteUrl}${routePath}" />` : ''
  const head = `<title>${escapeHtml(item.title)}</title>
    <meta name="description" content="${escapeHtml(item.description)}" />
    ${robots}
    ${canonical}
    <meta property="og:site_name" content="EVER GADGET" />
    <meta property="og:type" content="${item.type === 'product' ? 'product' : 'website'}" />
    <meta property="og:title" content="${escapeHtml(item.title)}" />
    <meta property="og:description" content="${escapeHtml(item.description)}" />
    ${ogUrl}
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(item.title)}" />
    <meta name="twitter:description" content="${escapeHtml(item.description)}" />
    ${jsonLd}`
  const html = template.replace(/<title>[\s\S]*?<\/title>/, head)
  const output = join(distRoot, item.route, 'index.html')
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, html)
}

const sitemapRoutes = routes.filter(item => !item.noindex && publicRoutes.has(item.route))
if (siteUrl) {
  const urls = sitemapRoutes.map(item => `  <url><loc>${siteUrl}${item.route ? `/${item.route}` : '/'}</loc></url>`).join('\n')
  await writeFile(join(distRoot, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
const robots = [
  'User-agent: *',
  'Allow: /',
  'Disallow: /search',
  'Disallow: /wishlist',
  'Disallow: /cart',
  'Disallow: /checkout',
  'Disallow: /compare',
  'Disallow: /order/',
  ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : []),
  '',
].join('\n')
await writeFile(join(distRoot, 'robots.txt'), robots)
console.log(`Generated ${routes.length} route metadata shells, ${sitemapRoutes.length} public sitemap entries${siteUrl ? ' and sitemap.xml' : ' (canonical URLs and sitemap are deferred until VITE_SITE_URL is configured)'}.`)
