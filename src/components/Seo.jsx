import { useEffect } from 'react'
import { site } from '../data/apartments'
import { languages } from '../i18n'
import { useI18n } from '../i18n/LanguageContext'

function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href, extra = {}) {
  const selector = Object.entries(extra)
    .map(([k, v]) => `[${k}="${v}"]`)
    .join('')
  let el = document.head.querySelector(`link[rel="${rel}"]${selector}`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function absoluteUrl(path) {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : site.siteUrl
  if (path.startsWith('http')) return path
  return `${origin.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`
}

export default function Seo({ apartment }) {
  const { t, lang, language, m } = useI18n()

  useEffect(() => {
    const title = m.meta.title
    const description = m.meta.description
    const keywords = m.meta.keywords
    const origin = window.location.origin
    const url = `${origin}${window.location.pathname}`
    const image = absoluteUrl(site.ogImage)
    const imageAlt =
      'Holiday Base beachfront apartment rental in Stalos - Chania - Crete - Greece'
    const aptName = apartment?.name ?? site.name

    const galleryImages = [
      image,
      absoluteUrl('/images/living-room.jpg'),
      absoluteUrl('/images/exterior.jpg'),
      absoluteUrl('/images/patio.jpg'),
    ]

    document.title = title
    document.documentElement.lang = language.htmlLang

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'keywords', keywords)
    upsertMeta('name', 'author', site.name)
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large')
    upsertMeta('name', 'geo.region', 'GR-M')
    upsertMeta('name', 'geo.placename', 'Stalos - Chania - Crete - Greece')
    upsertMeta(
      'name',
      'geo.position',
      `${site.coordinates.lat};${site.coordinates.lng}`,
    )
    upsertMeta(
      'name',
      'ICBM',
      `${site.coordinates.lat}, ${site.coordinates.lng}`,
    )

    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', site.name)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', image)
    upsertMeta('property', 'og:image:secure_url', image)
    upsertMeta('property', 'og:image:type', 'image/jpeg')
    upsertMeta('property', 'og:image:width', String(site.ogImageWidth))
    upsertMeta('property', 'og:image:height', String(site.ogImageHeight))
    upsertMeta('property', 'og:image:alt', imageAlt)
    upsertMeta('property', 'og:locale', language.locale)
    document.head
      .querySelectorAll('meta[property="og:locale:alternate"]')
      .forEach((el) => el.remove())
    languages
      .filter((l) => l.code !== lang)
      .forEach((l) => {
        const el = document.createElement('meta')
        el.setAttribute('property', 'og:locale:alternate')
        el.setAttribute('content', l.locale)
        document.head.appendChild(el)
      })

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
    upsertMeta('name', 'twitter:image:alt', imageAlt)

    upsertLink('canonical', url)
    languages.forEach((l) => {
      upsertLink('alternate', `${url}?lang=${l.code}`, {
        hreflang: l.htmlLang,
      })
    })
    upsertLink('alternate', url, { hreflang: 'x-default' })

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VacationRental',
          '@id': `${url}#vacation-rental`,
          name: aptName,
          description,
          url,
          image: galleryImages,
          photo: galleryImages.map((imgUrl) => ({
            '@type': 'ImageObject',
            contentUrl: imgUrl,
            url: imgUrl,
          })),
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'ΠΕΟ Κισσάμου Χανίων 32',
            addressLocality: 'Stalos',
            addressRegion: 'Chania - Crete',
            postalCode: '731 00',
            addressCountry: 'GR',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: site.coordinates.lat,
            longitude: site.coordinates.lng,
          },
          identifier: site.license,
          checkinTime: '16:00',
          checkoutTime: '11:00',
          petsAllowed: false,
          smokingAllowed: false,
          numberOfBedrooms: apartment?.bedrooms ?? 2,
          numberOfBathroomsTotal: apartment?.bathrooms ?? 1,
          occupancy: {
            '@type': 'QuantitativeValue',
            maxValue: apartment?.guests ?? 4,
          },
          amenityFeature: (apartment?.amenityCategories ?? [])
            .flatMap((cat) => cat.items)
            .slice(0, 20)
            .map((item) => ({
              '@type': 'LocationFeatureSpecification',
              name: item.label,
              value: true,
            })),
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: site.rating,
            bestRating: 10,
            reviewCount: site.reviewCount,
          },
          offers: {
            '@type': 'Offer',
            url: site.bookingUrl,
            availability:
              apartment?.status === 'coming-soon'
                ? 'https://schema.org/PreOrder'
                : 'https://schema.org/InStock',
            priceCurrency: 'EUR',
          },
        },
        {
          '@type': 'LodgingBusiness',
          '@id': `${url}#business`,
          name: site.name,
          description,
          url,
          image: galleryImages,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'ΠΕΟ Κισσάμου Χανίων 32',
            addressLocality: 'Stalos',
            addressRegion: 'Chania - Crete',
            postalCode: '731 00',
            addressCountry: 'GR',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: site.coordinates.lat,
            longitude: site.coordinates.lng,
          },
          priceRange: '€€',
          currenciesAccepted: 'EUR',
          paymentAccepted: 'Cash, Credit Card',
          availableLanguage: languages.map((l) => l.htmlLang),
        },
        {
          '@type': 'WebSite',
          '@id': `${url}#website`,
          name: site.name,
          url,
          inLanguage: languages.map((l) => l.htmlLang),
          publisher: { '@id': `${url}#business` },
          image,
        },
        {
          '@type': 'ImageObject',
          '@id': `${url}#primary-image`,
          url: image,
          contentUrl: image,
          width: site.ogImageWidth,
          height: site.ogImageHeight,
          caption: imageAlt,
          name: imageAlt,
        },
      ],
    }

    let script = document.getElementById('hb-jsonld')
    if (!script) {
      script = document.createElement('script')
      script.id = 'hb-jsonld'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(schema)
  }, [apartment, lang, language, m, t])

  return null
}
