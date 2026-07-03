import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'

export default function Location({ apartment }) {
  const { t } = useI18n()

  if (apartment.status === 'coming-soon') return null

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${site.coordinates.lng - 0.02}%2C${site.coordinates.lat - 0.015}%2C${site.coordinates.lng + 0.02}%2C${site.coordinates.lat + 0.015}&layer=mapnik&marker=${site.coordinates.lat}%2C${site.coordinates.lng}`

  return (
    <section id="location" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
            {t('location.eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
            {t('location.title')}
          </h2>
          <p className="mt-3 text-ink-soft leading-relaxed">
            {t('location.body')}
          </p>
          <p className="mt-3 text-sm font-medium text-ink">{site.address}</p>
          <a
            href="#map"
            className="mt-3 inline-flex text-sm font-semibold text-aegean-700 hover:text-aegean-800"
          >
            {t('location.mapLink')}
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apartment.surroundings.map((group) => (
            <div
              key={group.key}
              className="rounded-2xl bg-sand-50 p-5 ring-1 ring-sand-200"
            >
              <h3 className="font-display text-base font-semibold text-aegean-800">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((place) => (
                  <li
                    key={place.key}
                    className="flex items-start justify-between gap-3 text-sm"
                  >
                    <span className="text-ink-soft">{place.name}</span>
                    <span className="flex-shrink-0 font-semibold text-aegean-700">
                      {place.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-ink-muted">{t('location.disclaimer')}</p>

        <div
          id="map"
          className="mt-10 overflow-hidden rounded-3xl shadow-lg ring-1 ring-sand-200 aspect-[16/9] lg:aspect-[21/9]"
        >
          <iframe
            title={t('location.mapTitle')}
            src={mapSrc}
            className="h-full w-full min-h-[280px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
