import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
const root = new URL('../', import.meta.url)
const read = path => readFile(new URL(path, root), 'utf8')
const checks = []
const assert = (name, pass, detail = '') => checks.push({ name, pass, detail })
const [base, motion, hero, header, tabs, app, categories, productGallery, seoScript, productCard, cart, checkout, engagement, compare, quiz, predictive, tracking, cartFlight, flightCss, imageHelper, productImage, catalog, headerComponent, bottomSheet, skeleton, pwaPrompt, walletStack, viteConfig, packageJson, heroCss, categoryCss, tokens] = await Promise.all([
  read('src/styles/base.css'), read('src/styles/motion.css'), read('src/styles/hero.css'),
  read('src/styles/header.css'), read('src/styles/mobile-tabs.css'), read('src/App.tsx'),
  read('src/components/Categories.tsx'), read('src/components/ProductGallery.tsx'), read('scripts/prerender-seo.mjs'),
  read('src/components/ProductCard.tsx'), read('src/pages/Cart.tsx'), read('src/pages/Checkout.tsx'), read('src/components/ProductEngagement.tsx'),
  read('src/pages/Compare.tsx'), read('src/pages/FindGadget.tsx'), read('src/components/PredictiveSearch.tsx'), read('src/pages/OrderTracking.tsx'), read('src/components/CartFlyToBag.tsx'), read('src/styles/cart-flight.css'), read('src/lib/image.ts'), read('src/components/ProductImage.tsx'), read('src/pages/Catalog.tsx'),
  read('src/components/Header.tsx'), read('src/components/BottomSheet.tsx'), read('src/components/PageSkeleton.tsx'), read('src/components/PWAInstallPrompt.tsx'), read('src/components/WalletCategoryStack.tsx'),
  read('vite.config.ts'), read('package.json'), read('src/styles/hero.css'), read('src/styles/category-browser.css'), read('src/styles/tokens.css'),
])
const allCss = await readdir(new URL('src/styles/', root))
let backdropFiles = []
for (const file of allCss.filter(name => name.endsWith('.css'))) {
  const content = await read(`src/styles/${file}`)
  if (/backdrop-filter\s*:/.test(content)) backdropFiles.push(file)
}
assert('Backdrop filters limited to header and mobile tab bar', backdropFiles.every(file => ['header.css', 'mobile-tabs.css'].includes(file)) && backdropFiles.includes('header.css') && backdropFiles.includes('mobile-tabs.css'), backdropFiles.join(', '))
assert('Global visible keyboard focus indicator', /:focus-visible\s*\{/.test(base))
assert('Reduced motion disables reveal/tilt motion', /prefers-reduced-motion:\s*reduce/.test(motion) && /\[data-tilt\]\s*\{\s*transform:\s*none/.test(motion))
const token = name => tokens.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1]
const luminance = hex => { const values = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4); return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2] }
const contrast = (a, b) => { const values = [luminance(a), luminance(b)].sort((x, y) => y - x); return (values[0] + 0.05) / (values[1] + 0.05) }
const bg = token('--color-bg'), mainText = token('--color-text'), mutedText = token('--color-muted')
assert('Text and muted token contrast meet WCAG AA against main background', !!(bg && mainText && mutedText) && contrast(mainText, bg) >= 4.5 && contrast(mutedText, bg) >= 4.5, bg && mainText && mutedText ? `main ${contrast(mainText, bg).toFixed(2)}:1; muted ${contrast(mutedText, bg).toFixed(2)}:1` : 'missing palette tokens')
assert('Hero has reduced-motion mode', /prefers-reduced-motion:\s*reduce/.test(hero))
assert('Mobile tabs have keyboard focus and reduced motion', /:focus-visible/.test(tabs) && /prefers-reduced-motion:\s*reduce/.test(tabs))
assert('Phase 4/5 routes retained', /path="\/compare"/.test(app) && /path="\/find-gadget"/.test(app) && /path="\/order\/:id"/.test(app))
assert('Product gallery exposes keyboard and zoom controls', /onKeyDown/.test(productGallery) && /aria-label/.test(productGallery) && /setZoomScale/.test(productGallery))
assert('Category carousel reduced motion support', /useReducedMotion/.test(categories) && /ArrowLeft/.test(categories))
assert('SEO shell generator avoids a fabricated canonical host', /VITE_SITE_URL/.test(seoScript) && !/evergadget\.example/.test(seoScript))
assert('Scrolling hero/category layers avoid blur filters', !/filter:\s*blur\(/.test(heroCss + categoryCss))
assert('P6-01 long-press quick view and swipe-to-wishlist', /560/.test(productCard) && /toggleWishlist/.test(productCard) && /setQuickViewOpen\(true\)/.test(productCard))
assert('P6-01 fly-to-bag event has an actual reduced-motion-aware animation listener', /ever-gadget:fly-to-bag/.test(cartFlight) && /requestAnimationFrame/.test(cartFlight) && /useReducedMotion/.test(cartFlight) && /\.cart-flight\.is-moving/.test(flightCss))
assert('P6-03 cart district delivery estimate', /deliveryCharge/.test(cart) && /Demo delivery estimate/.test(cart))
assert('P6-04 checkout validation and demo order flow', /BD_PHONE/.test(checkout) && /createDemoOrder/.test(checkout) && /bkash/.test(checkout) && /nagad/.test(checkout))
assert('P6-02 gallery frame controls and pinch scaling source', /frames.length > 1/.test(productGallery) && /setZoomScale/.test(productGallery))
assert('P6-02 drag rotates through supplied 360-degree frames', /drag.current.last/.test(productGallery) && /frames.length >= 4/.test(productGallery) && /360-degree product viewer/.test(productGallery))
assert('P7-01 unverified warranty UI is withheld; P7-06 EMI estimator remains', !/WarrantyTools|product\.warranty/.test(engagement) && /EmiCalculator/.test(engagement))
assert('P7-02 WhatsApp and optional Messenger contact', /wa.me/.test(engagement) && /VITE_MESSENGER_URL/.test(engagement))
assert('P7-03 gadget finder quiz', /useCases/.test(quiz) && /recommendations/.test(quiz))
assert('P7-04 comparison matrix', /compare-table/.test(compare) && /specs/.test(compare))
assert('P7-05 predictive search with Bangla and English voice', /bn-BD/.test(predictive) && /en-US/.test(predictive) && /recentSearches/.test(predictive))
assert('P7-05 voice recognition is stopped on close/unmount', /recognitionRef/.test(predictive) && /active\.stop\(\)/.test(predictive) && /active\.onresult = null/.test(predictive))
assert('P6-01 long-press timer is cleared on unmount', /useEffect\(\(\) => \(\) =>/.test(productCard) && /clearTimeout\(gesture\.current\.timer\)/.test(productCard))
assert('P7-07 order timeline and local alert subscription', /tracking-timeline/.test(tracking) && /addAlertSubscription/.test(engagement))
const pkg = JSON.parse(packageJson)
assert('Required dependencies declared', pkg.dependencies?.['embla-carousel-react'] && pkg.devDependencies?.['vite-plugin-pwa'])
assert('PWA uses official plugin', /VitePWA\(/.test(viteConfig) && /generateSW/.test(viteConfig))
assert('Approved local images load while remote images are HTTPS/host restricted and opt-in', /REMOTE_IMAGES && isApprovedRemoteImage\(url\)/.test(imageHelper) && /url\.startsWith\('\/'\)/.test(imageHelper) && /canLoadImage\(product\.image\)/.test(productImage) && /canLoadImage\(category\.image\)/.test(catalog))
assert('Demo delivery and enquiry-only contact boundaries are explicit', /DEMO ONLY/.test(await read('src/data/districts.ts')) && /Demo delivery estimate/.test(cart + checkout) && /WhatsApp enquiry/.test(engagement) && /wa\.me/.test(engagement) && /No order is sent to the store/.test(checkout))
assert('Environment template contains no fabricated integration endpoints', /^VITE_WHATSAPP_NUMBER=\s*$/m.test(await read('.env.example')) && /^VITE_MESSENGER_URL=\s*$/m.test(await read('.env.example')) && /^VITE_SITE_URL=\s*$/m.test(await read('.env.example')))
assert('P8-04 SEO generator emits Product JSON-LD and conditional sitemap', /application\/ld\+json/.test(seoScript) && /if \(siteUrl\)/.test(seoScript) && /sitemap\.xml/.test(seoScript))
assert('P4-01 mobile navigation and live bag count source', /aria-label="Mobile navigation"/.test(await read('src/components/MobileTabBar.tsx')) && /useCartCount/.test(await read('src/components/MobileTabBar.tsx')))
assert('P4-02 scroll-aware header preserves focused/menu controls', /requestAnimationFrame/.test(headerComponent) && /passive: true/.test(headerComponent) && /headerHidden/.test(headerComponent) && /inert=\{headerHidden\}/.test(headerComponent))
assert('P4-03 route transitions respect reduced motion', /AnimatePresence/.test(app) && /navigationType === 'POP'/.test(app) && /reduceMotion/.test(app))
assert('P4-04 bottom sheet focus, Escape, scroll lock and restoration', /aria-modal/.test(bottomSheet) && /event.key === 'Escape'/.test(bottomSheet) && /document.body.style.overflow = 'hidden'/.test(bottomSheet) && /previousFocus\?\.focus/.test(bottomSheet))
assert('P4-05 lazy route skeleton has live loading semantics', /Suspense fallback=\{<PageSkeleton/.test(app) && /role="status"/.test(skeleton) && /aria-live="polite"/.test(skeleton))
assert('P4-06 PWA install and manual service-worker registration source', /navigator.serviceWorker.register\('\/sw.js'\)/.test(pwaPrompt) && /beforeinstallprompt/.test(pwaPrompt) && /injectRegister: false/.test(viteConfig))
assert('P5-01 Embla carousel configuration and event synchronization', /useEmblaCarousel/.test(categories) && /loop: true/.test(categories) && /selectedScrollSnap/.test(categories) && /scrollNext/.test(categories))
assert('P5-02 selected category details and product strip', /selectedCategory/.test(categories) && /category-mini-strip/.test(categories) && /slice\(0, 3\)/.test(categories))
assert('P5-03 expandable category sleeve and shared layout ID', /category-cover__sleeve/.test(categories) && /aria-expanded/.test(categories) && /layoutId=/.test(categories) && /LayoutGroup/.test(app))
assert('P5-04 category keyboard and reduced-motion accessibility', /ArrowLeft/.test(categories) && /ArrowRight/.test(categories) && /useReducedMotion/.test(categories) && /aria-roledescription="carousel"/.test(categories))
assert('P5-05 wallet category backup variant retained', /getBrowserVariant/.test(categories) && /WalletCategoryStack/.test(categories) && /wallet-category__deck/.test(walletStack))
const heroSource = await read('src/components/Hero.tsx')
const heroData = await read('src/data/hero-products.ts')
const featuredSource = await read('src/components/Featured.tsx')
const heroStyles = await read('src/styles/hero.css')
assert('Homepage hero removes decorative copy, floating chips and ghost wordmark', !/THE NEW ERA OF PERSONAL TECH|DESIGNED TO INSPIRE|SCROLL TO FEEL THE DIFFERENCE|hero__float-chip|hero__wordmark|hero__scroll-note|hero__desktop-progress|hero__mobile-progress/.test(heroSource) && !/IMMERSIVE AUDIO|ACTIVE NOISE CONTROL|SPATIAL AUDIO/.test(heroData))
assert('Homepage hero keeps product navigation and both customer CTAs', /Previous featured product/.test(heroSource) && /Next featured product/.test(heroSource) && /Discover \{active\.title\}/.test(heroSource) && /Explore all gadgets/.test(heroSource))
assert('Homepage featured section removes generic eyebrow and swipe micro-copy', !/THE OBJECTS OF DESIRE|SWIPE TO DISCOVER MORE/.test(featuredSource))
assert('Hero styling no longer defines decorative orbits, halos, chips or progress indicators', !/hero__orbit|hero__float-chip|hero__wordmark|hero__progress|hero__scroll-note|hero__product-halo/.test(heroStyles))
const promoSource = await read('src/components/Promo.tsx')
const categorySource = await read('src/components/Categories.tsx')
assert('Homepage promo removes ornamental 3D artwork and generic slogan labels', !/promo__art|THE EVER GADGET DIFFERENCE|A whole new perspective|Explore the universe/.test(promoSource))
assert('Homepage category cards remove duplicate decorative numbering and micro-labels', !/category-cover__index|category-cover__reflection|category-cover__floor|category-cover__eyebrow|CURATED FOR THE CURIOUS/.test(categorySource))

const business = JSON.parse(await read('src/data/business.json'))
const brand = await read('src/components/Brand.tsx')
const brandConfig = await read('src/config/brand.ts')
const contactPage = await read('src/pages/Info.tsx')
const footer = await read('src/components/Footer.tsx')
const store = await read('src/store/useStore.ts')
const productPage = await read('src/pages/ProductPage.tsx')
const comparePage = await read('src/pages/Compare.tsx')
const robots = await read('public/robots.txt')
const apache = await read('public/.htaccess')
const redirects = await read('public/_redirects')
const hostHeaders = await read('public/_headers')
assert('Official business identity is centralized and complete', business.name === 'EVER GADGET' && business.mobileTel === '+8801806403829' && business.whatsappDigits === '8801311806156' && business.email === 'ever.gadget.ctg1@gmail.com' && business.address.display === 'Rezwan Complex (2nd Floor), Reazuddin Bazar, Chittagong 1100, Bangladesh')
assert('Contact page exposes functional phone, email, WhatsApp, TikTok and map search links', /tel:\$\{business\.mobileTel\}/.test(contactPage) && /mailto:\$\{business\.email\}/.test(contactPage) && /business\.whatsappUrl/.test(contactPage) && /business\.tiktokUrl/.test(contactPage) && /business\.recommendationInformation/.test(contactPage) && /google\.com\/maps\/search/.test(contactPage))
assert('Footer uses official business details and has no fake social/newsletter links', /business\.mobileTel/.test(footer) && /business\.whatsappUrl/.test(footer) && /business\.tiktokUrl/.test(footer) && !/Instagram|Facebook|Youtube|newsletter/.test(footer))
assert('Central brand renderer supports optional owner logo and text fallback', /BRAND_LOGO_PATH/.test(brand) && /EVER <b>GADGET<\/b>/.test(brand) && /startsWith\('\/'\)/.test(brandConfig))
assert('No customer PII or alert email is persisted in browser storage', /gadgetverse-store-v3/.test(store) && /gadgetverse-store-v2/.test(store) && /removeItem/.test(store) && !/demoOrders: s\.demoOrders|alertSubscriptions: s\.alertSubscriptions/.test(store))
assert('Unverified product ratings, stock counts and warranty promises are not displayed', !/product\.rating|product\.reviews|product\.stock|product\.warranty/.test(productPage + comparePage + productCard) && !/product\.badge/.test(productCard))
assert('Private/session routes are excluded from crawler access', /Disallow: \/cart/.test(robots) && /Disallow: \/checkout/.test(robots) && /Disallow: \/order\//.test(robots) && /noindex, nofollow/.test(app))
assert('Static hosting fallbacks are present for Apache and Netlify-compatible hosts', /RewriteRule \^ index\.html \[L\]/.test(apache) && /\* \/index\.html 200/.test(redirects) && /X-Content-Type-Options/.test(hostHeaders) && /max-age=31536000/.test(hostHeaders))
assert('SEO structured data excludes mock offers, ratings and review claims', /ElectronicsStore/.test(seoScript) && /'@type': 'Product'/.test(seoScript) && !/aggregateRating|offers:|InStock/.test(seoScript))
assert('Production deployment guide documents root-domain static deployment and owner inputs', /VITE_SITE_URL/.test(await read('docs/DEPLOYMENT.md')) && /cPanel/.test(await read('docs/DEPLOYMENT.md')) && /owner-supplied items/.test(await read('docs/DEPLOYMENT.md')))

let failed = 0
for (const check of checks) {
  console.log(`${check.pass ? 'PASS' : 'FAIL'} ${check.name}${check.detail ? ` — ${check.detail}` : ''}`)
  if (!check.pass) failed++
}
console.log(`\n${checks.length - failed}/${checks.length} static UI checks passed.`)
if (failed) process.exitCode = 1
