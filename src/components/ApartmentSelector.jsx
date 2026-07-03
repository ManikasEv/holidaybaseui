import { useI18n } from '../i18n/LanguageContext'
import { useAllApartments } from '../i18n/useApartmentContent'

export default function ApartmentSelector({
  selectedId,
  onSelect,
  coverImages,
}) {
  const { t } = useI18n()
  const apartments = useAllApartments()

  return (
    <section id="apartments" className="relative -mt-8 z-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-5 shadow-xl shadow-aegean-900/10 ring-1 ring-aegean-100 sm:p-7">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
                {t('selector.eyebrow')}
              </p>
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                {t('selector.title')}
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-xs text-right">
              {t('selector.hint')}
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-thin">
            {apartments.map((apt) => {
              const selected = apt.id === selectedId
              const cover = coverImages[apt.id]
              const isComingSoon = apt.status === 'coming-soon'

              return (
                <button
                  key={apt.id}
                  type="button"
                  onClick={() => onSelect(apt.id)}
                  className={`group relative min-w-[280px] sm:min-w-[320px] flex-shrink-0 snap-start overflow-hidden rounded-2xl text-left transition-all duration-300 ${
                    selected
                      ? 'ring-2 ring-aegean-500 ring-offset-2 shadow-lg shadow-aegean-600/15'
                      : 'ring-1 ring-sand-200 hover:ring-aegean-300'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {cover ? (
                      <img
                        src={cover}
                        alt={apt.name}
                        className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                          isComingSoon ? 'grayscale-[30%] brightness-90' : ''
                        }`}
                      />
                    ) : (
                      <div className="h-full w-full bg-aegean-100" />
                    )}

                    {isComingSoon && (
                      <div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="rounded-full bg-white/95 px-4 py-1.5 text-sm font-semibold text-aegean-800 shadow">
                          {t('selector.comingSoon')}
                        </span>
                      </div>
                    )}

                    {selected && !isComingSoon && (
                      <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-aegean-600 text-white shadow-md">
                        <svg
                          className="h-4 w-4"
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
                      </span>
                    )}
                  </div>

                  <div className="bg-white p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {apt.name}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isComingSoon
                            ? 'bg-sand-100 text-ink-muted'
                            : 'bg-aegean-50 text-aegean-700'
                        }`}
                      >
                        {apt.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-muted">
                      {apt.distanceToBeach}
                      {!isComingSoon && (
                        <>
                          {' '}
                          · {apt.size} ·{' '}
                          {t('selector.bedrooms', { count: apt.bedrooms })}
                        </>
                      )}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
