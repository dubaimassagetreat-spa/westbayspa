// Renders every route to static HTML (dist/<route>/index.html) and writes sitemap.xml.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render, routes, metaFor, SITE } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')))
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
// Inline the stylesheet (it is small) so that no request blocks the first paint, and preload the two main fonts.
template = template.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => {
  const fonts = fs.readdirSync(path.join(dist, 'assets')).filter((f) => /^(philosopher-latin-400|dm-sans-latin-400)-normal-.*\.woff2$/.test(f))
  const preload = fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`).join('')
  return `${preload}<style>${fs.readFileSync(path.join(dist, href), 'utf8')}</style>`
})
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'DaySpa', name: SITE.name, url: SITE.url + '/',
  telephone: '+971588908121', email: SITE.email, image: SITE.url + '/img/about.webp',
  address: { '@type': 'PostalAddress', streetAddress: 'Corniche Rd, Al Bateen', addressLocality: 'Abu Dhabi', addressCountry: 'AE' },
  openingHours: 'Mo-Su 10:00-03:00', sameAs: [SITE.facebook, SITE.instagram], priceRange: 'AED 470 – 1,890',
}

const page = (url) => {
  const m = metaFor(url)
  const canonical = SITE.url + m.path
  const head = [
    `<title>${esc(m.title)}</title>`,
    m.description && `<meta name="description" content="${esc(m.description)}" />`,
    m.notFound ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${SITE.url}/img/about.webp" />`,
    url === '/' && '<link rel="preload" as="image" href="/img/hero-poster-800.webp" imagesrcset="/img/hero-poster-800.webp 800w, /img/hero-poster.webp 1600w" imagesizes="100vw" fetchpriority="high" />',
    url === '/' && `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
  return template.replace('<!--head-->', head).replace('<!--app-->', render(url))
}

for (const r of routes) {
  const file = path.join(dist, r.path, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(r.path))
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404/'))
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${SITE.url}${r.path}</loc></url>`).join('\n')}\n</urlset>\n`,
)
fs.rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${routes.length} pages`)
