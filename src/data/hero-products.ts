/** Featured homepage products. Product images and descriptions come from the catalogue. */
export interface HeroSlide {
  id: string
  title: string
  headline: string
  description: string
  productSlug: string
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'audio',
    title: 'AirPods Pro 2nd Gen',
    headline: 'Hear what\nmoves you.',
    description: 'Premium wireless audio for everyday listening.',
    productSlug: 'airpods-pro-2nd-gen',
  },
  {
    id: 'watch',
    title: 'Apple Watch Ultra',
    headline: 'Go beyond\nthe everyday.',
    description: 'A capable companion for big days and everyday routines.',
    productSlug: 'apple-watch-ultra',
  },
  {
    id: 'phone',
    title: 'Smartphone Pro',
    headline: 'Make room\nfor more.',
    description: 'A versatile smartphone for work, creativity and daily life.',
    productSlug: 'smartphone-pro',
  },
  {
    id: 'headphones',
    title: 'Sony WH-1000XM5',
    headline: 'Find your\nown frequency.',
    description: 'Comfortable wireless headphones for focused listening.',
    productSlug: 'sony-wh-1000xm5',
  },
]
