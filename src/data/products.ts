// The ShopEase catalogue. Images live in public/images; update this file to
// change products, categories, prices and copy. Prices are in US dollars.

export type Category = 'smartphones' | 'laptops' | 'audio' | 'tablets' | 'wearables'

export const categories: { key: Category; label: string; image: string; blurb: string }[] = [
  { key: 'smartphones', label: 'Smartphones', image: '/images/categories/smartphones.jpg', blurb: 'Fast, focused and easy to use' },
  { key: 'laptops', label: 'Laptops', image: '/images/categories/laptops.jpg', blurb: 'Quiet power for work and study' },
  { key: 'audio', label: 'Audio', image: '/images/categories/audio.jpg', blurb: 'Clear sound, without the noise' },
  { key: 'tablets', label: 'Tablets', image: '/images/categories/tablets.jpg', blurb: 'A canvas for notes and ideas' },
  { key: 'wearables', label: 'Wearables', image: '/images/categories/wearables.jpg', blurb: 'Health and messages on your wrist' },
]

export interface Product {
  slug: string
  name: string
  price: number
  compareAt?: number
  category: Category
  image: string
  badge?: 'New' | 'Bestseller' | 'Low stock'
  short: string
  description: string
  details: string[]
  specs: string[]
  options?: { name: string; values: string[] }
  featured?: boolean
}

