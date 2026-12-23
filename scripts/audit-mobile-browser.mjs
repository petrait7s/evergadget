/**
 * Browser regression pass for the mobile-native storefront.
 * No browser automation dependency: uses Chromium's built-in DevTools Protocol.
 * Run after `npm run build`: npm run audit:mobile-browser
 */
import { spawn } from 'node:child_process'
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { readFile } from 'node:fs/promises'

const projectRoot = process.cwd()
const baseUrl = process.env.EVER_GADGET_URL || 'http://127.0.0.1:4173'
const baselineUrl = process.env.EVER_GADGET_BASELINE_URL || ''
const chromePath = process.env.CHROME_BIN || '/usr/bin/chromium'
const screenshotsDir = resolve(projectRoot, 'artifacts/mobile-browser')
const viewportSet = [
  { width: 320, height: 780, mobile: true },
  { width: 360, height: 800, mobile: true },
  { width: 390, height: 844, mobile: true },
  { width: 430, height: 900, mobile: true },
  { width: 768, height: 1024, mobile: true },
  { width: 1366, height: 900, mobile: false },
]

const productSource = await readFile(join(projectRoot, 'src/data/products.ts'), 'utf8')
const productSlug = productSource.match(/slug:\s*'([^']+)'/)?.[1]
if (!productSlug) throw new Error('Could not find an existing product slug in src/data/products.ts')

const routes = [
  ['home', '/'],
  ['shop', '/shop'],
  ['category', '/category/mobile-audio'],
  ['categories', '/categories'],
  ['search', '/search?q=airpods'],
  ['product', `/product/${productSlug}`],
  ['cart', '/cart'],
  ['checkout', '/checkout'],
  ['wishlist', '/wishlist'],
]

const profileDir = await mkdtemp(join(tmpdir(), 'ever-gadget-chrome-'))
const chrome = spawn(chromePath, [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  '--hide-scrollbars', '--remote-debugging-port=9222', `--user-data-dir=${profileDir}`,
  'about:blank',
], { stdio: 'ignore' })
let socket
let preview
let commandId = 0
const pending = new Map()
const errors = []

function connect(wsUrl) {
  return new Promise((resolvePromise, reject) => {
    socket = new WebSocket(wsUrl)
    socket.addEventListener('open', () => resolvePromise())
    socket.addEventListener('error', reject)
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data)
      if (message.id && pending.has(message.id)) {
        const { resolve, reject } = pending.get(message.id)
        pending.delete(message.id)
        if (message.error) reject(new Error(message.error.message))
        else resolve(message.result)
      }
      if (message.method === 'Runtime.exceptionThrown') {
        errors.push(message.params.exceptionDetails?.text || 'Uncaught browser exception')
      }
      if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
        const text = message.params.args?.map(arg => arg.value ?? arg.description ?? '').join(' ')
        errors.push(text || 'console.error')
      }
    })
  })
}

function send(method, params = {}) {
  const id = ++commandId
  return new Promise((resolvePromise, reject) => {
    pending.set(id, { resolve: resolvePromise, reject })
    socket.send(JSON.stringify({ id, method, params }))
  })
}

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text)
  return result.result?.value
}

async function waitForPage() {
  const until = Date.now() + 12000
  while (Date.now() < until) {
    const ready = await evaluate(`document.readyState === 'complete' && !!document.querySelector('main') && !!document.querySelector('.site-header')`)
    if (ready) { await delay(450); return }
    await delay(150)
  }
  throw new Error('Timed out waiting for the storefront route to render')
}

async function navigateAt(url, path) {
  await send('Page.navigate', { url: `${url}${path}` })
  await waitForPage()
}

async function navigate(path) { await navigateAt(baseUrl, path) }

async function setViewport(viewport) {
  await send('Emulation.setDeviceMetricsOverride', {
    width: viewport.width, height: viewport.height, deviceScaleFactor: 1, mobile: viewport.mobile,
  })
}

async function screenshot(name) {
  const result = await send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false })
  await writeFile(join(screenshotsDir, name), Buffer.from(result.data, 'base64'))
}

function assert(condition, message, failures) {
  if (!condition) failures.push(message)
}

