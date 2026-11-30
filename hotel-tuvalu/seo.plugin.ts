/**
 * Plugin de compilación: genera metadatos SEO, Open Graph, Schema.org,
 * sitemap.xml y robots.txt a partir de src/config/hotel.ts.
 * Así, los datos del hotel se editan en un solo lugar.
 */
import type { Plugin } from 'vite'
import { hotel, seo, routes } from './src/config/hotel.ts'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const abs = (path: string) => hotel.siteUrl.replace(/\/$/, '') + path

/** Datos estructurados: solo información verificada. Los campos vacíos se omiten. */
function hotelSchema() {
  const amenityNames: Record<string, string> = {
    restaurante: 'Restaurante',
    desayuno: 'Desayuno americano',
    wifi: 'Wi-Fi',
    parqueadero: 'Parqueadero',
    recepcion: 'Recepción 24 horas',
    'room-service': 'Servicio a la habitación',
    reuniones: 'Sala de reuniones',
    accesibilidad: 'Accesibilidad para personas con movilidad reducida',
    lavanderia: 'Lavandería (con costo adicional)',
  }
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': abs('/#hotel'),
    name: hotel.name,
    description: hotel.shortDescription,
    url: abs('/'),
    numberOfRooms: hotel.roomCount,
    address: {
      '@type': 'PostalAddress',
      streetAddress: hotel.address.street,
      addressLocality: hotel.address.city,
      addressRegion: hotel.address.region,
      addressCountry: hotel.address.countryCode,
      ...(hotel.address.postalCode ? { postalCode: hotel.address.postalCode } : {}),
    },
    geo: { '@type': 'GeoCoordinates', latitude: hotel.geo.lat, longitude: hotel.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${hotel.geo.lat},${hotel.geo.lng}`,
    amenityFeature: hotel.services.map((s) => ({
      '@type': 'LocationFeatureSpecification',
      name: amenityNames[s.id] ?? s.title,
      value: true,
    })),
  }
  if (hotel.contact.phoneDial) schema.telephone = hotel.contact.phoneDial
  if (hotel.contact.email) schema.email = hotel.contact.email
  if (hotel.booking.checkIn) schema.checkinTime = hotel.booking.checkIn
  if (hotel.booking.checkOut) schema.checkoutTime = hotel.booking.checkOut
  if (hotel.heroPhoto.src) schema.image = abs(hotel.heroPhoto.src)
  const sameAs = [hotel.social.instagram, hotel.social.facebook].filter(Boolean)
  if (sameAs.length) schema.sameAs = sameAs
  return schema
}

type PageMeta = { title: string; description: string; path: string; index: boolean }

function headTags(page: PageMeta, withSchema: boolean) {
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    page.path === '/' ? `<meta name="keywords" content="${esc(seo.keywords)}" />` : '',
    `<meta name="robots" content="${page.index ? 'index, follow' : 'noindex, follow'}" />`,
    `<link rel="canonical" href="${abs(page.path)}" />`,
    `<meta name="geo.region" content="CO-BOY" />`,
    `<meta name="geo.placename" content="Paipa" />`,
    `<meta name="geo.position" content="${hotel.geo.lat};${hotel.geo.lng}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(hotel.name)}" />`,
    `<meta property="og:locale" content="${seo.locale}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${abs(page.path)}" />`,
    `<meta property="og:image" content="${abs(seo.ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(hotel.name)} · Paipa, Boyacá" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${abs(seo.ogImage)}" />`,
  ]
  if (withSchema) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(hotelSchema()).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return tags.filter(Boolean).join('\n    ')
}

const pages: Record<string, PageMeta> = {
  'index.html': { title: seo.title, description: seo.description, path: routes.home, index: true },
  'politica-de-privacidad/index.html': {
    title: `Política de privacidad | ${hotel.name}`,
    description: `Política de privacidad del sitio web de ${hotel.name}, Paipa, Boyacá.`,
    path: routes.privacy,
    index: true,
  },
  'tratamiento-de-datos/index.html': {
    title: `Política de tratamiento de datos personales | ${hotel.name}`,
    description: `Política de tratamiento de datos personales de ${hotel.name} conforme a la Ley 1581 de 2012.`,
    path: routes.dataPolicy,
    index: true,
  },
}

export function seoPlugin(): Plugin {
  return {
    name: 'tuvalu-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const key = Object.keys(pages).sort((a, b) => b.length - a.length).find((k) => ctx.filename.replace(/\\/g, '/').endsWith(k)) ?? 'index.html'
        const page = pages[key]
        return html.replace('<!--seo-->', headTags(page, key === 'index.html'))
      },
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = Object.values(pages)
        .filter((p) => p.index)
        .map(
          (p) =>
            `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.path === '/' ? '1.0' : '0.3'}</priority>\n  </url>`,
        )
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`,
      })
    },
  }
}
