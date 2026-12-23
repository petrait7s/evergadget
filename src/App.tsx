import { lazy, Suspense, useEffect, useRef } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { Routes, Route, Link, Navigate, useLocation, useNavigationType, useParams } from 'react-router-dom'
import Header from './components/Header'
import MobileTabBar from './components/MobileTabBar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import SmoothScroll from './components/SmoothScroll'
import PageSkeleton from './components/PageSkeleton'
import PWAInstallPrompt from './components/PWAInstallPrompt'
import CartFlyToBag from './components/CartFlyToBag'
import CompareTray from './components/CompareTray'
import PremiumPointer from './components/PremiumPointer'
import { useColorMorph } from './lib/useColorMorph'
import AdminApp from './admin/AdminApp'
import { useTilt } from './lib/useTilt'

const Home = lazy(() => import('./pages/Home'))
const Catalog = lazy(() => import('./pages/Catalog'))
const CategoriesPage = lazy(() => import('./pages/CategoriesPage'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const Info = lazy(() => import('./pages/Info'))
const Compare = lazy(() => import('./pages/Compare'))
const FindGadget = lazy(() => import('./pages/FindGadget'))
const OrderTracking = lazy(() => import('./pages/OrderTracking'))

const legacyCategoryRedirects: Record<string, string> = {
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
function CategoryRoute() {
  const { slug = '' } = useParams()
  return legacyCategoryRedirects[slug]
    ? <Navigate replace to={legacyCategoryRedirects[slug]} />
    : <Catalog />
}

function RouteContent() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const reduceMotion = useReducedMotion()
  const previousHistoryIndex = useRef<number | null>(null)
  const historyIndex = typeof window !== 'undefined' && typeof window.history.state?.idx === 'number'
    ? window.history.state.idx as number
    : null
  const direction = navigationType === 'POP' && historyIndex !== null && previousHistoryIndex.current !== null
    ? (historyIndex < previousHistoryIndex.current ? -1 : 1)
    : 1

  useEffect(() => {
    if (historyIndex !== null) previousHistoryIndex.current = historyIndex
  }, [historyIndex, location.key])

  useEffect(() => {
    const privateRoute = /^\/(?:search|wishlist|cart|checkout|compare)(?:\/|$)/.test(location.pathname)
      || /^\/order(?:\/|$)/.test(location.pathname)
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (privateRoute) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.appendChild(robots)
      }
      robots.content = 'noindex, nofollow'
      robots.dataset.routeManaged = 'true'
    } else if (robots?.dataset.routeManaged === 'true') {
      robots.remove()
    }
  }, [location.pathname])

  return (
    <AnimatePresence mode="wait" initial={false} custom={direction}>
      <motion.div
        key={location.pathname}
        className="route-transition"
        custom={direction}
        variants={{
          enter: (travel: number) => ({ opacity: 0, x: reduceMotion ? 0 : travel * 18 }),
          center: { opacity: 1, x: 0 },
          exit: (travel: number) => ({ opacity: 0, x: reduceMotion ? 0 : travel * -14 }),
        }}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: reduceMotion ? 0.01 : 0.22, ease: 'easeOut' }}
      >
        <Suspense fallback={<PageSkeleton />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Catalog />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/category/:slug" element={<CategoryRoute />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/find-gadget" element={<FindGadget />} />
            <Route path="/order/:id" element={<OrderTracking />} />
            <Route path="/info/:slug" element={<Info />} />
            <Route path="*" element={<main className="empty-page container"><h2>Page not found</h2><Link to="/" className="btn btn-primary">Back home</Link></main>} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')
  useColorMorph()
  useTilt()
  if (isAdminRoute) return <AdminApp />
  return <>
    <PremiumPointer />
    <SmoothScroll />
    <ScrollToTop />
    <Header />
    <LayoutGroup id="gadgetverse-category-transition"><RouteContent /></LayoutGroup>
    <Footer />
    <MobileTabBar />
    <PWAInstallPrompt />
    <CartFlyToBag />
    <CompareTray />
  </>
}