export const products: Product[] = [
  {
    slug: 'aura-x1',
    name: 'Aura X1',
    price: 899,
    compareAt: 999,
    category: 'smartphones',
    image: '/images/products/aura-x1.jpg',
    badge: 'New',
    short: '6.3-inch OLED · Dual camera',
    description:
      'A bright, calm flagship phone with a smooth 120 Hz OLED display, a dual 50 MP camera system and a battery that easily reaches the end of the day.',
    details: ['6.3-inch 120 Hz OLED display', 'Dual 50 MP rear cameras', '5,000 mAh battery with 45 W fast charge', 'Seven years of software updates'],
    specs: ['Aluminium frame with a matte glass back', 'IP68 dust and water resistance', 'USB-C, Wi-Fi 6E and Bluetooth 5.4', 'In the box: phone, USB-C cable and quick guide'],
    options: { name: 'Finish', values: ['Midnight', 'Mist', 'Sand'] },
    featured: true,
  },
  {
    slug: 'nova-mini',
    name: 'Nova Mini',
    price: 649,
    category: 'smartphones',
    image: '/images/products/nova-mini.jpg',
    badge: 'Bestseller',
    short: 'Compact 5.8-inch OLED · 5G',
    description:
      'Everything you love about a flagship, sized to fit one hand. The Nova Mini pairs a crisp OLED screen with a reliable 48 MP camera and an all-day battery.',
    details: ['5.8-inch OLED display', '48 MP main and 12 MP ultra-wide cameras', '4,200 mAh battery', '5G with dual SIM'],
    specs: ['Aerospace-grade aluminium frame', 'IP67 dust and water resistance', 'Face unlock and a side fingerprint sensor', 'In the box: phone, USB-C cable and quick guide'],
    options: { name: 'Finish', values: ['Graphite', 'Sky', 'Rose'] },
    featured: true,
  },
  {
    slug: 'pulse-5g',
    name: 'Pulse 5G',
    price: 429,
    category: 'smartphones',
    image: '/images/products/pulse-5g.jpg',
    short: '6.6-inch display · All-day battery',
    description:
      'A dependable 5G phone for everyday life. The large display makes messages, maps and videos easy to read, and the battery keeps going well into the evening.',
    details: ['6.6-inch 90 Hz display', '50 MP main camera', '5,000 mAh battery', '128 GB storage, expandable by microSD'],
    specs: ['Recycled aluminium frame', 'Side fingerprint sensor', 'Dual SIM and 5G', 'In the box: phone, USB-C cable and protective case'],
    options: { name: 'Finish', values: ['Ocean', 'Black', 'Lilac'] },
  },
  {
    slug: 'slate-book-air',
    name: 'Slate Book Air',
    price: 1199,
    category: 'laptops',
    image: '/images/products/slate-book-air.jpg',
    badge: 'New',
    short: '14-inch display · 16 GB · 512 GB SSD',
    description:
      'Thin enough to carry all day and fast enough for real work. The Slate Book Air stays quiet under light loads, wakes instantly and delivers a full workday on one charge.',
    details: ['14-inch 2.8K display', 'Eight-core processor with 16 GB memory', '512 GB solid-state storage', 'Up to 18 hours of battery life'],
    specs: ['Machined aluminium enclosure, 1.24 kg', 'Backlit keyboard and glass trackpad', 'Two USB-C ports, Wi-Fi 6E and Bluetooth 5.3', 'In the box: laptop, 65 W USB-C charger and quick guide'],
    options: { name: 'Finish', values: ['Silver', 'Space Grey', 'Starlight'] },
    featured: true,
  },
  {
    slug: 'forge-pro-16',
    name: 'Forge Pro 16',
    price: 1899,
    category: 'laptops',
    image: '/images/products/forge-pro-16.jpg',
    badge: 'Bestseller',
    short: '16-inch display · Pro chip · 1 TB SSD',
    description:
      'A desktop-class laptop for editing, rendering and everything that needs more headroom. The Forge Pro 16 pairs a vivid 16-inch display with active cooling that stays composed.',
    details: ['16-inch 3K mini-LED display', 'Twelve-core processor with 32 GB memory', '1 TB solid-state storage', 'Up to 22 hours of battery life'],
    specs: ['Machined aluminium enclosure, 2.1 kg', 'Six-speaker system with spatial audio', 'HDMI, SDXC and three USB-C ports', 'In the box: laptop, 140 W USB-C charger and quick guide'],
    options: { name: 'Finish', values: ['Space Black', 'Silver'] },
    featured: true,
  },
  {
    slug: 'slate-book-go',
    name: 'Slate Book Go',
    price: 799,
    category: 'laptops',
    image: '/images/products/slate-book-go.jpg',
    short: '13-inch display · 8 GB · 512 GB SSD',
    description:
      'A light, sturdy everyday laptop for classes, spreadsheets and streaming. Simple to set up, quiet in use and easy on the battery.',
    details: ['13-inch full HD display', 'Eight-core processor with 8 GB memory', '512 GB solid-state storage', 'Up to 15 hours of battery life'],
    specs: ['Recycled aluminium enclosure, 1.35 kg', 'Spill-resistant keyboard', 'Two USB-C ports, Wi-Fi 6 and Bluetooth 5.2', 'In the box: laptop, 45 W USB-C charger and quick guide'],
    options: { name: 'Finish', values: ['Silver', 'Sage'] },
  },
  {
    slug: 'halo-headphones',
    name: 'Halo Headphones',
    price: 349,
    category: 'audio',
    image: '/images/products/halo-headphones.jpg',
    badge: 'Bestseller',
    short: 'Over-ear · Active noise cancelling',
    description:
      'Warm, detailed sound with noise cancelling that quiets the cabin, the café and the open-plan office. Memory foam cushions keep you comfortable through long listening sessions.',
    details: ['40 mm custom drivers', 'Adaptive active noise cancelling', 'Up to 40 hours of battery life', 'Multipoint connection for two devices'],
    specs: ['Aluminium yokes with vegan leather cushions', 'USB-C charging and a 3.5 mm audio cable', 'Fold-flat design with a travel pouch', 'In the box: headphones, cable, pouch and quick guide'],
    options: { name: 'Colour', values: ['Sand', 'Graphite', 'Sage'] },
    featured: true,
  },
  {
    slug: 'echobuds-pro',
    name: 'EchoBuds Pro',
    price: 179,
    category: 'audio',
    image: '/images/products/echobuds-pro.jpg',
    badge: 'New',
    short: 'Wireless earbuds · Adaptive ANC',
    description:
      'Small, light and surprisingly full. EchoBuds Pro adapt noise cancelling to your surroundings and seal out distraction without feeling plugged in.',
    details: ['11 mm dynamic drivers', 'Adaptive noise cancelling and transparency mode', 'Up to 8 hours, or 32 hours with the case', 'Wireless charging case with USB-C'],
    specs: ['Sweat and water resistant (IPX4)', 'Touch controls and wear detection', 'Bluetooth 5.4 with multipoint connection', 'In the box: earbuds, charging case, three ear-tip sizes and USB-C cable'],
    options: { name: 'Colour', values: ['Graphite', 'White', 'Blush'] },
  },
  {
    slug: 'onyx-speaker',
    name: 'Onyx Speaker',
    price: 129,
    category: 'audio',
    image: '/images/products/onyx-speaker.jpg',
    short: 'Portable speaker · 18-hour battery',
    description:
      'A go-anywhere speaker with a surprisingly deep low end and a fabric shell that shrugs off knocks. Pair two for true stereo sound.',
    details: ['360-degree sound with passive bass radiators', 'Up to 18 hours of playback', 'IP67 dust and water resistance', 'Stereo pairing with a second Onyx'],
    specs: ['Recycled fabric wrap and silicone base', 'Bluetooth 5.3 with a 30 m range', 'USB-C charging, about 2.5 hours to full', 'In the box: speaker, USB-C cable and quick guide'],
    options: { name: 'Colour', values: ['Charcoal', 'Clay'] },
  },
  {
    slug: 'canvas-pad-11',
    name: 'Canvas Pad 11',
    price: 599,
    category: 'tablets',
    image: '/images/products/canvas-pad-11.jpg',
    badge: 'Bestseller',
    short: '11-inch display · 128 GB · Keyboard folio',
    description:
      'A tablet that works as a sketchbook in the morning and a laptop after lunch. The bright 11-inch display, magnetic keyboard folio and pressure-sensitive stylus cover notes, drawings and email.',
    details: ['11-inch 2.5K display with 120 Hz refresh', '8 GB memory and 128 GB storage', 'Magnetic keyboard folio included', 'Up to 12 hours of battery life'],
    specs: ['Aluminium enclosure, 480 g for the tablet alone', 'Four-speaker audio with dual microphones', 'USB-C, Wi-Fi 6E and Bluetooth 5.3', 'In the box: tablet, keyboard folio, stylus and USB-C cable'],
    options: { name: 'Colour', values: ['Silver', 'Blue', 'Lilac'] },
    featured: true,
  },
  {
    slug: 'canvas-pad-mini',
    name: 'Canvas Pad Mini',
    price: 449,
    category: 'tablets',
    image: '/images/products/canvas-pad-mini.jpg',
    short: '8.3-inch display · 64 GB',
    description:
      'The Canvas experience in a size that fits a coat pocket or a small bag. Light enough for commuting, big enough for films and e-books.',
    details: ['8.3-inch Liquid display', '8 GB memory and 64 GB storage', 'Up to 10 hours of battery life', 'Works with the Canvas Stylus, sold separately'],
    specs: ['Aluminium enclosure, 293 g', 'Stereo speakers and dual microphones', 'USB-C, Wi-Fi 6 and Bluetooth 5.3', 'In the box: tablet, USB-C cable and quick guide'],
    options: { name: 'Colour', values: ['Silver', 'Starlight', 'Pink'] },
  },
  {
    slug: 'inkpad-10',
    name: 'Inkpad 10',
    price: 329,
    category: 'tablets',
    image: '/images/products/inkpad-10.jpg',
    short: '10.1-inch paper display · Stylus included',
    description:
      'A focused tablet for reading and writing. The paper-like display is easy on the eyes in any light, and the included stylus feels natural on notes and sketches.',
    details: ['10.1-inch matte paper-like display', '64 GB storage for books and files', 'Up to three weeks of battery life', 'Stylus included'],
    specs: ['Recycled aluminium enclosure, 420 g', 'USB-C charging and file transfer', 'Wi-Fi 5 and Bluetooth 5.0', 'In the box: tablet, stylus, USB-C cable and quick guide'],
    options: { name: 'Colour', values: ['Graphite', 'Sage'] },
  },
  {
    slug: 'orbit-watch-5',
    name: 'Orbit Watch 5',
    price: 399,
    category: 'wearables',
    image: '/images/products/orbit-watch-5.jpg',
    badge: 'New',
    short: '45 mm · Health and sleep tracking',
    description:
      'A polished everyday smartwatch with a bright always-on display, precise heart-rate and sleep tracking, and a battery that lasts two days.',
    details: ['45 mm always-on AMOLED display', 'Heart rate, sleep and blood-oxygen tracking', 'Up to 48 hours of battery life', '5 ATM water resistance'],
    specs: ['Aluminium case with a soft-touch sport band', 'Built-in GPS, NFC and Bluetooth 5.3', 'Magnetic charger included', 'In the box: watch, two band sizes, charger and quick guide'],
    options: { name: 'Finish', values: ['Aluminium', 'Graphite', 'Gold'] },
    featured: true,
  },
  {
    slug: 'orbit-watch-se',
    name: 'Orbit Watch SE',
    price: 249,
    category: 'wearables',
    image: '/images/products/orbit-watch-se.jpg',
    badge: 'Bestseller',
    short: '41 mm · Essential health tracking',
    description:
      'The essentials in a slimmer case. Track workouts, sleep and heart rate, see notifications at a glance and go a full day without hunting for a charger.',
    details: ['41 mm always-on display', 'Heart rate and sleep tracking', 'Up to 24 hours of battery life', '5 ATM water resistance'],
    specs: ['Aluminium case with a woven stainless-steel mesh band', 'Built-in GPS and Bluetooth 5.2', 'Magnetic charger included', 'In the box: watch, charger and quick guide'],
    options: { name: 'Finish', values: ['Silver', 'Starlight', 'Midnight'] },
  },
  {
    slug: 'pulse-band-3',
    name: 'Pulse Band 3',
    price: 149,
    category: 'wearables',
    image: '/images/products/pulse-band-3.jpg',
    short: 'Fitness band · 10-day battery',
    description:
      'A slim band that quietly tracks steps, sleep, workouts and heart rate. The clear screen shows what matters and the battery lasts well over a week.',
    details: ['1.6-inch AMOLED display', 'Heart rate, sleep and stress tracking', 'Up to 10 days of battery life', '5 ATM water resistance'],
    specs: ['Recycled aluminium case with a silicone band', 'Bluetooth 5.2 with connected GPS from your phone', 'Magnetic pin charger included', 'In the box: band, two strap sizes, charger and quick guide'],
    options: { name: 'Colour', values: ['Black', 'Ivory', 'Coral'] },
  },
]

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)
export const featured = products.filter((p) => p.featured)
export const newArrivals = products.filter((p) => p.badge === 'New')

export const FREE_SHIPPING_AT = 500
