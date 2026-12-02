import services from './data/services.json'
import policies from './data/policies.json'

export const SITE = {
  name: 'WestBay SPA',
  url: 'https://westbayspa.ae',
  phone: '+971 58 890 8121',
  tel: 'tel:+971588908121',
  whatsapp: 'https://wa.me/971588908121',
  email: 'westbayspauae@gmail.com',
  address: 'West Bay Abu Dhabi, Corniche Rd, in front of Radisson Blu Hotel, Al Bateen, Abu Dhabi, UAE',
  shortAddress: 'West Bay Spa, Corniche Road - Abu Dhabi',
  map: 'https://maps.app.goo.gl/zj89Vu4uN822CXWLA',
  mapEmbed:
    'https://maps.google.com/maps?q=West%20Bay%20Spa%20Corniche%20Rd%20-%20Al%20Bateen%20-%20W10%2001%20-%20Abu%20Dhabi%20-%20United%20Arab%20Emirates&t=m&z=16&output=embed&iwloc=near',
  hours: '10:00 AM – 3:00 AM, daily',
  facebook: 'https://www.facebook.com/people/West-Bay-Spa/100088857293418/',
  instagram: 'https://www.instagram.com/westbayspa.ae/',
}

export { services, policies }

export const therapistsHome = [
  { name: 'Natali', img: 'natali', text: 'From Russia, 27 years old, 6 years of experience. Deep Muscle Recovery massage specialist in Abu Dhabi - relieves tension, restores mobility and leaves you energized' },
  { name: 'Alla', img: 'alla', text: 'From Ukraine, 24 years old, 4 years of experience. Signature Bamboo Fusion massage in Abu Dhabi - warm bamboo and deep, targeted pressure for lasting muscle relief' },
  { name: 'Zara', img: 'zara', text: 'From Ukraine, 29 years old, 8 years of experience. Thai Tranquility Therapy in Abu Dhabi - mindful stretching and warm oils that restore balance and energy' },
  { name: 'Natali', img: 'natali-2', text: 'From Ukraine, 28 years old, 8 years of experience. Double Relaxation four-hands massage in Abu Dhabi - two therapists in perfect sync for the ultimate relaxation' },
]

export const therapistsAll = [
  ['Natali', 'natali'], ['Alla', 'alla'], ['Zara', 'zara'], ['Lali', 'lali'], ['Vlada', 'vlada'],
  ['Kamila', 'kamila'], ['Polina', 'polina'], ['Victoria', 'victoria'], ['Lina', 'lina'],
  ['Elizabeth', 'elizabeth'], ['Elisa', 'elisa'],
].map(([name, img]) => ({ name, img }))

export const galleryCount = 36

const desc = (t) => (t.length > 155 ? t.slice(0, 152).replace(/\s+\S*$/, '') + '…' : t)

// Every route of the site with its title and description (used for prerender, sitemap and <head>).
export const routes = [
  { path: '/', title: 'Best Massage & Spa Abu Dhabi | Professional European Massage', description: 'WestBay SPA is a professional massage center on Corniche Road, Abu Dhabi. European, Swedish, hot stone and deep tissue massage. Open daily 10:00 AM – 3:00 AM.' },
  { path: '/our-therapists/', title: 'Our Therapists | WestBay SPA Abu Dhabi', description: 'Meet the professional massage therapists of WestBay SPA in Abu Dhabi.' },
  { path: '/gallery/', title: 'Gallery | WestBay SPA Abu Dhabi', description: 'Photos of WestBay SPA on Corniche Road, Abu Dhabi: massage rooms, jacuzzi and interiors.' },
  ...services.map((s) => ({ path: `/services/${s.slug}/`, title: `${s.title} in Abu Dhabi | WestBay SPA`, description: desc(s.paragraphs[0]) })),
  ...Object.entries(policies).map(([slug, p]) => ({ path: `/${slug}/`, title: `${p.title} | West Bay Spa`, description: desc(p.blocks.find((b) => b.t === 'p')?.text || p.title) })),
]

export const metaFor = (pathname) => {
  const p = pathname.endsWith('/') ? pathname : pathname + '/'
  return routes.find((r) => r.path === p) || { path: p, title: 'Page not found | WestBay SPA', description: '', notFound: true }
}
