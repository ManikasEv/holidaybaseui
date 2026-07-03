import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'

export default function Location({ apartment }) {
  const { t } = useI18n()

  if (apartment.status === 'coming-soon') return null

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${site.coordinates.lng - 0.02}%2C${site.coordinates.lat - 0.015}%2C${site.coordinates.lng + 0.02}%2C${site.coordinates.lat + 0.015}&layer=mapnik&marker=${site.coordinates.lat}%2C${site.coordinates.lng}`

  return (
    <section id="location" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
              {t('location.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              {t('location.title')}
            </h2>
            <p className="mt-3 text-ink-soft leading-relaxed">
              {t('location.body')}
            </p>
            <p className="mt-4 text-sm font-medium text-ink">{site.address}</p>

            <ul className="mt-8 space-y-3">
              {apartment.nearby.map((place) => (
                <li
                  key={place.key}
                  className="flex items-center justify-between rounded-2xl bg-sand-50 px-4 py-3 ring-1 ring-sand-200"
                >
                  <span className="flex items-center gap-2.5 text-ink">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-aegean-100 text-aegean-700">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                        />
                      </svg>
                    </span>
                    {place.name}
                  </span>
                  <span className="text-sm font-semibold text-aegean-700">
                    {place.distance}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-lg ring-1 ring-sand-200 aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <iframe
              title={t('location.mapTitle')}
              src={mapSrc}
              className="h-full w-full min-h-[320px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
