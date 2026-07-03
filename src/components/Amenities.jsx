import { useI18n } from '../i18n/LanguageContext'

export default function Amenities({ apartment }) {
  const { t } = useI18n()

  if (
    apartment.status === 'coming-soon' ||
    !apartment.amenityCategories?.length
  ) {
    return null
  }

  return (
    <section id="amenities" className="py-16 sm:py-20 bg-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
          {t('amenities.eyebrow')}
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
          {t('amenities.title')}
        </h2>
        <p className="mt-2 max-w-xl text-ink-muted">
          {t('amenities.subtitle')}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apartment.amenityCategories.map((cat) => (
            <div
              key={cat.key}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-sand-200"
            >
              <h3 className="font-display text-base font-semibold text-aegean-800">
                {cat.title}
              </h3>
              {cat.note && (
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {cat.note}
                </p>
              )}
              <ul className="mt-3 space-y-2">
                {cat.items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-start gap-2 text-sm text-ink-soft"
                  >
                    <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-aegean-100 text-aegean-700">
                      <svg
                        className="h-2.5 w-2.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m4.5 12.75 6 6 9-13.5"
                        />
                      </svg>
                    </span>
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
