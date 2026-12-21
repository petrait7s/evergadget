import type { Category, Product } from '../types'

export const categories: Category[] = [
  { slug: 'smartphones', name: 'Smartphones', tagline: 'Flagship power, pocket-sized.', icon: 'smartphone', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900' },
  { slug: 'laptops', name: 'Laptops & Computers', tagline: 'Built for work and play.', icon: 'laptop' },
  { slug: 'tablets', name: 'Tablets', tagline: 'A bigger canvas.', icon: 'tablet' },
  { slug: 'smartwatches', name: 'Smartwatches', tagline: 'Wear the future.', icon: 'watch', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900' },
  { slug: 'headphones', name: 'Headphones & Earbuds', tagline: 'Your private soundtrack.', icon: 'headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900' },
  { slug: 'speakers', name: 'Speakers & Audio', tagline: 'Fill the room.', icon: 'speaker', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900' },
  { slug: 'gaming', name: 'Gaming Accessories', tagline: 'Level up your setup.', icon: 'gamepad', image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=900' },
  { slug: 'keyboards-mice', name: 'Keyboards & Mice', tagline: 'Precision at your fingertips.', icon: 'keyboard', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=900' },
  { slug: 'cameras', name: 'Cameras', tagline: 'Capture every detail.', icon: 'camera', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900' },
  { slug: 'smart-home', name: 'Smart Home', tagline: 'Homes that think.', icon: 'home' },
  { slug: 'power', name: 'Chargers & Power Banks', tagline: 'Never run out.', icon: 'battery' },
  { slug: 'accessories', name: 'Accessories', tagline: 'The finishing touches.', icon: 'cable' },
]

export const categoryBySlug = (slug: string) => categories.find(c => c.slug === slug)

const baseSpecs: Record<string, Record<string, string>> = {
  smartphones: { Type: 'Smartphone', Connectivity: '5G / Wi-Fi / Bluetooth' },
  laptops: { Type: 'Laptop', Connectivity: 'Wi-Fi / Bluetooth / USB-C' },
  tablets: { Type: 'Tablet', Connectivity: 'Wi-Fi / Bluetooth' },
  smartwatches: { Type: 'Wearable', Connectivity: 'Bluetooth' },
  headphones: { Type: 'Wireless audio', Connectivity: 'Bluetooth' },
  speakers: { Type: 'Speaker', Connectivity: 'Bluetooth / AUX' },
  gaming: { Type: 'Gaming accessory', Connectivity: 'Wireless / USB' },
  'keyboards-mice': { Type: 'Input device', Connectivity: 'Wireless / USB' },
  cameras: { Type: 'Camera', Connectivity: 'Wi-Fi / USB-C' },
  'smart-home': { Type: 'Smart home', Connectivity: 'Wi-Fi' },
  power: { Type: 'Power', Connectivity: 'USB-C / USB-A' },
  accessories: { Type: 'Accessory', Connectivity: 'Universal' },
}

// NOTE: ALL product data below is MOCK. Specs are generic placeholders until real catalogue data exists.
type Seed = [name: string, brand: string, category: string, price: number, oldPrice: number | 0, rating: number, reviews: number, image: string, badge: string, stock: number, description: string]

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const seeds: Seed[] = [
  ['AirPods Pro 2nd Gen', 'Apple', 'headphones', 24900, 27900, 4.9, 128, 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900', 'BEST SELLER', 24, 'Premium wireless audio with immersive noise cancellation.'],
  ['Apple Watch Ultra', 'Apple', 'smartwatches', 89900, 95000, 4.8, 86, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900', 'POPULAR', 9, 'A powerful smartwatch built for adventure.'],
  ['Sony WH-1000XM5', 'Sony', 'headphones', 32900, 0, 4.9, 204, 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900', '', 14, 'Studio-quality sound with industry-leading noise cancellation.'],
  ['Premium Camera', 'Select', 'cameras', 75900, 82000, 4.7, 52, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900', 'SALE', 5, 'Capture every moment with exceptional detail.'],
  ['Mechanical Keyboard', 'Select', 'keyboards-mice', 12900, 0, 4.8, 74, 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=900', '', 31, 'Precision typing meets modern mechanical design.'],
  ['Smartphone Pro', 'Select', 'smartphones', 119900, 125000, 4.9, 190, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900', 'NEW', 12, 'Next-generation mobile performance.'],
  ['Portable Speaker', 'Select', 'speakers', 8900, 0, 4.6, 61, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900', '', 40, 'Bring your music everywhere with powerful sound.'],
  ['Gaming Controller', 'Select', 'gaming', 7900, 0, 4.7, 93, 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=900', '', 22, 'Responsive controls for your gaming setup.'],
  ['Ultrabook 14 Laptop', 'Select', 'laptops', 129900, 0, 4.7, 41, '', 'NEW', 8, 'Thin, light and fast for everyday work.'],
  ['Creator Laptop 16', 'Select', 'laptops', 189900, 199000, 4.8, 27, '', '', 3, 'High-performance machine for creative professionals.'],
  ['Tablet 11', 'Select', 'tablets', 54900, 0, 4.6, 38, '', '', 15, 'A crisp display for reading, sketching and streaming.'],
  ['Tablet Pro 13', 'Select', 'tablets', 98900, 0, 4.8, 19, '', 'NEW', 6, 'Big-screen productivity with all-day battery.'],
  ['Fitness Band', 'Select', 'smartwatches', 5900, 0, 4.4, 112, '', 'POPULAR', 50, 'Track steps, sleep and workouts with a lightweight band.'],
  ['True Wireless Earbuds Lite', 'Select', 'headphones', 4900, 5900, 4.5, 87, '', 'SALE', 60, 'Compact earbuds with clear sound and a charging case.'],
  ['Bluetooth Soundbar', 'Select', 'speakers', 15900, 0, 4.5, 33, '', '', 11, 'Cinematic sound for your living room.'],
  ['Gaming Headset', 'Select', 'gaming', 6900, 0, 4.6, 58, '', '', 26, 'Clear voice chat and immersive game audio.'],
  ['Wireless Mouse', 'Select', 'keyboards-mice', 2900, 0, 4.5, 140, '', '', 70, 'Quiet, comfortable and precise.'],
  ['Action Camera 4K', 'Select', 'cameras', 21900, 24900, 4.6, 45, '', 'SALE', 10, 'Rugged and ready for every adventure.'],
  ['Smart Plug 2-Pack', 'Select', 'smart-home', 1990, 0, 4.3, 64, '', '', 80, 'Control your appliances from your phone.'],
  ['Smart Security Camera', 'Select', 'smart-home', 4500, 0, 4.4, 29, '', '', 18, 'Keep an eye on home from anywhere.'],
  ['20000mAh Power Bank', 'Select', 'power', 3900, 0, 4.7, 210, '', 'BEST SELLER', 45, 'Charge multiple devices on the go.'],
  ['65W GaN Charger', 'Select', 'power', 2900, 3500, 4.8, 96, '', '', 35, 'Compact fast charger for phone, tablet and laptop.'],
  ['Braided USB-C Cable', 'Select', 'accessories', 690, 0, 4.5, 320, '', '', 200, 'Durable braided cable for charging and data.'],
  ['Phone Case & Screen Guard Kit', 'Select', 'accessories', 1290, 0, 4.3, 77, '', '', 90, 'Everyday protection in one kit.'],
]

export const products: Product[] = seeds.map(([name, brand, category, price, oldPrice, rating, reviews, image, badge, stock, description], i) => ({
  id: i + 1,
  slug: slugify(name),
  name,
  brand,
  category,
  price,
  oldPrice: oldPrice || undefined,
  rating,
  reviews,
  image,
  gallery: image ? [image] : [],
  badge: badge || undefined,
  description,
  stock,
  warranty: i % 3 === 0 ? 'international' : 'official',
  specs: { Brand: brand, ...baseSpecs[category] },
}))

export const productBySlug = (slug: string) => products.find(p => p.slug === slug)
