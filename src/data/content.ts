const BASE = 'https://matchthemes.com/demowp/gleam/wp-content/uploads'

export const images = {
  logoWhite: `${BASE}/gleam-white.png`,
  logoDark: `${BASE}/gleam-dark.png`,
  slider1: `${BASE}/slider-1.jpg`,
  slider2: `${BASE}/slider-2.jpg`,
  slider3: `${BASE}/slider-3.jpg`,
} as const

export const heroSlides = [
  {
    id: 1,
    image: images.slider1,
    title: 'Creative Photography Studio',
    subtitle:
      'Cum et labore appareat, te est nostrum eligendi adipisci. Tota quas habeo eu vel. Vel autem apeirian primis.',
    cta: 'Find More',
  },
  {
    id: 2,
    image: images.slider2,
    title: 'Emotions and Happiness',
    subtitle: 'Aperiri sanctus eam ei, simul dolorum vel ex',
    cta: 'Find More',
  },
  {
    id: 3,
    image: images.slider3,
    title: 'Unique Moments',
    subtitle: 'Ridens delicata vix id, aliquid argumentum at iusit',
    cta: 'Find More',
  },
]

export const navItems = [
  {
    label: 'Home',
    href: '#home',
    children: ['Home Video', 'Home 1', 'Home 2', 'Home 3'],
  },
  {
    label: 'Pages',
    href: '#about',
    children: ['About Us', 'Our Team', 'Pricing', 'FAQ'],
  },
  {
    label: 'Portfolio',
    href: '#portfolio',
    children: ['Albums Grid', 'Albums Masonry', 'Full Screen Grid', 'Metro Style'],
  },
  {
    label: 'Blog',
    href: '#blog',
    children: ['Blog List', 'Blog Grid', 'Blog Classic'],
  },
  { label: 'Contact', href: '#contact' },
]

export const portfolioItems = [
  { title: 'Ellen & James', image: `${BASE}/gal-2-01-850x618.jpg`, tall: false },
  { title: 'Sara & David', image: `${BASE}/gal-4-05-850x1100.jpg`, tall: true },
  { title: 'Carla & Mike', image: `${BASE}/gal-3-01-850x618.jpg`, tall: false },
  { title: 'Black & White', image: `${BASE}/gal-5-04-850x1100.jpg`, tall: true },
  { title: 'Bella Blue', image: `${BASE}/gal-feature-a-850x800.jpg`, tall: false },
  { title: 'White Buildings', image: `${BASE}/gal-feature-b-850x800.jpg`, tall: false },
  { title: 'Summer Days', image: `${BASE}/gal-8-01-850x618.jpg`, tall: false },
  { title: 'Crazy Mood', image: `${BASE}/gal-8-04-850x618.jpg`, tall: false },
  { title: 'Retro Shoot', image: `${BASE}/gal-5-05-850x618.jpg`, tall: false },
  { title: 'Summer Vibes', image: `${BASE}/gal-8-03-850x618.jpg`, tall: false },
]

export const blogPosts = [
  {
    title: 'Lovely Wedding',
    image: `${BASE}/blog-9-850x800.jpg`,
    excerpt:
      'Arnare varius mauris eu commodo. Aenean nibh risus, rhoncus eget consectetur ac. Consectetur adipiscing elit. Vivamus auctor condimentum sem et ...',
  },
  {
    title: 'New Dress Collection',
    image: `${BASE}/blog-8-850x800.jpg`,
    excerpt:
      'Arnare varius mauris eu commodo. Aenean nibh risus, rhoncus eget consectetur ac. Consectetur adipiscing elit. Vivamus auctor condimentum sem et ...',
  },
  {
    title: 'Family Moments',
    image: `${BASE}/blog-2-850x800.jpg`,
    excerpt:
      'Arnare varius mauris eu commodo. Aenean nibh risus, rhoncus eget consectetur ac. Consectetur adipiscing elit. Vivamus auctor condimentum sem et ...',
  },
]

export const instagramImages = [
  { src: `${BASE}/gal-2-01-850x618.jpg`, alt: "Monet's garden at Giverny" },
  { src: `${BASE}/gal-8-03-850x618.jpg`, alt: 'spot the 3rd subject' },
  { src: `${BASE}/gal-4-05-850x1100.jpg`, alt: 'Summer portrait' },
  { src: `${BASE}/gal-feature-a-850x800.jpg`, alt: 'Bella Blue' },
  { src: `${BASE}/gal-5-04-850x1100.jpg`, alt: 'Black & White' },
  { src: `${BASE}/gal-8-01-850x618.jpg`, alt: 'Summer Days' },
  { src: `${BASE}/gal-3-01-850x618.jpg`, alt: 'Carla & Mike' },
  { src: `${BASE}/gal-5-05-850x618.jpg`, alt: 'Retro Shoot' },
]

export const contactInfo = {
  address: '40 Park Ave, Brooklyn, New York',
  phone: '1-800-111-2222',
  email: 'info@gleam.com',
}
