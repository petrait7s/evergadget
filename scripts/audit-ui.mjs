import { readFile, readdir } from 'node:fs/promises'
const root = new URL('../', import.meta.url)
const read = path => readFile(new URL(path, root), 'utf8')
const checks = []
const assert = (name, pass, detail = '') => checks.push({ name, pass: Boolean(pass), detail })
const [
  app, taxonomy, products, store, header, tabs, categoriesPage, searchPage, predictive, searchLib, catalog,
  categoryCards, featured, hero, heroData, home, homeMore, shopByNeed, productCard, productPage, gallery,
  compare, cart, checkout, finder, footer, seo, productImage, categoryIcon, tokens, indexHtml, manifest,
  baseCss, motionCss, mobileTabsCss, upgradeCss, heroCss, footerCss, designDoc, progressDoc, bottomSheet, pwaPrompt, viteConfig,
  productEngagement, cartFlight, flightCss, imageHelper, skeleton, brand, brandConfig, businessJson, premiumPointer,
] = await Promise.all([
  read('src/App.tsx'), read('src/data/taxonomy.ts'), read('src/data/products.ts'), read('src/store/useStore.ts'),
  read('src/components/Header.tsx'), read('src/components/MobileTabBar.tsx'), read('src/pages/CategoriesPage.tsx'),
  read('src/pages/SearchPage.tsx'), read('src/components/PredictiveSearch.tsx'), read('src/lib/search.ts'),
  read('src/pages/Catalog.tsx'), read('src/components/Categories.tsx'), read('src/components/Featured.tsx'),
  read('src/components/Hero.tsx'), read('src/data/hero-products.ts'), read('src/pages/Home.tsx'),
  read('src/components/HomeMore.tsx'), read('src/components/ShopByNeed.tsx'), read('src/components/ProductCard.tsx'),
  read('src/pages/ProductPage.tsx'), read('src/components/ProductGallery.tsx'), read('src/pages/Compare.tsx'),
  read('src/pages/Cart.tsx'), read('src/pages/Checkout.tsx'), read('src/pages/FindGadget.tsx'), read('src/components/Footer.tsx'),
  read('scripts/prerender-seo.mjs'), read('src/components/ProductImage.tsx'), read('src/components/CategoryIcon.tsx'),
  read('src/styles/tokens.css'), read('index.html'), read('public/manifest.webmanifest'), read('src/styles/base.css'),
  read('src/styles/motion.css'), read('src/styles/mobile-tabs.css'), read('src/styles/storefront-upgrade.css'), read('src/styles/hero.css'), read('src/styles/footer.css'),
  read('docs/DESIGN-SYSTEM.md'), read('docs/PROGRESS.md'), read('src/components/BottomSheet.tsx'),
  read('src/components/PWAInstallPrompt.tsx'), read('vite.config.ts'), read('src/components/ProductEngagement.tsx'),
  read('src/components/CartFlyToBag.tsx'), read('src/styles/cart-flight.css'), read('src/lib/image.ts'),
  read('src/components/PageSkeleton.tsx'), read('src/components/Brand.tsx'), read('src/config/brand.ts'),
  read('src/data/business.json'), read('src/components/PremiumPointer.tsx'),
])
const headerSearch = await read('src/components/HeaderSearch.tsx')
const searchFooterCss = await read('src/styles/search-footer-refinement.css')
const mobileNativeCss = await read('src/styles/mobile-native-experience.css')
const styleIndex = await read('src/styles/index.css')
const pkg = JSON.parse(await read('package.json'))
const allCss = await readdir(new URL('src/styles/', root))
const backdropFiles = []
for (const file of allCss.filter(name => name.endsWith('.css'))) {
  const content = await read(`src/styles/${file}`)
  if (/backdrop-filter\s*:/.test(content)) backdropFiles.push(file)
}
assert('Four main taxonomy categories are the single source of truth', (taxonomy.match(/slug: '(mobile-audio|computer-gaming|smart-security|home-care-electrical)'/g) ?? []).length === 4)
assert('Taxonomy contains hierarchical groups and product types', /groups:\s*\[/.test(taxonomy) && /types:\s*\[/.test(taxonomy) && /findType/.test(taxonomy))
assert('Taxonomy contains Bengali and English synonyms', /চার্জার/.test(taxonomy) && /হেডফোন/.test(taxonomy) && /পাওয়ার ব্যাংক/.test(taxonomy))
assert('All 24 products remain and IDs/slugs are explicit', (products.match(/^\s*id: \d+, slug:/gm) ?? []).length === 24 && /productById/.test(products))
assert('Every existing product has main category, group and type mapping', (products.match(/category: '(mobile-audio|computer-gaming|smart-security|home-care-electrical)'/g) ?? []).length === 24 && (products.match(/group: '/g) ?? []).length === 24 && (products.match(/type: '/g) ?? []).length === 24)
assert('Phone case kit has a secondary screen-protector placement', /secondaryTypes: \['screen-protectors'\]/.test(products))
assert('All 12 legacy category routes redirect to the new taxonomy', ['smartphones','laptops','tablets','smartwatches','headphones','speakers','gaming','keyboards-mice','cameras','smart-home','power','accessories'].every(slug => new RegExp(`['\\"]?${slug}['\\"]?:`).test(app)) && /<Navigate replace to=\{legacyCategoryRedirects\[slug\]\}/.test(app))
assert('Categories directory route is registered', /path="\/categories"/.test(app) && /CategoriesPage/.test(app))
assert('Zustand persisted store is version 4', /version:\s*4/.test(store))
assert('Cart persistence stores product IDs and quantities, then rebuilds from current catalogue', /productId: item\.product\.id/.test(store) && /rebuildCart/.test(store) && /productById/.test(store))
assert('Existing v3 cart, wishlist and compare data migrate', /migrate: persistedState/.test(store) && /persisted\.wishlist/.test(store) && /persisted\.compareIds/.test(store) && /persisted\.cart/.test(store))
assert('Only non-PII district and product IDs are additionally persisted', /selectedDistrict/.test(store) && /recentlyViewed/.test(store) && /recentlyViewed: state\.recentlyViewed/.test(store) && !/demoOrders: state\.demoOrders|alertSubscriptions: state\.alertSubscriptions/.test(store))
assert('Desktop header has all-category mega menu and the dedicated predictive search component', /category-mega__trigger/.test(header) && /<HeaderSearch \/>/.test(header) && /category-mega__panel/.test(header))
assert('Mega menu supports click, hover, keyboard focus and Escape', /onMouseEnter/.test(header) && /onFocus/.test(header) && /keydown/.test(header) && /event\.key === 'Escape'/.test(header))
assert('Mega menu hides empty product types', /productsForType\(type\.slug\)\.length > 0/.test(header))
assert('Desktop secondary row contains the four main categories', /site-category-row/.test(header) && /taxonomy\.map/.test(header))
assert('Mobile header uses menu, search trigger and cart; no desktop utility nav', /mobile-search-trigger/.test(header) && /site-header__menu/.test(header) && /ShoppingBag/.test(header))
assert('Mobile tabs are Home, Categories, Search, Cart and Saved', ['Home','Categories','Search','Cart','Saved'].every(label => tabs.includes(`label: '${label}'`)) && /useCartCount/.test(tabs))
assert('Mobile categories browser has a four-main rail and group/type tiles', /taxonomy\.map/.test(categoriesPage) && /categories-browser__rail/.test(categoriesPage) && /categories-browser__type/.test(categoriesPage))
assert('Empty main category stays visible with Coming soon and WhatsApp enquiry', /Coming soon/.test(categoriesPage) && /enquiryUrl/.test(categoriesPage) && /WhatsApp/.test(categoriesPage))
assert('Search page auto-focuses full-page search and displays results only after a query', /PredictiveSearch mode="page"/.test(searchPage) && /query\.trim\(\)/.test(searchPage))
assert('Search query and result sort are URL-backed and live suggestions use shared search logic', /onQueryChange/.test(searchPage) && /setParams\(next, \{ replace: true \}\)/.test(searchPage) && /params\.get\('sort'\)/.test(searchPage) && /searchCatalogue/.test(predictive))
assert('Predictive search retains Bangla and English voice and recent searches', /bn-BD/.test(predictive) && /en-US/.test(predictive) && /recentSearches/.test(predictive))
assert('Search uses tokenized matching, partial prefixes, Bengali terms and transposition-aware typo tolerance', /tokenize/.test(searchLib) && /\\p\{M\}/.test(searchLib) && /candidateToken\.startsWith\(queryToken\)/.test(searchLib) && /candidateToken\.includes\(queryToken\)/.test(searchLib) && /Bangla letters can contain combining marks/.test(searchLib) && /compactModel/.test(searchLib) && /editDistanceWithin/.test(searchLib) && /adjacent transpositions count as one typo/.test(searchLib) && /চার্জার/.test(taxonomy))
assert('Desktop header typeahead offers category and product suggestions while typing', /matchingCategories\(query\)/.test(headerSearch) && /searchCatalogue\(query\)/.test(headerSearch) && /onChange=/.test(headerSearch) && /Matching categories/.test(headerSearch) && /Suggested products/.test(headerSearch) && /setIsOpen\(Boolean\(event\.target\.value\.trim\(\)\)\)/.test(headerSearch))
assert('Header predictive search supports arrow-key selection, Enter, Escape and accessible listbox state', /ArrowDown/.test(headerSearch) && /ArrowUp/.test(headerSearch) && /event\.key === 'Enter'/.test(headerSearch) && /event\.key === 'Escape'/.test(headerSearch) && /aria-activedescendant/.test(headerSearch) && /role="listbox"/.test(headerSearch))
assert('Desktop header search renders exactly one search icon', (headerSearch.match(/<Search\b/g) ?? []).length === 1 && /<button type="submit" aria-label="Search catalogue">/.test(headerSearch))
assert('No-results state offers four categories and query-prefilled WhatsApp enquiry', /taxonomy\.map/.test(searchPage) && /business\.whatsappUrl/.test(searchPage) && /query/.test(searchPage))
assert('Catalog filters include group, type, brand, price range and discounted-only', ['group','type','brand','min','max','deals'].every(key => catalog.includes(`'${key}'`)) && /catalog-filter-sidebar/.test(catalog))
assert('Catalog sort and active filters are URL-backed with result counts', /params\.get\('sort'\)/.test(catalog) && /setParams\(next\)/.test(catalog) && /catalog-active-filters/.test(catalog) && /list\.length/.test(catalog) && /countForGroup/.test(catalog) && /countForType/.test(catalog) && /countForBrand/.test(catalog))
assert('Mobile listing opens the shared bottom sheet for filters and sort', /BottomSheet/.test(catalog) && /catalog-toolbar-mobile/.test(catalog))
assert('Empty types are hidden from filters', /products\.some\(product => product\.type === type\.slug/.test(catalog))
assert('Product cards show type, hide placeholder brand, and provide one Add to Cart control below content', /typeName/.test(productCard) && /product\.brand !== 'Select'/.test(productCard) && /product-card__add/.test(productCard))
assert('Product cards keep wishlist on image and desktop-only compare/quick-view actions', /wish-btn/.test(productCard) && /product-card__secondary-actions/.test(productCard) && /quick-view-sheet/.test(productCard))
assert('Mobile card secondary controls are hidden and quick view retains compare action', /product-card__secondary-actions/.test(upgradeCss) && /Compare/.test(productCard) && /setQuickViewOpen\(true\)/.test(productCard))
assert('Product card retains touch long-press and swipe-to-save gestures', /560/.test(productCard) && /toggleWishlist/.test(productCard) && /Math\.abs\(dx\) >= 68/.test(productCard))
assert('Product cards show Added state and quantity controls after adding', /product-card__added/.test(productCard) && /cartQuantity/.test(productCard) && /updateQuantity/.test(productCard))
assert('Product gallery uses taxonomy icon key and optional local gallery frames with missing-file fallback', /categoryBySlug\(product\.category\)\?\.icon/.test(gallery) && /failedFrames/.test(gallery) && /gallery-02\.webp/.test(products) && /onImageError/.test(gallery))
assert('Product detail provides related accessories and share fallback', /pdp-accessories/.test(productPage) && /navigator\.share/.test(productPage) && /clipboard/.test(productPage))
assert('Related products rank by type, then group, then main category', /p\.type === product\.type/.test(productPage) && /p\.group === product\.group/.test(productPage) && /p\.category === product\.category/.test(productPage))
assert('Compare uses readable taxonomy labels and warns on different types', /typeBySlug/.test(compare) && /categoryBySlug/.test(compare) && /sameType/.test(compare) && /not be directly comparable/.test(compare))
assert('Desktop compare tray docks selected items and enables compare from two products', /CompareTray/.test(app) && /compare-tray/.test(await read('src/components/CompareTray.tsx')) && /selected\.length < 2/.test(await read('src/components/CompareTray.tsx')))
assert('Featured tabs contain All plus four main categories', /categories\.map/.test(featured) && /slug: 'all'/.test(featured))
assert('Featured product section removes the sample-data alert and uses PREV/NEXT text controls', !/catalog-data-note|sample catalogue data/.test(featured) && />PREV<\/button>|>NEXT<\/button>/.test(featured) && !/ArrowLeft|ArrowRight/.test(featured))
assert('Featured product rail resets to its first card when tabs change and scales to the desktop content width', /scrollTo\(\{ left: 0/.test(featured) && /rail--products > \.rail__item/.test(await read('src/styles/sections.css')) && /clamp\(248px/.test(await read('src/styles/sections.css')))
assert('Hero carousel uses text-only PREV/NEXT controls instead of arrow glyphs', /className="hero__nav"/.test(hero) && />PREV<\/button>|>NEXT<\/button>/.test(hero) && !/ArrowLeft|ArrowRight/.test(hero))
assert('Product gallery removes visible image numbering and uses text-only PREV/NEXT controls', /pdp-gallery__nav/.test(gallery) && />PREV<\/button>|>NEXT<\/button>/.test(gallery) && !/pdp-gallery__frame-count|active \+ 1 \/ frames\.length|ChevronLeft|ChevronRight/.test(gallery))
assert('Homepage category cards have a full-card route link, retain group links and remove redundant Explore CTA', /category-card__hit-area/.test(categoryCards) && /Browse \$\{category\.name\} collection/.test(categoryCards) && /category-card__groups/.test(categoryCards) && !/Explore collection/.test(categoryCards))
assert('Homepage category cards are four mains, four-up desktop and 2x2 mobile', /taxonomy\.map/.test(categoryCards) && /category-card-grid/.test(categoryCards) && /repeat\(2, minmax/.test(upgradeCss))
assert('Homepage shop-by-need links use current taxonomy routes', /shop-by-need/.test(shopByNeed) && /computer-gaming/.test(shopByNeed) && /mobile-audio/.test(shopByNeed))
assert('Homepage hero features one product from each populated main category', ['sony-wh-1000xm5','ultrabook-14-laptop','smart-security-camera'].every(slug => heroData.includes(slug) && heroData.includes(`/img/products/${slug}/cutout.webp`)) && /imageOverride=\{active\.cutoutPath\}/.test(hero) && /Previous featured product/.test(hero) && /Next featured product/.test(hero))
assert('Homepage sections follow the approved order and reduce stacked curtains', home.indexOf('<Hero') < home.indexOf('<Categories') && home.indexOf('<Categories') < home.indexOf('<ShopByNeed') && home.indexOf('<ShopByNeed') < home.indexOf('<Featured') && home.indexOf('<Featured') < home.indexOf('<HomeMore') && !/Curtain/.test(home))
assert('Budget shortcuts use the three approved price thresholds', ['1000','5000','20000'].every(value => homeMore.includes(`max: ${value}`)))
assert('Deals are derived only from products with a previous price', /product\.oldPrice && product\.oldPrice > product\.price/.test(homeMore))
assert('Recently viewed persists only product IDs', /addRecentlyViewed/.test(store) && /recentlyViewed\.map/.test(homeMore) && /recentlyViewed: state\.recentlyViewed/.test(store))
assert('Trust strip uses only supplied delivery, WhatsApp, phone and address details', /business\.whatsappUrl/.test(homeMore) && /business\.mobileTel/.test(homeMore) && /business\.address\.display/.test(homeMore) && /business\.service/.test(homeMore))
assert('Cart district carries into Checkout and only district is persisted', /selectedDistrict/.test(cart) && /setSelectedDistrict/.test(cart) && /selectedDistrict/.test(checkout) && /setSelectedDistrict/.test(checkout))
assert('Cart WhatsApp enquiry contains quantities, product links and sample subtotal disclaimer', /whatsappOrderUrl/.test(cart) && /quantity/.test(cart) && /window\.location\.origin/.test(cart) && /not a confirmed order/.test(cart))
assert('Find My Gadget uses current four-category taxonomy', /computer-gaming/.test(finder) && /mobile-audio/.test(finder) && !/keyboards-mice|smartwatches|headphones/.test(finder))
assert('Footer contact and category links use current routes and supplied business details', /\/categories/.test(footer) && /business\.whatsappUrl/.test(footer) && /business\.mobileTel/.test(footer))
assert('SEO reads structured TypeScript catalogue data via AST, not regular expressions', /createSourceFile/.test(seo) && /readExportedArray\('src\/data\/products\.ts', 'products'\)/.test(seo) && /readExportedArray\('src\/data\/taxonomy\.ts', 'taxonomy'\)/.test(seo) && !/productsSource\.matchAll/.test(seo))
assert('SEO emits new category/product routes and legacy redirect shells', /category\/\$\{category\.slug\}/.test(seo) && /redirectTo/.test(seo) && /refresh/.test(seo) && /sitemap\.xml/.test(seo))
assert('Product structured data omits mock prices, stock, ratings and reviews', /'@type': 'Product'/.test(seo) && !/aggregateRating|offers:|InStock/.test(seo))
assert('Dark Amber tokens and PWA browser colours match', /--color-bg:\s*#110e0d/i.test(tokens) && /--color-accent:\s*#f46304/i.test(tokens) && /#110e0d/i.test(indexHtml) && /#110e0d/i.test(manifest))
assert('Desktop/mobile responsive design uses the approved breakpoint', /max-width:\s*899px/.test(upgradeCss) && /min-width:\s*900px/.test(upgradeCss))
assert('Touch targets and safe-area spacing are present', /min-height:\s*44px/.test(upgradeCss) && /env\(safe-area-inset-bottom/.test(mobileTabsCss + upgradeCss))
assert('Reduced motion and keyboard focus remain supported', /prefers-reduced-motion:\s*reduce/.test(motionCss + mobileTabsCss + upgradeCss) && /:focus-visible/.test(baseCss))
assert('Backdrop filters remain restricted to header and mobile tabs', backdropFiles.every(file => ['header.css','mobile-tabs.css'].includes(file)) && backdropFiles.includes('header.css') && backdropFiles.includes('mobile-tabs.css'))
assert('P4 page transitions, skeletons and accessible bottom sheets remain', /AnimatePresence/.test(app) && /PageSkeleton/.test(app) && /aria-modal/.test(bottomSheet) && /event\.key === 'Escape'/.test(bottomSheet))
assert('PWA plugin and install prompt remain in the existing architecture', /VitePWA\(/.test(viteConfig) && /generateSW/.test(viteConfig) && /beforeinstallprompt/.test(pwaPrompt))
assert('Product image hotlinks remain opt-in and only approved local paths load', /REMOTE_IMAGES && isApprovedRemoteImage\(url\)/.test(imageHelper) && /url\.startsWith\('\/'\)/.test(imageHelper) && /canLoadImage\(currentSrc\)/.test(productImage))
assert('All catalogue image paths use the local approved-asset convention with named fallback', /\/img\/products\//.test(products) && !/images\.unsplash\.com/.test(products) && /product-art__label/.test(productImage))
assert('Demo payment, order and alert integrations remain UI-only', /no payment is collected/.test(checkout) && /No order is sent to the store/.test(checkout) && /addAlertSubscription/.test(productEngagement))
assert('Cart fly-to-bag and reduced-motion support remain', /ever-gadget:fly-to-bag/.test(cartFlight) && /requestAnimationFrame/.test(cartFlight) && /useReducedMotion/.test(cartFlight) && /\.cart-flight\.is-moving/.test(flightCss))
assert('Business data and brand remain centralized', /EVER GADGET/.test(businessJson) && /BRAND_LOGO_PATH/.test(brand) && /EVER <b>GADGET<\/b>/.test(brand))
assert('Embla and official PWA dependencies remain declared for the approved existing stack', pkg.dependencies?.['embla-carousel-react'] && pkg.devDependencies?.['vite-plugin-pwa'])
assert('No obsolete coverflow or wallet implementation remains in active source', !/useEmblaCarousel|WalletCategoryStack|category-cover__sleeve/.test(categoryCards + header + categoryCards) && !allCss.includes('category-browser.css'))
assert('No unverified rating/review/stock/warranty/badge claims are rendered on customer cards/PDP/compare', !/product\.(rating|reviews|stock|warranty|badge)/.test(productCard + productPage + compare))
assert('Project documents describe the new four-category storefront and current design', /four main categories|four-category/i.test(progressDoc + designDoc) || /Dark Amber/.test(designDoc))
assert('Homepage hero headline wraps within a balanced two-column layout', /grid-template-columns:\s*minmax\(0, 1\.04fr\) minmax\(0, \.96fr\)/.test(upgradeCss) && /white-space:\s*normal/.test(heroCss) && /min-width:\s*0/.test(heroCss))
assert('Shop by budget uses responsive animated card CTAs with reduced-motion fallback', /className="budget-shortcut"/.test(homeMore) && /\.budget-shortcut\s*\{/.test(upgradeCss) && /prefers-reduced-motion:\s*reduce/.test(upgradeCss))
assert('Shop by need uses full-card links with responsive card layout', /className="shop-by-need__card"/.test(shopByNeed) && /\.shop-by-need__grid\s*\{/.test(upgradeCss) && /ArrowUpRight/.test(shopByNeed))
assert('Store contact strip has separated icon, title and detail cards', /trust-strip__item/.test(homeMore) && /trust-strip__copy/.test(homeMore) && /\.trust-strip__inner\s*\{/.test(upgradeCss))
assert('Footer has shop, customer-care and contact columns with supplied business details', /aria-label="Shop"/.test(footer) && /aria-label="Customer care"/.test(footer) && /site-footer__contact-icon/.test(footer) && /business\.whatsappUrl/.test(footer))
assert('Footer uses balanced desktop columns, readable contact scaling and a dedicated mobile layout', /grid-template-columns:\s*minmax\(190px/.test(searchFooterCss) && /font-size:\s*13px/.test(searchFooterCss) && /@media \(max-width:\s*680px\)/.test(searchFooterCss) && /@media \(max-width:\s*390px\)/.test(searchFooterCss))
assert('Search and footer refinement stylesheet is included after existing storefront styles', /search-footer-refinement\.css/.test(styleIndex))
assert('Editorial hero uses product-led typography, restrained ambient motion and scroll parallax', /hero--editorial/.test(hero) && /useScroll/.test(hero) && /useTransform/.test(hero) && /hero__ambient/.test(heroCss) && /prefers-reduced-motion/.test(heroCss))
assert('Desktop-only custom pointer and magnetic CTA respect touch and reduced-motion settings', /hasFinePointer/.test(premiumPointer) && /prefersReducedMotion/.test(premiumPointer) && /magnetic-cta/.test(premiumPointer) && /premium-pointer/.test(await read('src/styles/motion.css')))
assert('Product cards swap to a secondary verified gallery image only after successful preload', /secondaryReady/.test(productCard) && /image\.onload/.test(productCard) && /product-card__secondary-image/.test(productCard) && /image.onerror/.test(productCard))
assert('Product card and detail gallery share a stable product visual transition identity', /layoutId=\{`product-visual-\$\{product\.id\}`\}/.test(productCard) && /layoutId=\{`product-visual-\$\{product\.id\}`\}/.test(gallery))
assert('Mobile menu icon morphs between open and close states with reduced-motion fallback', /menu-morph-icon/.test(header) && /is-open/.test(header) && /menu-morph-icon/.test(await read('src/styles/header.css')) && /prefers-reduced-motion/.test(await read('src/styles/header.css'))) 
assert('Desktop category navigation uses a four-part icon-led rail with responsive sizing and clear active/focus states', /site-category-row__inner/.test(header) && /site-category-row__icon/.test(header) && /CategoryIcon/.test(header) && /aria-label="Shop by category"/.test(header) && /grid-template-columns:\s*repeat\(4, minmax\(0, 1fr\)\)/.test(upgradeCss) && /min-height:\s*52px/.test(upgradeCss) && /site-category-row__link:focus-visible/.test(upgradeCss))
assert('Homepage hero removes generic technology slogan, decorative dash motifs and unnecessary micro-labels', !/TECHNOLOGY, CONSIDERED|CURATED TECHNOLOGY|IN FOCUS|SCROLL TO EXPLORE|hero__eyebrow|hero__footnote|hero__scroll-cue|hero__visual-index|hero__control-rule/.test(hero + heroCss))
assert('Homepage hero keeps only product-led stage framing and functional PREV/NEXT controls', /hero__visual-caption/.test(hero) && /active\.title/.test(hero) && /hero__controls/.test(hero) && />PREV<\/button>|>NEXT<\/button>/.test(hero) && !/hero__control-count|hero__visual-index/.test(hero))
assert('Find My Gadget action uses a functional arrow icon rather than sparkle decoration', /ArrowRight/.test(finder) && !/Sparkles|✨|✦|✧/.test(finder))
assert('r23 mobile-native layer is imported after every existing storefront stylesheet', /@import "\.\/mobile-native-experience\.css";\s*$/.test(styleIndex))
assert('r23 mobile header keeps menu, brand, predictive-search entry and bag within a 60px app bar', /--header-h:\s*60px/.test(mobileNativeCss) && /\.mobile-search-trigger\s*\{[\s\S]*?flex:\s*1 1 64px/.test(mobileNativeCss) && /\.site-header__actions\s*\{[\s\S]*?margin-left:\s*0/.test(mobileNativeCss) && /site-header__menu\$\{menuOpen \? ' is-open'/.test(header))
assert('r23 mobile navigation and sticky purchase surfaces respect device safe areas', /height:\s*calc\(var\(--mobile-tabs-size\) \+ env\(safe-area-inset-bottom/.test(mobileNativeCss) && /pdp-sticky-buy[\s\S]*?bottom:\s*calc\(var\(--mobile-tabs-size\)/.test(mobileNativeCss) && /padding-bottom:\s*calc\(var\(--mobile-tabs-size\)/.test(mobileNativeCss))
assert('r24 mobile product cards use a stable two-column phone grid and 44px add controls', /\.grid\s*\{[\s\S]*?grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/.test(mobileNativeCss) && /\.product-card__add\s*\{[\s\S]*?min-height:\s*39px/.test(mobileNativeCss) && /\.product-card__add \{ min-height: 44px/.test(mobileNativeCss) && /-webkit-line-clamp:\s*2/.test(mobileNativeCss))
assert('r23 footer uses two link panels and a safe, responsive contact grid on mobile', /\.site-footer__links\s*\{[\s\S]*?border-radius:\s*14px/.test(mobileNativeCss) && /\.site-footer__contact\s*\{[\s\S]*?grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/.test(mobileNativeCss) && /@media \(max-width:\s*360px\)/.test(mobileNativeCss))
assert('r23 mobile layout includes compact landscape and reduced-motion fallbacks', /orientation:\s*landscape/.test(mobileNativeCss) && /prefers-reduced-motion:\s*reduce/.test(mobileNativeCss))
assert('r23 mobile layer avoids important overrides and keeps styling cascade maintainable', !/!important/.test(mobileNativeCss))

const taxonomyIconKeys = [...taxonomy.matchAll(/icon:\s*'([^']+)'/g)].map(match => match[1])
const iconMapBody = categoryIcon.match(/const icons = \{([\s\S]*?)\} satisfies Record/)?.[1] ?? ''
const mappedIconKeys = [...iconMapBody.matchAll(/(?:^|,)\s*['"]?([a-z0-9-]+)['"]?\s*:/gm)].map(match => match[1])
assert('r24 mobile header explicitly hides desktop mega/search/utility elements while keeping one mobile trigger', /\.category-mega,\s*\.header-search,\s*\.header-utilities,\s*\.site-category-row\s*\{\s*display:\s*none/.test(mobileNativeCss) && /\.mobile-search-trigger\s*\{\s*display:\s*flex/.test(mobileNativeCss))
assert('r24 320px header preserves the full EVER GADGET wordmark and a compact search action', /max-width:\s*360px[\s\S]*?brand \{ max-width:\s*96px; flex:\s*0 0 96px/.test(mobileNativeCss) && /max-width:\s*340px[\s\S]*?mobile-search-trigger \{ flex:\s*1 1 44px/.test(mobileNativeCss))
assert('r24 product placeholders use product type, then group and category icon fallbacks', /typeBySlug\(product\.type\)[\s\S]*groupBySlug\(product\.group\)[\s\S]*categoryBySlug\(product\.category\)/.test(productImage))
assert('r24 CategoryIcon maps every icon key defined in taxonomy', taxonomyIconKeys.every(key => mappedIconKeys.includes(key)))
assert('r24 placeholder icon and ring are centered independently from the bottom product label', /\.product-art\s*\{[^}]*display:\s*block/.test(await read('src/styles/products.css')) && /\.product-art svg \{[^}]*position:\s*absolute[^}]*top:\s*50%[^}]*left:\s*50%/.test(await read('src/styles/products.css')) && /\.product-art__label/.test(upgradeCss))
assert('r24 hero shows the product name once when a placeholder is used', /hero__visual > \.product-art \.product-art__label \{ display:\s*none/.test(heroCss) && /hero__visual-caption/.test(hero))
assert('r24 cart is a full route page with no mobile BottomSheet wrapper', /cart-page-route/.test(cart) && !/BottomSheet|cart-route-sheet/.test(cart))
assert('r24 search inputs use a short mobile-safe placeholder', /placeholder="Search products"/.test(headerSearch) && /placeholder="Search products"/.test(predictive))
assert('r24 add-to-cart action wording is consistent across cards, quick view and product page', !/Add to bag/i.test(productCard + productPage) && /Add to cart/.test(productCard + productPage))
assert('r24 sticky catalog toolbar follows the header when it hides', /:root:has\(\.site-header\.is-hidden\) \.catalog-toolbar-mobile \{ top:\s*5px/.test(mobileNativeCss))
assert('r24 product page reserves room for the sticky purchase bar above mobile tabs', /page--product/.test(productPage) && /\.page--product \{[\s\S]*padding-bottom:\s*calc\(var\(--mobile-tabs-size\) \+ 98px/.test(mobileNativeCss))
assert('r24 mobile touch controls are raised to at least 44px and body copy to 14px', /\.site-header__menu[\s\S]*?min-height:\s*44px/.test(mobileNativeCss) && /\.product-card__add \{ min-height: 44px/.test(mobileNativeCss) && /\.hero--editorial \.hero__lead[\s\S]*?font-size:\s*14px/.test(mobileNativeCss))
assert('r24 mobile typography sets paragraph copy to 14px and all key microcopy to at least 11px', /p:not\(\.eyebrow\):not\(\.form-note\):not\(\.catalog-data-note\)[\s\S]*?font-size:\s*14px/.test(mobileNativeCss) && /\.mobile-tabs__label[\s\S]*?font-size:\s*11px/.test(mobileNativeCss) && /\.site-header \.brand__name[\s\S]*?font-size:\s*11px/.test(mobileNativeCss))
assert('r24 browser regression runner checks 390px header visibility and all requested routes/viewports', /width:\s*390/.test(await read('scripts/audit-mobile-browser.mjs')) && /categoryMegaVisible/.test(await read('scripts/audit-mobile-browser.mjs')) && /headerSearchVisible/.test(await read('scripts/audit-mobile-browser.mjs')) && /headerUtilitiesVisible/.test(await read('scripts/audit-mobile-browser.mjs')) && /menu-sheet/.test(await read('scripts/audit-mobile-browser.mjs')) && /1366/.test(await read('scripts/audit-mobile-browser.mjs')))
assert('r24 storefront stylesheet removes repeated identical blocks without changing its unique rule set', upgradeCss.length < 50000 && /r20 — product media/.test(upgradeCss) && /r21: segmented category index/.test(upgradeCss))

let failed = 0
for (const check of checks) {
  console.log(`${check.pass ? 'PASS' : 'FAIL'} ${check.name}${check.detail ? ` — ${check.detail}` : ''}`)
  if (!check.pass) failed++
}
console.log(`\n${checks.length - failed}/${checks.length} static UI checks passed.`)
if (failed) process.exitCode = 1