const failures = []
const results = []
try {
  // Start the production preview only after a build exists.
  preview = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], {
    cwd: projectRoot, stdio: 'ignore',
  })
  let ready = false
  for (let attempt = 0; attempt < 80; attempt++) {
    try { const response = await fetch(baseUrl); if (response.ok) { ready = true; break } } catch { /* preview is still starting */ }
    await delay(250)
  }
  if (!ready) throw new Error(`Preview server did not become ready at ${baseUrl}; run npm run build first`)

  let version
  for (let attempt = 0; attempt < 80; attempt++) {
    try { version = await (await fetch('http://127.0.0.1:9222/json/version')).json(); break } catch { await delay(150) }
  }
  if (!version?.webSocketDebuggerUrl) throw new Error('Chromium DevTools endpoint did not start')
  const targetResponse = await fetch('http://127.0.0.1:9222/json/new?about:blank', { method: 'PUT' })
  const target = await targetResponse.json()
  await connect(target.webSocketDebuggerUrl)
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Log.enable')
  await send('Network.enable')
  await mkdir(screenshotsDir, { recursive: true })

  for (const viewport of viewportSet) {
    await setViewport(viewport)
    if (baselineUrl && (viewport.width === 390 || viewport.width === 1366)) {
      await navigateAt(baselineUrl, '/')
      await screenshot(`before-${viewport.width}-home.png`)
    }
    for (const [routeName, route] of routes) {
      errors.length = 0
      await navigate(route)
      const state = await evaluate(`(() => {
        const visible = selector => { const el = document.querySelector(selector); if (!el) return false; const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0 }
        const brand = document.querySelector('.site-header .brand__name')
        const brandClipped = !!brand && brand.scrollWidth > brand.clientWidth + 1
        const tabs = document.querySelector('.mobile-tabs')
        const tabsVisible = !!tabs && getComputedStyle(tabs).display !== 'none' && tabs.getBoundingClientRect().height > 0
        const stickyBuy = document.querySelector('.pdp-sticky-buy')
        const stickyBuyBox = stickyBuy?.getBoundingClientRect()
        const tabsBox = tabs?.getBoundingClientRect()
        const headerControls = ['.site-header__menu', '.site-header .brand', '.mobile-search-trigger', '.site-header__actions > a:not(.header-wishlist)']
          .map(selector => document.querySelector(selector)).filter(el => el && getComputedStyle(el).display !== 'none').map(el => el.getBoundingClientRect())
        const headerControlsOverlap = headerControls.some((a, index) => headerControls.slice(index + 1).some(b => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1))
        const clippedText = ['.brand__name', '.mobile-search-trigger span', '.page-head h1', '.section__head h2', '.cart-page-head h1', '.site-footer__column h4']
          .map(selector => document.querySelector(selector)).filter(el => el && getComputedStyle(el).display !== 'none' && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2).length
        return {
          width: innerWidth,
          scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
          overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) > innerWidth + 1,
          categoryMegaVisible: visible('.category-mega'),
          headerSearchVisible: visible('.header-search'),
          headerUtilitiesVisible: visible('.header-utilities'),
          categoryRowVisible: visible('.site-category-row'),
          mobileSearchVisible: visible('.mobile-search-trigger'),
          menuVisible: visible('.site-header__menu'),
          brandVisible: visible('.site-header .brand'),
          bagVisible: visible('.site-header__actions > a:not(.header-wishlist)'),
          wishlistHeaderVisible: visible('.site-header__actions .header-wishlist'),
          brandClipped,
          headerControlsOverlap,
          clippedText,
          tabsVisible,
          cartSheetVisible: visible('.cart-route-sheet'),
          cartPageVisible: visible('.cart-page-route'),
          stickyBuyOverlapsTabs: !!stickyBuyBox && !!tabsBox && stickyBuyBox.bottom > tabsBox.top + 1,
          mainVisible: visible('main'),
          path: location.pathname
        }
      })()`)
      const routeFailures = []
      assert(!state.overflow, `${viewport.width}px ${routeName}: horizontal overflow (${state.scrollWidth}px)`, routeFailures)
      assert(state.mainVisible, `${viewport.width}px ${routeName}: main content not visible`, routeFailures)
      if (viewport.width < 900) {
        assert(!state.categoryMegaVisible, `${viewport.width}px ${routeName}: category mega navigation visible`, routeFailures)
        assert(!state.headerSearchVisible, `${viewport.width}px ${routeName}: desktop header search visible`, routeFailures)
        assert(!state.headerUtilitiesVisible, `${viewport.width}px ${routeName}: desktop header utilities visible`, routeFailures)
        assert(state.mobileSearchVisible, `${viewport.width}px ${routeName}: mobile search trigger hidden`, routeFailures)
        assert(state.menuVisible && state.brandVisible && state.bagVisible, `${viewport.width}px ${routeName}: one of menu/brand/search/bag controls is missing`, routeFailures)
        assert(!state.categoryRowVisible && !state.wishlistHeaderVisible, `${viewport.width}px ${routeName}: extra desktop category/wishlist control visible`, routeFailures)
        assert(state.tabsVisible, `${viewport.width}px ${routeName}: mobile tab bar hidden`, routeFailures)
        assert(!state.brandClipped, `${viewport.width}px ${routeName}: brand text clipped`, routeFailures)
        assert(!state.headerControlsOverlap, `${viewport.width}px ${routeName}: header controls overlap`, routeFailures)
        assert(state.clippedText === 0, `${viewport.width}px ${routeName}: key text containers clip content (${state.clippedText})`, routeFailures)
      } else {
        assert(state.categoryMegaVisible, `${viewport.width}px ${routeName}: desktop category navigation unexpectedly hidden`, routeFailures)
        assert(state.headerSearchVisible, `${viewport.width}px ${routeName}: desktop search unexpectedly hidden`, routeFailures)
      }
      if (routeName === 'cart' && viewport.width < 900) {
        assert(state.cartPageVisible, `${viewport.width}px cart: full-page cart not rendered`, routeFailures)
        assert(!state.cartSheetVisible, `${viewport.width}px cart: cart sheet still rendered`, routeFailures)
      }
      if (routeName === 'product' && viewport.width < 900) {
        assert(!state.stickyBuyOverlapsTabs, `${viewport.width}px product: sticky buy bar overlaps bottom tabs`, routeFailures)
      }
      if (routeName === 'shop' && viewport.width < 900) {
        await evaluate('window.scrollTo(0, 650)')
        await delay(300)
        const stickyState = await evaluate(`(() => ({ hidden: document.querySelector('.site-header')?.classList.contains('is-hidden') ?? false, top: parseFloat(getComputedStyle(document.querySelector('.catalog-toolbar-mobile')).top) }))()`)
        if (stickyState.hidden) assert(stickyState.top <= 6, `${viewport.width}px shop: sticky Filter/Sort bar left a header-height gap (${stickyState.top}px)`, routeFailures)
      }
      assert(errors.length === 0, `${viewport.width}px ${routeName}: browser JS errors: ${errors.join(' | ')}`, routeFailures)
      failures.push(...routeFailures)
      results.push({ viewport: viewport.width, route: routeName, pass: routeFailures.length === 0, issues: routeFailures })

      if (routeName === 'home' && viewport.width === 390) await screenshot('after-390-home.png')
      if (routeName === 'home' && viewport.width === 1366) await screenshot('after-1366-home.png')
    }

    if (viewport.width < 900) {
      errors.length = 0
      await navigate('/')
      await evaluate(`document.querySelector('.site-header__menu')?.click()`)
      await delay(350)
      const menuOpen = await evaluate(`(() => { const panel = document.querySelector('.mobile-menu-sheet .bottom-sheet__panel'); return !!panel && getComputedStyle(panel).display !== 'none' && panel.getBoundingClientRect().height > 0 })()`)
      const menuFailures = []
      assert(menuOpen, `${viewport.width}px: mobile menu sheet did not open`, menuFailures)
      assert(errors.length === 0, `${viewport.width}px menu: browser JS errors: ${errors.join(' | ')}`, menuFailures)
      failures.push(...menuFailures)
      results.push({ viewport: viewport.width, route: 'menu-sheet', pass: menuFailures.length === 0, issues: menuFailures })
    }
  }

  const report = {
    baseUrl,
    productRoute: `/product/${productSlug}`,
    viewports: viewportSet.map(item => item.width),
    checks: results.length,
    passed: results.filter(item => item.pass).length,
    failed: results.filter(item => !item.pass).length,
    failures,
    baselineUrl: baselineUrl || null,
    screenshots: [
      ...(baselineUrl ? ['artifacts/mobile-browser/before-390-home.png', 'artifacts/mobile-browser/before-1366-home.png'] : []),
      'artifacts/mobile-browser/after-390-home.png', 'artifacts/mobile-browser/after-1366-home.png',
    ],
  }
  await writeFile(join(screenshotsDir, 'report.json'), JSON.stringify(report, null, 2))
  console.log(JSON.stringify(report, null, 2))
  if (failures.length) process.exitCode = 1
} finally {
  try { socket?.close() } catch { /* already closed */ }
  try { preview?.kill('SIGTERM') } catch { /* already stopped */ }
  try { chrome.kill('SIGTERM') } catch { /* already stopped */ }
  try { await rm(profileDir, { recursive: true, force: true }) } catch { /* temp profile cleanup */ }
}
