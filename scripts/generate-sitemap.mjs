/**
 * Regenerates public/sitemap.xml and public/robots.txt from site.siteUrl.
 * Run: node scripts/generate-sitemap.mjs
 * Or automatically via npm run build (prebuild).
 */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')

/** Keep in sync with src/data/apartments.js → site.siteUrl */
const SITE_URL = (process.env.VITE_SITE_URL || 'https://holidaybase-chania.com').replace(
  /\/$/,
  '',
)

const langs = ['en', 'el', 'de', 'fr', 'it']
const today = new Date().toISOString().slice(0, 10)

const images = [
  {
    path: '/og-image.jpg',
    title: 'Holiday Base — beachfront apartment in Stalos - Chania - Crete - Greece',
    caption:
      'Modern beachfront holiday apartment rental 20 m from Stalos Beach in Chania - Crete - Greece',
  },
  {
    path: '/images/living-room.jpg',
    title: 'Holiday Base living room — Stalos - Chania',
    caption:
      'Modern living area in Holiday Base apartment, Stalos - Chania - Crete - Greece',
  },
  {
    path: '/images/exterior.jpg',
    title: 'Holiday Base exterior near Stalos Beach - Chania',
    caption:
      'Beachfront Holiday Base building overlooking the Cretan sea in Stalos - Chania - Greece',
  },
  {
    path: '/images/patio.jpg',
    title: 'Holiday Base patio — Stalos - Chania - Crete',
    caption:
      'Sunny outdoor patio at Holiday Base apartment rental in Stalos - Chania - Crete - Greece',
  },
]

function hreflangLinks() {
  return [
    ...langs.map(
      (code) =>
        `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}/?lang=${code}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
  ].join('\n')
}

function imageEntries() {
  return images
    .map(
      (img) => `    <image:image>
      <image:loc>${SITE_URL}${img.path}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`,
    )
    .join('\n')
}

function escapeXml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

const langUrls = langs
  .map(
    (code) => `  <url>
    <loc>${SITE_URL}/?lang=${code}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
${hreflangLinks()}
  </url>`,
  )
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${hreflangLinks()}
${imageEntries()}
  </url>
${langUrls}
</urlset>
`

const robots = `# Holiday Base — Stalos - Chania - Crete - Greece
User-agent: *
Allow: /

# Social / search thumbnail
Allow: /og-image.jpg
Allow: /images/

Sitemap: ${SITE_URL}/sitemap.xml
`

writeFileSync(join(publicDir, 'sitemap.xml'), sitemap)
writeFileSync(join(publicDir, 'robots.txt'), robots)
console.log(`Sitemap & robots written for ${SITE_URL}`)
