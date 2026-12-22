export interface HeroSlide {
  id: string
  title: string
  headline: string
  description: string
  productSlug: string
  cutoutPath: string
}

/** One existing catalogue product from each currently populated main category. */
export const heroSlides: HeroSlide[] = [
  {
    id: 'mobile-audio',
    title: 'Sony WH-1000XM5',
    headline: 'Make space\nfor better sound.',
    description: 'Explore personal audio and everyday mobile essentials.',
    productSlug: 'sony-wh-1000xm5',
    cutoutPath: '/img/products/sony-wh-1000xm5/cutout.webp',
  },
  {
    id: 'computer-gaming',
    title: 'Ultrabook 14 Laptop',
    headline: 'A better setup\nstarts here.',
    description: 'Browse computers, peripherals and gaming gear.',
    productSlug: 'ultrabook-14-laptop',
    cutoutPath: '/img/products/ultrabook-14-laptop/cutout.webp',
  },
  {
    id: 'smart-security',
    title: 'Smart Security Camera',
    headline: 'Bring more\npeace of mind.',
    description: 'Explore wearables, smart devices and security products.',
    productSlug: 'smart-security-camera',
    cutoutPath: '/img/products/smart-security-camera/cutout.webp',
  },
]
