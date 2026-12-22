import type { Category } from '../types'

export interface TaxonomyType {
  slug: string
  name: string
  synonyms: string[]
  icon: string
}

export interface TaxonomyGroup {
  slug: string
  name: string
  synonyms: string[]
  icon: string
  types: TaxonomyType[]
}

export interface TaxonomyCategory extends Category {
  groups: TaxonomyGroup[]
  synonyms: string[]
}

export const taxonomy: TaxonomyCategory[] = [
  {
    slug: 'mobile-audio',
    name: 'Mobile & Audio',
    tagline: 'Phones, charging, personal audio and everyday essentials.',
    icon: 'smartphone',
    synonyms: ['mobile', 'phone', 'audio', 'মোবাইল', 'ফোন', 'অডিও'],
    groups: [
      { slug: 'phones-tablets', name: 'Phones & Tablets', synonyms: ["phones", "tablets", "ফোন", "ট্যাবলেট"], icon: 'smartphone', types: [
        { slug: 'smartphones', name: 'Smartphones', synonyms: ['smartphone', 'mobile phone', 'ফোন', 'স্মার্টফোন'], icon: 'smartphone' },
        { slug: 'tablets', name: 'Tablets', synonyms: ['tablet', 'ট্যাবলেট'], icon: 'tablet' },
      ] },
      { slug: 'charging-power', name: 'Charging & Power', synonyms: ["charging", "power", "চার্জিং", "পাওয়ার"], icon: 'battery-charging', types: [
        { slug: 'chargers-adapters', name: 'Chargers & Adapters', synonyms: ['charger', 'adapter', 'চার্জার', 'অ্যাডাপ্টার'], icon: 'plug-zap' },
        { slug: 'data-cables', name: 'Data Cables', synonyms: ['cable', 'usb cable', 'কেবল', 'ডাটা ক্যাবল'], icon: 'cable' },
        { slug: 'power-banks', name: 'Power Banks', synonyms: ['powerbank', 'power bank', 'পাওয়ার ব্যাংক'], icon: 'battery-charging' },
      ] },
      { slug: 'protection-holders', name: 'Protection & Holders', synonyms: ["phone protection", "holders", "প্রটেকশন", "হোল্ডার"], icon: 'shield', types: [
        { slug: 'phone-cases-covers', name: 'Phone Cases & Covers', synonyms: ['case', 'cover', 'ফোন কভার', 'কেস'], icon: 'shield' },
        { slug: 'screen-protectors', name: 'Screen Protectors', synonyms: ['screen guard', 'tempered glass', 'স্ক্রিন প্রটেক্টর'], icon: 'shield-check' },
        { slug: 'mobile-holders', name: 'Mobile Holders', synonyms: ['phone holder', 'মোবাইল হোল্ডার'], icon: 'smartphone' },
      ] },
      { slug: 'earphones-headphones', name: 'Earphones & Headphones', synonyms: ["earphones", "headphones", "ইয়ারফোন", "হেডফোন"], icon: 'headphones', types: [
        { slug: 'tws-earbuds', name: 'TWS Earbuds', synonyms: ['earbuds', 'earphone', 'airpods', 'ইয়ারবাড', 'ইয়ারফোন'], icon: 'earbuds' },
        { slug: 'bluetooth-neckbands', name: 'Bluetooth Neckbands', synonyms: ['neckband', 'নেকব্যান্ড'], icon: 'headphones' },
        { slug: 'wireless-headphones', name: 'Wireless Headphones', synonyms: ['headphones', 'headset', 'হেডফোন'], icon: 'headphones' },
        { slug: 'wired-earphones', name: 'Wired Earphones', synonyms: ['wired earphone', 'তারযুক্ত ইয়ারফোন'], icon: 'headphones' },
      ] },
      { slug: 'speakers-microphones', name: 'Speakers & Microphones', synonyms: ["speakers", "microphones", "স্পিকার", "মাইক্রোফোন"], icon: 'speaker', types: [
        { slug: 'bluetooth-speakers', name: 'Bluetooth Speakers', synonyms: ['speaker', 'ব্লুটুথ স্পিকার', 'স্পিকার'], icon: 'speaker' },
        { slug: 'soundbars', name: 'Soundbars', synonyms: ['sound bar', 'সাউন্ডবার'], icon: 'speaker' },
        { slug: 'microphones', name: 'Microphones', synonyms: ['mic', 'মাইক্রোফোন'], icon: 'mic' },
      ] },
    ],
  },
  {
    slug: 'computer-gaming',
    name: 'Computer & Gaming',
    tagline: 'Computers, peripherals, storage and gaming gear.',
    icon: 'laptop',
    synonyms: ['computer', 'pc', 'gaming', 'কম্পিউটার', 'গেমিং'],
    groups: [
      { slug: 'computers', name: 'Computers', synonyms: ["computer", "laptop", "কম্পিউটার", "ল্যাপটপ"], icon: 'laptop', types: [
        { slug: 'laptops', name: 'Laptops', synonyms: ['laptop', 'notebook', 'ল্যাপটপ'], icon: 'laptop' },
      ] },
      { slug: 'input-peripherals', name: 'Input & Peripherals', synonyms: ["keyboard", "mouse", "peripherals", "কিবোর্ড", "মাউস"], icon: 'keyboard', types: [
        { slug: 'keyboard-mouse', name: 'Keyboard & Mouse', synonyms: ['keyboard', 'mouse', 'কিবোর্ড', 'মাউস'], icon: 'keyboard' },
        { slug: 'webcams', name: 'Webcams', synonyms: ['web cam', 'ওয়েবক্যাম'], icon: 'camera' },
      ] },
      { slug: 'laptop-accessories', name: 'Laptop Accessories', synonyms: ["laptop accessories", "ল্যাপটপ এক্সেসরিজ"], icon: 'briefcase', types: [
        { slug: 'laptop-stands', name: 'Laptop Stands', synonyms: ['laptop stand', 'ল্যাপটপ স্ট্যান্ড'], icon: 'laptop' },
        { slug: 'laptop-bags', name: 'Laptop Bags', synonyms: ['laptop bag', 'ল্যাপটপ ব্যাগ'], icon: 'briefcase' },
        { slug: 'cooling-pads', name: 'Cooling Pads', synonyms: ['cooling pad', 'কুলিং প্যাড'], icon: 'fan' },
      ] },
      { slug: 'connectivity-storage', name: 'Connectivity & Storage', synonyms: ["usb", "storage", "connectivity", "স্টোরেজ", "ইউএসবি"], icon: 'usb', types: [
        { slug: 'usb-hubs', name: 'USB Hubs', synonyms: ['usb hub', 'হাব'], icon: 'usb' },
        { slug: 'usb-drives-memory-cards', name: 'USB Drives & Memory Cards', synonyms: ['pendrive', 'memory card', 'পেনড্রাইভ', 'মেমোরি কার্ড'], icon: 'database' },
      ] },
      { slug: 'gaming-gear', name: 'Gaming Gear', synonyms: ["gaming", "game accessories", "গেমিং", "গেমিং গিয়ার"], icon: 'gamepad', types: [
        { slug: 'gaming-controllers', name: 'Gaming Controllers', synonyms: ['controller', 'gamepad', 'গেমপ্যাড'], icon: 'gamepad' },
        { slug: 'gaming-headphones', name: 'Gaming Headphones', synonyms: ['gaming headset', 'গেমিং হেডফোন'], icon: 'headphones' },
        { slug: 'gaming-keyboards', name: 'Gaming Keyboards', synonyms: ['gaming keyboard', 'rgb keyboard', 'গেমিং কিবোর্ড'], icon: 'keyboard' },
        { slug: 'gaming-mouse', name: 'Gaming Mouse', synonyms: ['gaming mouse', 'গেমিং মাউস'], icon: 'mouse' },
        { slug: 'rgb-accessories', name: 'RGB Accessories', synonyms: ['rgb', 'rgb light', 'আরজিবি লাইট'], icon: 'lightbulb' },
      ] },
    ],
  },
  {
    slug: 'smart-security',
    name: 'Smart Devices & Security',
    tagline: 'Wearables, smart home devices, cameras and security.',
    icon: 'watch',
    synonyms: ['smart devices', 'security', 'wearable', 'স্মার্ট ডিভাইস', 'নিরাপত্তা'],
    groups: [
      { slug: 'wearables', name: 'Wearables', synonyms: ["wearable", "watches", "bands", "পরিধেয়", "ঘড়ি"], icon: 'watch', types: [
        { slug: 'smart-watches', name: 'Smart Watches', synonyms: ['smartwatch', 'watch', 'স্মার্ট ওয়াচ', 'ঘড়ি'], icon: 'watch' },
        { slug: 'smart-bands', name: 'Smart Bands', synonyms: ['fitness band', 'smart band', 'ফিটনেস ব্যান্ড'], icon: 'watch' },
      ] },
      { slug: 'smart-home', name: 'Smart Home', synonyms: ["smart home", "smart plug", "স্মার্ট হোম"], icon: 'house', types: [
        { slug: 'smart-home-devices', name: 'Smart Home Devices', synonyms: ['smart plug', 'smart home', 'স্মার্ট হোম'], icon: 'house' },
        { slug: 'smart-lights', name: 'Smart Lights', synonyms: ['smart light', 'স্মার্ট লাইট'], icon: 'lightbulb' },
      ] },
      { slug: 'security-surveillance', name: 'Security & Surveillance', synonyms: ["security", "cctv", "surveillance", "নিরাপত্তা", "সিসিটিভি"], icon: 'camera', types: [
        { slug: 'cctv-cameras', name: 'CCTV Cameras', synonyms: ['cctv', 'সিসিটিভি'], icon: 'cctv' },
        { slug: 'wifi-cameras', name: 'Wi-Fi Cameras', synonyms: ['wifi camera', 'security camera', 'ওয়াইফাই ক্যামেরা'], icon: 'camera' },
        { slug: 'door-sensors', name: 'Door Sensors', synonyms: ['door sensor', 'ডোর সেন্সর'], icon: 'door-closed' },
        { slug: 'security-accessories', name: 'Security Accessories', synonyms: ['security accessory', 'নিরাপত্তা সরঞ্জাম'], icon: 'shield' },
      ] },
      { slug: 'tracking', name: 'Tracking', synonyms: ["tracker", "gps", "ট্র্যাকিং"], icon: 'map-pin', types: [
        { slug: 'tracking-devices', name: 'Tracking Devices', synonyms: ['tracker', 'gps tracker', 'ট্র্যাকার'], icon: 'map-pin' },
      ] },
      { slug: 'cameras', name: 'Cameras', synonyms: ["camera", "ক্যামেরা"], icon: 'camera', types: [
        { slug: 'digital-action-cameras', name: 'Digital & Action Cameras', synonyms: ['digital camera', 'action camera', 'ক্যামেরা'], icon: 'camera' },
      ] },
    ],
  },
  {
    slug: 'home-care-electrical',
    name: 'Home, Personal Care & Electrical',
    tagline: 'Personal care, kitchen, home comfort and electrical essentials.',
    icon: 'house',
    synonyms: ['home', 'personal care', 'electrical', 'হোম', 'পার্সোনাল কেয়ার'],
    groups: [
      { slug: 'hair-care-styling', name: 'Hair Care & Styling', synonyms: ["hair styling", "চুলের যত্ন", "হেয়ার স্টাইলিং"], icon: 'wind', types: [
        { slug: 'hair-dryers', name: 'Hair Dryers', synonyms: ['hair dryer', 'হেয়ার ড্রায়ার'], icon: 'wind' },
        { slug: 'hair-straighteners', name: 'Hair Straighteners', synonyms: ['straightener', 'হেয়ার স্ট্রেইটনার'], icon: 'wind' },
        { slug: 'hair-curlers', name: 'Hair Curlers', synonyms: ['curler', 'হেয়ার কার্লার'], icon: 'wind' },
      ] },
      { slug: 'grooming-wellness', name: 'Grooming & Wellness', synonyms: ["grooming", "wellness", "গ্রুমিং", "ওয়েলনেস"], icon: 'activity', types: [
        { slug: 'hair-trimmers', name: 'Hair Trimmers', synonyms: ['trimmer', 'ট্রিমার'], icon: 'scissors' },
        { slug: 'shavers', name: 'Shavers', synonyms: ['shaver', 'শেভার'], icon: 'scissors' },
        { slug: 'grooming-kits', name: 'Grooming Kits', synonyms: ['grooming kit', 'গ্রুমিং কিট'], icon: 'package' },
        { slug: 'massagers', name: 'Massagers', synonyms: ['massage', 'ম্যাসাজার'], icon: 'activity' },
      ] },
      { slug: 'kitchen', name: 'Kitchen', synonyms: ["kitchen", "কিচেন"], icon: 'utensils', types: [
        { slug: 'electric-kettles', name: 'Electric Kettles', synonyms: ['kettle', 'কেটলি'], icon: 'coffee' },
        { slug: 'electric-grinders', name: 'Electric Grinders', synonyms: ['grinder', 'গ্রাইন্ডার'], icon: 'blend' },
        { slug: 'kitchen-gadgets', name: 'Kitchen Gadgets', synonyms: ['kitchen gadget', 'কিচেন গ্যাজেট'], icon: 'utensils' },
      ] },
      { slug: 'home-comfort', name: 'Home Comfort', synonyms: ["home comfort", "বাড়ির আরাম", "হোম কমফোর্ট"], icon: 'fan', types: [
        { slug: 'dry-irons', name: 'Dry Irons', synonyms: ['iron', 'ড্রাই আয়রন'], icon: 'plug' },
        { slug: 'mini-fans', name: 'Mini Fans', synonyms: ['mini fan', 'মিনি ফ্যান'], icon: 'fan' },
        { slug: 'room-heaters', name: 'Room Heaters', synonyms: ['heater', 'রুম হিটার'], icon: 'flame' },
      ] },
      { slug: 'lighting', name: 'Lighting', synonyms: ["lighting", "লাইটিং", "আলো"], icon: 'lightbulb', types: [
        { slug: 'led-lights', name: 'LED Lights', synonyms: ['led', 'এলইডি লাইট'], icon: 'lightbulb' },
        { slug: 'emergency-lights', name: 'Emergency Lights', synonyms: ['emergency light', 'ইমার্জেন্সি লাইট'], icon: 'lightbulb' },
        { slug: 'rechargeable-torches', name: 'Rechargeable Torches', synonyms: ['torch', 'টর্চ'], icon: 'flashlight' },
      ] },
      { slug: 'power-electrical', name: 'Power & Electrical', synonyms: ["electrical", "extension board", "বৈদ্যুতিক", "এক্সটেনশন বোর্ড"], icon: 'plug', types: [
        { slug: 'extension-boards-power-strips', name: 'Extension Boards & Power Strips', synonyms: ['extension board', 'power strip', 'এক্সটেনশন বোর্ড'], icon: 'plug' },
      ] },
    ],
  },
]

export const mainCategories: Category[] = taxonomy.map(({ slug, name, tagline, icon }) => ({ slug, name, tagline, icon }))
export const findCategory = (slug: string) => taxonomy.find(category => category.slug === slug)
export const findGroup = (slug: string) => taxonomy.flatMap(category => category.groups.map(group => ({ ...group, categorySlug: category.slug, categoryName: category.name }))).find(group => group.slug === slug)
export const findType = (slug: string) => taxonomy.flatMap(category => category.groups.flatMap(group => group.types.map(type => ({ ...type, groupSlug: group.slug, groupName: group.name, categorySlug: category.slug, categoryName: category.name })))).find(type => type.slug === slug)
export const allTaxonomyTypes = taxonomy.flatMap(category => category.groups.flatMap(group => group.types.map(type => ({ ...type, groupSlug: group.slug, groupName: group.name, categorySlug: category.slug, categoryName: category.name }))))

export const typeBySlug = (slug: string) => allTaxonomyTypes.find(type => type.slug === slug)
export const groupBySlug = (slug: string) => findGroup(slug)
