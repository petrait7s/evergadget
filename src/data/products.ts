import type { Product } from '../types'
import { mainCategories, findCategory } from './taxonomy'

export const categories = mainCategories
export const categoryBySlug = (slug: string) => findCategory(slug)

/**
 * Existing 24 mock catalogue records. IDs and slugs are explicit and stable.
 * Prices, images and specifications remain owner-confirmation data.
 * Ratings, review counts, stock and badges are retained only for source compatibility;
 * customer-facing components must not render them as verified claims.
 */
export const products: Product[] = [
  {
    id: 1, slug: 'airpods-pro-2nd-gen', name: 'AirPods Pro 2nd Gen', brand: 'Apple',
    category: 'mobile-audio', group: 'earphones-headphones', type: 'tws-earbuds',
    price: 24900, oldPrice: 27900, rating: 4.9, reviews: 128,
    image: '/img/products/airpods-pro-2nd-gen/primary.webp',
    gallery: ['/img/products/airpods-pro-2nd-gen/gallery-02.webp', '/img/products/airpods-pro-2nd-gen/gallery-03.webp', '/img/products/airpods-pro-2nd-gen/gallery-04.webp', '/img/products/airpods-pro-2nd-gen/gallery-05.webp', '/img/products/airpods-pro-2nd-gen/gallery-06.webp', '/img/products/airpods-pro-2nd-gen/gallery-07.webp', '/img/products/airpods-pro-2nd-gen/gallery-08.webp'],
    badge: 'BEST SELLER', stock: 24, description: 'Premium wireless audio with immersive noise cancellation.',
    warranty: 'international', specs: { Brand: 'Apple', Type: 'Wireless earbuds', Connectivity: 'Bluetooth' },
  },
  {
    id: 2, slug: 'apple-watch-ultra', name: 'Apple Watch Ultra', brand: 'Apple',
    category: 'smart-security', group: 'wearables', type: 'smart-watches',
    price: 89900, oldPrice: 95000, rating: 4.8, reviews: 86,
    image: '/img/products/apple-watch-ultra/primary.webp',
    gallery: ['/img/products/apple-watch-ultra/gallery-02.webp', '/img/products/apple-watch-ultra/gallery-03.webp', '/img/products/apple-watch-ultra/gallery-04.webp', '/img/products/apple-watch-ultra/gallery-05.webp', '/img/products/apple-watch-ultra/gallery-06.webp', '/img/products/apple-watch-ultra/gallery-07.webp', '/img/products/apple-watch-ultra/gallery-08.webp'],
    badge: 'POPULAR', stock: 9, description: 'A powerful smartwatch built for adventure.',
    warranty: 'official', specs: { Brand: 'Apple', Type: 'Wearable', Connectivity: 'Bluetooth' },
  },
  {
    id: 3, slug: 'sony-wh-1000xm5', name: 'Sony WH-1000XM5', brand: 'Sony',
    category: 'mobile-audio', group: 'earphones-headphones', type: 'wireless-headphones',
    price: 32900, rating: 4.9, reviews: 204,
    image: '/img/products/sony-wh-1000xm5/primary.webp',
    gallery: ['/img/products/sony-wh-1000xm5/gallery-02.webp', '/img/products/sony-wh-1000xm5/gallery-03.webp', '/img/products/sony-wh-1000xm5/gallery-04.webp', '/img/products/sony-wh-1000xm5/gallery-05.webp', '/img/products/sony-wh-1000xm5/gallery-06.webp', '/img/products/sony-wh-1000xm5/gallery-07.webp', '/img/products/sony-wh-1000xm5/gallery-08.webp'],
    description: 'Studio-quality sound with industry-leading noise cancellation.',
    stock: 14, warranty: 'international', specs: { Brand: 'Sony', Type: 'Wireless headphones', Connectivity: 'Bluetooth' },
  },
  {
    id: 4, slug: 'premium-camera', name: 'Premium Camera', brand: 'Select',
    category: 'smart-security', group: 'cameras', type: 'digital-action-cameras',
    price: 75900, oldPrice: 82000, rating: 4.7, reviews: 52,
    image: '/img/products/premium-camera/primary.webp',
    gallery: ['/img/products/premium-camera/gallery-02.webp', '/img/products/premium-camera/gallery-03.webp', '/img/products/premium-camera/gallery-04.webp', '/img/products/premium-camera/gallery-05.webp', '/img/products/premium-camera/gallery-06.webp', '/img/products/premium-camera/gallery-07.webp', '/img/products/premium-camera/gallery-08.webp'],
    badge: 'SALE', stock: 5, description: 'Capture every moment with exceptional detail.',
    warranty: 'official', specs: { Brand: 'Not specified', Type: 'Camera', Connectivity: 'Wi-Fi / USB-C' },
  },
  {
    id: 5, slug: 'mechanical-keyboard', name: 'Mechanical Keyboard', brand: 'Select',
    category: 'computer-gaming', group: 'input-peripherals', type: 'keyboard-mouse',
    price: 12900, rating: 4.8, reviews: 74,
    image: '/img/products/mechanical-keyboard/primary.webp',
    gallery: ['/img/products/mechanical-keyboard/gallery-02.webp', '/img/products/mechanical-keyboard/gallery-03.webp', '/img/products/mechanical-keyboard/gallery-04.webp', '/img/products/mechanical-keyboard/gallery-05.webp', '/img/products/mechanical-keyboard/gallery-06.webp', '/img/products/mechanical-keyboard/gallery-07.webp', '/img/products/mechanical-keyboard/gallery-08.webp'],
    description: 'Precision typing meets modern mechanical design.',
    stock: 31, warranty: 'international', specs: { Brand: 'Not specified', Type: 'Input device', Connectivity: 'Wireless / USB' },
  },
  {
    id: 6, slug: 'smartphone-pro', name: 'Smartphone Pro', brand: 'Select',
    category: 'mobile-audio', group: 'phones-tablets', type: 'smartphones',
    price: 119900, oldPrice: 125000, rating: 4.9, reviews: 190,
    image: '/img/products/smartphone-pro/primary.webp',
    gallery: ['/img/products/smartphone-pro/gallery-02.webp', '/img/products/smartphone-pro/gallery-03.webp', '/img/products/smartphone-pro/gallery-04.webp', '/img/products/smartphone-pro/gallery-05.webp', '/img/products/smartphone-pro/gallery-06.webp', '/img/products/smartphone-pro/gallery-07.webp', '/img/products/smartphone-pro/gallery-08.webp'],
    badge: 'NEW', stock: 12, description: 'Next-generation mobile performance.',
    warranty: 'official', specs: { Brand: 'Not specified', Type: 'Smartphone', Connectivity: '5G / Wi-Fi / Bluetooth' },
  },
  {
    id: 7, slug: 'portable-speaker', name: 'Portable Speaker', brand: 'Select',
    category: 'mobile-audio', group: 'speakers-microphones', type: 'bluetooth-speakers',
    price: 8900, rating: 4.6, reviews: 61,
    image: '/img/products/portable-speaker/primary.webp',
    gallery: ['/img/products/portable-speaker/gallery-02.webp', '/img/products/portable-speaker/gallery-03.webp', '/img/products/portable-speaker/gallery-04.webp', '/img/products/portable-speaker/gallery-05.webp', '/img/products/portable-speaker/gallery-06.webp', '/img/products/portable-speaker/gallery-07.webp', '/img/products/portable-speaker/gallery-08.webp'],
    description: 'Bring your music everywhere with powerful sound.',
    stock: 40, warranty: 'official', specs: { Brand: 'Not specified', Type: 'Speaker', Connectivity: 'Bluetooth / AUX' },
  },
  {
    id: 8, slug: 'gaming-controller', name: 'Gaming Controller', brand: 'Select',
    category: 'computer-gaming', group: 'gaming-gear', type: 'gaming-controllers',
    price: 7900, rating: 4.7, reviews: 93,
    image: '/img/products/gaming-controller/primary.webp',
    gallery: ['/img/products/gaming-controller/gallery-02.webp', '/img/products/gaming-controller/gallery-03.webp', '/img/products/gaming-controller/gallery-04.webp', '/img/products/gaming-controller/gallery-05.webp', '/img/products/gaming-controller/gallery-06.webp', '/img/products/gaming-controller/gallery-07.webp', '/img/products/gaming-controller/gallery-08.webp'],
    description: 'Responsive controls for your gaming setup.',
    stock: 22, warranty: 'official', specs: { Brand: 'Not specified', Type: 'Gaming accessory', Connectivity: 'Wireless / USB' },
  },
  {
    id: 9, slug: 'ultrabook-14-laptop', name: 'Ultrabook 14 Laptop', brand: 'Select',
    category: 'computer-gaming', group: 'computers', type: 'laptops',
    price: 129900, rating: 4.7, reviews: 41, image: '/img/products/ultrabook-14-laptop/primary.webp', gallery: ['/img/products/ultrabook-14-laptop/gallery-02.webp', '/img/products/ultrabook-14-laptop/gallery-03.webp', '/img/products/ultrabook-14-laptop/gallery-04.webp', '/img/products/ultrabook-14-laptop/gallery-05.webp', '/img/products/ultrabook-14-laptop/gallery-06.webp', '/img/products/ultrabook-14-laptop/gallery-07.webp', '/img/products/ultrabook-14-laptop/gallery-08.webp'],
    badge: 'NEW', stock: 8, description: 'Thin, light and fast for everyday work.',
    warranty: 'international', specs: { Brand: 'Not specified', Type: 'Laptop', Connectivity: 'Wi-Fi / Bluetooth / USB-C' },
  },
  {
    id: 10, slug: 'creator-laptop-16', name: 'Creator Laptop 16', brand: 'Select',
    category: 'computer-gaming', group: 'computers', type: 'laptops',
    price: 189900, oldPrice: 199000, rating: 4.8, reviews: 27, image: '/img/products/creator-laptop-16/primary.webp', gallery: ['/img/products/creator-laptop-16/gallery-02.webp', '/img/products/creator-laptop-16/gallery-03.webp', '/img/products/creator-laptop-16/gallery-04.webp', '/img/products/creator-laptop-16/gallery-05.webp', '/img/products/creator-laptop-16/gallery-06.webp', '/img/products/creator-laptop-16/gallery-07.webp', '/img/products/creator-laptop-16/gallery-08.webp'],
    stock: 3, description: 'High-performance machine for creative professionals.',
    warranty: 'official', specs: { Brand: 'Not specified', Type: 'Laptop', Connectivity: 'Wi-Fi / Bluetooth / USB-C' },
  },
  {
    id: 11, slug: 'tablet-11', name: 'Tablet 11', brand: 'Select',
    category: 'mobile-audio', group: 'phones-tablets', type: 'tablets',
    price: 54900, rating: 4.6, reviews: 38, image: '/img/products/tablet-11/primary.webp', gallery: ['/img/products/tablet-11/gallery-02.webp', '/img/products/tablet-11/gallery-03.webp', '/img/products/tablet-11/gallery-04.webp', '/img/products/tablet-11/gallery-05.webp', '/img/products/tablet-11/gallery-06.webp', '/img/products/tablet-11/gallery-07.webp', '/img/products/tablet-11/gallery-08.webp'],
    description: 'A crisp display for reading, sketching and streaming.',
    stock: 15, warranty: 'international', specs: { Brand: 'Not specified', Type: 'Tablet', Connectivity: 'Wi-Fi / Bluetooth' },
  },
  {
    id: 12, slug: 'tablet-pro-13', name: 'Tablet Pro 13', brand: 'Select',
    category: 'mobile-audio', group: 'phones-tablets', type: 'tablets',
    price: 98900, rating: 4.8, reviews: 19, image: '/img/products/tablet-pro-13/primary.webp', gallery: ['/img/products/tablet-pro-13/gallery-02.webp', '/img/products/tablet-pro-13/gallery-03.webp', '/img/products/tablet-pro-13/gallery-04.webp', '/img/products/tablet-pro-13/gallery-05.webp', '/img/products/tablet-pro-13/gallery-06.webp', '/img/products/tablet-pro-13/gallery-07.webp', '/img/products/tablet-pro-13/gallery-08.webp'],
    badge: 'NEW', stock: 6, description: 'Big-screen productivity with all-day battery.',
    warranty: 'official', specs: { Brand: 'Not specified', Type: 'Tablet', Connectivity: 'Wi-Fi / Bluetooth' },
  },
  {
    id: 13, slug: 'fitness-band', name: 'Fitness Band', brand: 'Select',
    category: 'smart-security', group: 'wearables', type: 'smart-bands',
    price: 5900, rating: 4.4, reviews: 112, image: '/img/products/true-wireless-earbuds-lite/primary.webp', gallery: ['/img/products/true-wireless-earbuds-lite/gallery-02.webp', '/img/products/true-wireless-earbuds-lite/gallery-03.webp', '/img/products/true-wireless-earbuds-lite/gallery-04.webp', '/img/products/true-wireless-earbuds-lite/gallery-05.webp', '/img/products/true-wireless-earbuds-lite/gallery-06.webp', '/img/products/true-wireless-earbuds-lite/gallery-07.webp', '/img/products/true-wireless-earbuds-lite/gallery-08.webp'],
    badge: 'POPULAR', stock: 50, description: 'Track steps, sleep and workouts with a lightweight band.',
    warranty: 'international', specs: { Brand: 'Not specified', Type: 'Wearable', Connectivity: 'Bluetooth' },
  },
  {
    id: 14, slug: 'true-wireless-earbuds-lite', name: 'True Wireless Earbuds Lite', brand: 'Select',
    category: 'mobile-audio', group: 'earphones-headphones', type: 'tws-earbuds',
    price: 4900, oldPrice: 5900, rating: 4.5, reviews: 87, image: '/img/products/bluetooth-soundbar/primary.webp', gallery: ['/img/products/bluetooth-soundbar/gallery-02.webp', '/img/products/bluetooth-soundbar/gallery-03.webp', '/img/products/bluetooth-soundbar/gallery-04.webp', '/img/products/bluetooth-soundbar/gallery-05.webp', '/img/products/bluetooth-soundbar/gallery-06.webp', '/img/products/bluetooth-soundbar/gallery-07.webp', '/img/products/bluetooth-soundbar/gallery-08.webp'],
    badge: 'SALE', stock: 60, description: 'Compact earbuds with clear sound and a charging case.',
    warranty: 'official', specs: { Brand: 'Not specified', Type: 'Wireless earbuds', Connectivity: 'Bluetooth' },
  },
  {
    id: 15, slug: 'bluetooth-soundbar', name: 'Bluetooth Soundbar', brand: 'Select',
    category: 'mobile-audio', group: 'speakers-microphones', type: 'soundbars',
    price: 15900, rating: 4.5, reviews: 33, image: '/img/products/gaming-headset/primary.webp', gallery: ['/img/products/gaming-headset/gallery-02.webp', '/img/products/gaming-headset/gallery-03.webp', '/img/products/gaming-headset/gallery-04.webp', '/img/products/gaming-headset/gallery-05.webp', '/img/products/gaming-headset/gallery-06.webp', '/img/products/gaming-headset/gallery-07.webp', '/img/products/gaming-headset/gallery-08.webp'],
    stock: 11, description: 'Cinematic sound for your living room.',
    warranty: 'official', specs: { Brand: 'Not specified', Type: 'Soundbar', Connectivity: 'Bluetooth / AUX' },
  },
  {
    id: 16, slug: 'gaming-headset', name: 'Gaming Headset', brand: 'Select',
    category: 'computer-gaming', group: 'gaming-gear', type: 'gaming-headphones',
    price: 6900, rating: 4.6, reviews: 58, image: '/img/products/wireless-mouse/primary.webp', gallery: ['/img/products/wireless-mouse/gallery-02.webp', '/img/products/wireless-mouse/gallery-03.webp', '/img/products/wireless-mouse/gallery-04.webp', '/img/products/wireless-mouse/gallery-05.webp', '/img/products/wireless-mouse/gallery-06.webp', '/img/products/wireless-mouse/gallery-07.webp', '/img/products/wireless-mouse/gallery-08.webp'],
    stock: 26, description: 'Clear voice chat and immersive game audio.',
    warranty: 'international', specs: { Brand: 'Not specified', Type: 'Gaming headphones', Connectivity: 'Wireless / USB' },
  },
  {
    id: 17, slug: 'wireless-mouse', name: 'Wireless Mouse', brand: 'Select',
    category: 'computer-gaming', group: 'input-peripherals', type: 'keyboard-mouse',
    price: 2900, rating: 4.5, reviews: 140, image: '/img/products/action-camera-4k/primary.webp', gallery: ['/img/products/action-camera-4k/gallery-02.webp', '/img/products/action-camera-4k/gallery-03.webp', '/img/products/action-camera-4k/gallery-04.webp', '/img/products/action-camera-4k/gallery-05.webp', '/img/products/action-camera-4k/gallery-06.webp', '/img/products/action-camera-4k/gallery-07.webp', '/img/products/action-camera-4k/gallery-08.webp'],
    description: 'Quiet, comfortable and precise.',
    stock: 70, warranty: 'official', specs: { Brand: 'Not specified', Type: 'Input device', Connectivity: 'Wireless / USB' },
  },
  {
    id: 18, slug: 'action-camera-4k', name: 'Action Camera 4K', brand: 'Select',
    category: 'smart-security', group: 'cameras', type: 'digital-action-cameras',
    price: 21900, oldPrice: 24900, rating: 4.6, reviews: 45, image: '/img/products/smart-security-camera/primary.webp', gallery: ['/img/products/smart-security-camera/gallery-02.webp', '/img/products/smart-security-camera/gallery-03.webp', '/img/products/smart-security-camera/gallery-04.webp', '/img/products/smart-security-camera/gallery-05.webp', '/img/products/smart-security-camera/gallery-06.webp', '/img/products/smart-security-camera/gallery-07.webp', '/img/products/smart-security-camera/gallery-08.webp'],
    badge: 'SALE', stock: 10, description: 'Rugged and ready for every adventure.',
    warranty: 'international', specs: { Brand: 'Not specified', Type: 'Camera', Connectivity: 'Wi-Fi / USB-C' },
  },
  {
    id: 19, slug: 'smart-plug-2-pack', name: 'Smart Plug 2-Pack', brand: 'Select',
    category: 'smart-security', group: 'smart-home', type: 'smart-home-devices',
    price: 1990, rating: 4.3, reviews: 64, image: '/img/products/20000mah-power-bank/primary.webp', gallery: ['/img/products/20000mah-power-bank/gallery-02.webp', '/img/products/20000mah-power-bank/gallery-03.webp', '/img/products/20000mah-power-bank/gallery-04.webp', '/img/products/20000mah-power-bank/gallery-05.webp', '/img/products/20000mah-power-bank/gallery-06.webp', '/img/products/20000mah-power-bank/gallery-07.webp', '/img/products/20000mah-power-bank/gallery-08.webp'],
    description: 'Control your appliances from your phone.',
    stock: 80, warranty: 'official', specs: { Brand: 'Not specified', Type: 'Smart home', Connectivity: 'Wi-Fi' },
  },
  {
    id: 20, slug: 'smart-security-camera', name: 'Smart Security Camera', brand: 'Select',
    category: 'smart-security', group: 'security-surveillance', type: 'wifi-cameras',
    price: 4500, rating: 4.4, reviews: 29, image: '/img/products/65w-gan-charger/primary.webp', gallery: ['/img/products/65w-gan-charger/gallery-02.webp', '/img/products/65w-gan-charger/gallery-03.webp', '/img/products/65w-gan-charger/gallery-04.webp', '/img/products/65w-gan-charger/gallery-05.webp', '/img/products/65w-gan-charger/gallery-06.webp', '/img/products/65w-gan-charger/gallery-07.webp', '/img/products/65w-gan-charger/gallery-08.webp'],
    description: 'Keep an eye on home from anywhere.',
    stock: 18, warranty: 'international', specs: { Brand: 'Not specified', Type: 'Smart home camera', Connectivity: 'Wi-Fi' },
  },
  {
    id: 21, slug: '20000mah-power-bank', name: '20000mAh Power Bank', brand: 'Select',
    category: 'mobile-audio', group: 'charging-power', type: 'power-banks',
    price: 3900, rating: 4.7, reviews: 210, image: '/img/products/braided-usb-c-cable/primary.webp', gallery: ['/img/products/braided-usb-c-cable/gallery-02.webp', '/img/products/braided-usb-c-cable/gallery-03.webp', '/img/products/braided-usb-c-cable/gallery-04.webp', '/img/products/braided-usb-c-cable/gallery-05.webp', '/img/products/braided-usb-c-cable/gallery-06.webp', '/img/products/braided-usb-c-cable/gallery-07.webp', '/img/products/braided-usb-c-cable/gallery-08.webp'],
    badge: 'BEST SELLER', stock: 45, description: 'Charge multiple devices on the go.',
    warranty: 'official', specs: { Brand: 'Not specified', Type: 'Power', Connectivity: 'USB-C / USB-A' },
  },
  {
    id: 22, slug: '65w-gan-charger', name: '65W GaN Charger', brand: 'Select',
    category: 'mobile-audio', group: 'charging-power', type: 'chargers-adapters',
    price: 2900, oldPrice: 3500, rating: 4.8, reviews: 96, image: '/img/products/phone-case-screen-guard-kit/primary.webp', gallery: ['/img/products/phone-case-screen-guard-kit/gallery-02.webp', '/img/products/phone-case-screen-guard-kit/gallery-03.webp', '/img/products/phone-case-screen-guard-kit/gallery-04.webp', '/img/products/phone-case-screen-guard-kit/gallery-05.webp', '/img/products/phone-case-screen-guard-kit/gallery-06.webp', '/img/products/phone-case-screen-guard-kit/gallery-07.webp', '/img/products/phone-case-screen-guard-kit/gallery-08.webp'],
    description: 'Compact fast charger for phone, tablet and laptop.',
    stock: 35, warranty: 'official', specs: { Brand: 'Not specified', Type: 'Power', Connectivity: 'USB-C / USB-A' },
  },
  {
    id: 23, slug: 'braided-usb-c-cable', name: 'Braided USB-C Cable', brand: 'Select',
    category: 'mobile-audio', group: 'charging-power', type: 'data-cables',
    price: 690, rating: 4.5, reviews: 320, image: '', gallery: [],
    description: 'Durable braided cable for charging and data.',
    stock: 200, warranty: 'international', specs: { Brand: 'Not specified', Type: 'Accessory', Connectivity: 'USB-C' },
  },
  {
    id: 24, slug: 'phone-case-screen-guard-kit', name: 'Phone Case & Screen Guard Kit', brand: 'Select',
    category: 'mobile-audio', group: 'protection-holders', type: 'phone-cases-covers',
    secondaryTypes: ['screen-protectors'],
    price: 1290, rating: 4.3, reviews: 77, image: '', gallery: [],
    description: 'Everyday protection in one kit.',
    stock: 90, warranty: 'official', specs: { Brand: 'Not specified', Type: 'Accessory', Connectivity: 'Universal' },
  },
]

export const productBySlug = (slug: string) => products.find(product => product.slug === slug)
export const productById = (id: number) => products.find(product => product.id === id)
export const productsForType = (slug: string) => products.filter(product => product.type === slug || product.secondaryTypes?.includes(slug))
export const productsForGroup = (slug: string) => products.filter(product => product.group === slug)
export const productsForCategory = (slug: string) => products.filter(product => product.category === slug)
