import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const distRoot = join(projectRoot, 'dist')
const template = await readFile(join(distRoot, 'index.html'), 'utf8')
const business = JSON.parse(await readFile(join(projectRoot, 'src/data/business.json'), 'utf8'))

const literalValue = node => {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isNumericLiteral(node)) return Number(node.text)
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false
  if (node.kind === ts.SyntaxKind.NullKeyword) return null
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(literalValue)
  if (ts.isObjectLiteralExpression(node)) {
    const result = {}
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) continue
      const key = ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) ? property.name.text : null
      if (key !== null) result[key] = literalValue(property.initializer)
    }
    return result
  }
  if (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node)) return literalValue(node.expression)
  throw new Error(`Unsupported catalogue syntax in SEO extraction: ${node.getText()}`)
}
const readExportedArray = async (relativePath, variableName) => {
  const source = await readFile(join(projectRoot, relativePath), 'utf8')
  const file = ts.createSourceFile(relativePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
  let value
  const visit = node => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === variableName && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      value = literalValue(node.initializer)
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  if (!value) throw new Error(`Could not read ${variableName} from ${relativePath}`)
  return value
}
const products = await readExportedArray('src/data/products.ts', 'products')
const taxonomy = await readExportedArray('src/data/taxonomy.ts', 'taxonomy')

const readEnvFile = async path => {
  const content = await readFile(path, 'utf8').catch(() => '')
  const match = content.match(/^\s*VITE_SITE_URL\s*=\s*(.*?)\s*$/m)
  return match?.[1]?.replace(/^(['"])(.*)\1$/, '$2') ?? ''
}
let rawSiteUrl = process.env.VITE_SITE_URL || ''
for (const file of ['.env.production.local', '.env.local', '.env.production', '.env']) {
  if (!rawSiteUrl) rawSiteUrl = await readEnvFile(join(projectRoot, file))
}
let siteUrl = ''
if (rawSiteUrl.trim()) {
  let parsed
  try { parsed = new URL(rawSiteUrl.trim()) } catch { throw new Error('VITE_SITE_URL must be a valid HTTPS origin, e.g. https://your-domain.com') }
  if (parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.search || parsed.hash || parsed.username || parsed.password) {
    throw new Error('VITE_SITE_URL must be an HTTPS origin only (no path, query, credentials or fragment).')
  }
  siteUrl = parsed.origin
}

const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ElectronicsStore',
  name: business.name,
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
  sameAs: [business.tiktokUrl],
}
const routes = [
  { route: '', title: 'EVER GADGET | Electronics in Chittagong, Bangladesh', description: 'Explore gadgets and electronics at EVER GADGET, Rezwan Complex, Reazuddin Bazar, Chittagong.', type: 'website', business: true },
  { route: 'shop', title: 'Shop gadgets and electronics | EVER GADGET', description: 'Browse the EVER GADGET catalogue. Confirm current product details with the store.', type: 'website' },
  { route: 'categories', title: 'Product categories | EVER GADGET', description: 'Browse Mobile & Audio, Computer & Gaming, Smart Devices & Security, and Home, Personal Care & Electrical.', type: 'website' },
  { route: 'find-gadget', title: 'Find a gadget | EVER GADGET', description: 'Explore catalogue products by budget, use and brand at EVER GADGET.', type: 'website' },
  { route: 'info/contact', title: 'Contact EVER GADGET | Chittagong', description: 'Contact EVER GADGET by phone, email or WhatsApp.', type: 'website', business: true },
  { route: 'info/shipping', title: 'Delivery information | EVER GADGET', description: 'Contact EVER GADGET to confirm delivery availability, charges and timing.', type: 'website' },
  { route: 'info/returns', title: 'Returns and warranty information | EVER GADGET', description: 'Contact EVER GADGET to confirm applicable product terms.', type: 'website' },
  { route: 'info/faq', title: 'Frequently asked questions | EVER GADGET', description: 'Information about product enquiries, availability, delivery and demo checkout limitations.', type: 'website' },
]
const publicRoutes = new Set(routes.map(item => item.route))
const categoryIndex = new Map(taxonomy.map(category => [category.slug, category]))
const typeIndex = new Map(taxonomy.flatMap(category => category.groups.flatMap(group => group.types.map(type => [type.slug, { ...type, group, category }]))) )
for (const category of taxonomy) {
  const route = `category/${category.slug}`
  routes.push({ route, title: `${category.name} | EVER GADGET`, description: `Browse ${category.name.toLowerCase()} at EVER GADGET. Confirm current product details with the store.`, type: 'website' })
  publicRoutes.add(route)
}
for (const product of products) {
  const category = categoryIndex.get(product.category)
  const type = typeIndex.get(product.type)
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    category: [category?.name, type?.group.name, type?.name].filter(Boolean).join(' > '),
    ...(product.brand && product.brand !== 'Select' ? { brand: { '@type': 'Brand', name: product.brand } } : {}),
    ...(siteUrl ? { url: `${siteUrl}/product/${product.slug}` } : {}),
  }
  const route = `product/${product.slug}`
  routes.push({ route, title: `${product.name} | EVER GADGET`, description: `Catalogue information for ${product.name} at EVER GADGET. Confirm current price and availability with the store.`, type: 'product', product: productSchema })
  publicRoutes.add(route)
}
const legacy = {
  smartphones: '/category/mobile-audio?type=smartphones',
  laptops: '/category/computer-gaming?type=laptops',
  tablets: '/category/mobile-audio?type=tablets',
  smartwatches: '/category/smart-security?type=smart-watches',
  headphones: '/category/mobile-audio?group=earphones-headphones',
  speakers: '/category/mobile-audio?group=speakers-microphones',
  gaming: '/category/computer-gaming?group=gaming-gear',
  'keyboards-mice': '/category/computer-gaming?group=input-peripherals',
  cameras: '/category/smart-security?type=digital-action-cameras',
  'smart-home': '/category/smart-security?group=smart-home',
  power: '/category/mobile-audio?group=charging-power',
  accessories: '/category/mobile-audio',
}
for (const [oldSlug, target] of Object.entries(legacy)) {
  const route = `category/${oldSlug}`
  routes.push({ route, title: 'Category moved | EVER GADGET', description: 'This category has moved to the updated EVER GADGET catalogue.', type: 'website', noindex: true, redirectTo: target })
}

const privateRoutes = [
  { route: 'search', title: 'Search | EVER GADGET', description: 'Search the EVER GADGET catalogue.', type: 'website', noindex: true },
  { route: 'wishlist', title: 'Saved products | EVER GADGET', description: 'Saved products in this browser.', type: 'website', noindex: true },
  { route: 'cart', title: 'Shopping cart | EVER GADGET', description: 'Review items in your shopping cart.', type: 'website', noindex: true },
  { route: 'checkout', title: 'Checkout demo | EVER GADGET', description: 'Demonstration checkout only; no payment or live order is submitted.', type: 'website', noindex: true },
  { route: 'compare', title: 'Compare products | EVER GADGET', description: 'Compare catalogue product information.', type: 'website', noindex: true },
  { route: 'order', title: 'Demo order tracking | EVER GADGET', description: 'Local demonstration order timeline.', type: 'website', noindex: true },
]
routes.push(...privateRoutes)

for (const item of routes) {
  const routePath = item.route ? `/${item.route}` : '/'
  const canonicalTarget = item.redirectTo ? `${siteUrl}${item.redirectTo}` : `${siteUrl}${routePath}`
  const canonical = siteUrl && !item.noindex ? `<link rel="canonical" href="${canonicalTarget}" />` : ''
  const robots = item.noindex ? '<meta name="robots" content="noindex, nofollow" data-route-managed="true" />' : ''
  const refresh = item.redirectTo ? `<meta http-equiv="refresh" content="0;url=${escapeHtml(item.redirectTo)}" />` : ''
  const jsonLdObjects = [item.business ? businessSchema : null, item.product ?? null].filter(Boolean)
  const jsonLd = jsonLdObjects.map(schema => `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`).join('\n')
  const head = `<title>${escapeHtml(item.title)}</title>
    <meta name="description" content="${escapeHtml(item.description)}" />
    ${robots}
    ${canonical}
    ${refresh}
    <meta property="og:site_name" content="EVER GADGET" />
    <meta property="og:type" content="${item.type === 'product' ? 'product' : 'website'}" />
    <meta property="og:title" content="${escapeHtml(item.title)}" />
    <meta property="og:description" content="${escapeHtml(item.description)}" />
    ${siteUrl && !item.noindex ? `<meta property="og:url" content="${siteUrl}${routePath}" />` : ''}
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
const robots = ['User-agent: *', 'Allow: /', 'Disallow: /search', 'Disallow: /wishlist', 'Disallow: /cart', 'Disallow: /checkout', 'Disallow: /compare', 'Disallow: /order/', ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : []), ''].join('\n')
await writeFile(join(distRoot, 'robots.txt'), robots)
console.log(`Generated ${routes.length} route metadata shells, ${sitemapRoutes.length} public sitemap entries${siteUrl ? ' and sitemap.xml' : ' (canonical URLs and sitemap deferred until VITE_SITE_URL is configured)'}.`)
