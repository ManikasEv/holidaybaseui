import { useI18n } from '../i18n/LanguageContext'

export default function Amenities({ apartment }) {
  const { t } = useI18n()

  if (
    apartment.status === 'coming-soon' ||
    !apartment.amenityCategories?.length
  ) {
    return null
  }

  // Lead with "great for stay" as a chip row, then compact category rows
  const [featured, ...rest] = apartment.amenityCategories

  return (
    <section id="amenities" className="py-12 sm:py-16 bg-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
          {t('amenities.eyebrow')}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
          {t('amenities.title')}
        </h2>
        <p className="mt-1 max-w-xl text-sm text-ink-muted sm:text-base">
          {t('amenities.subtitle')}
        </p>

        {featured && (
          <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-sand-200 sm:p-5">
            <h3 className="text-sm font-semibold text-aegean-800">
              {featured.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {featured.items.map((item) => (
                <li
                  key={item.key}
                  className="inline-flex items-center gap-1.5 rounded-full bg-aegean-50 px-3 py-1.5 text-xs font-medium text-aegean-800 sm:text-sm"
                >
                  <svg
                    className="h-3.5 w-3.5 flex-shrink-0 text-aegean-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-4 divide-y divide-sand-200 overflow-hidden rounded-2xl bg-white ring-1 ring-sand-200">
          {rest.map((cat) => (
            <div
              key={cat.key}
              className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start sm:gap-6 sm:px-5 sm:py-3.5"
            >
              <div className="w-full flex-shrink-0 sm:w-40 lg:w-48">
                <h3 className="text-sm font-semibold text-ink">{cat.title}</h3>
                {cat.note && (
                  <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                    {cat.note}
                  </p>
                )}
              </div>
              <ul className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <li
                    key={item.key}
                    className="rounded-full bg-sand-50 px-2.5 py-1 text-xs text-ink-soft ring-1 ring-sand-200"
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
