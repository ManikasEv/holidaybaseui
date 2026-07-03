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
        <div className="rounded-2xl bg-white p-4 shadow-xl shadow-aegean-900/10 ring-1 ring-aegean-100 sm:rounded-3xl sm:p-7">
          <div className="mb-4 sm:mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-aegean-600 sm:text-sm">
              {t('selector.eyebrow')}
            </p>
            <h2 className="font-display text-xl font-semibold text-ink sm:text-3xl">
              {t('selector.title')}
            </h2>
            <p className="mt-1 text-xs text-ink-muted sm:mt-2 sm:text-sm sm:max-w-md">
              {t('selector.hint')}
            </p>
          </div>

          {/* Always 2-up so both options are visible on mobile */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            {apartments.map((apt) => {
              const selected = apt.id === selectedId
              const cover = coverImages[apt.id]
              const isComingSoon = apt.status === 'coming-soon'

              return (
                <button
                  key={apt.id}
                  type="button"
                  onClick={() => onSelect(apt.id)}
                  className={`group relative overflow-hidden rounded-xl text-left transition-all duration-300 sm:rounded-2xl ${
                    selected
                      ? 'ring-2 ring-aegean-500 ring-offset-1 shadow-md shadow-aegean-600/15 sm:ring-offset-2'
                      : 'ring-1 ring-sand-200 hover:ring-aegean-300'
                  }`}
                >
                  <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[16/10]">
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
                      <div className="absolute inset-0 flex items-center justify-center bg-ink/45 backdrop-blur-[1px]">
                        <span className="rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-aegean-800 shadow sm:px-3 sm:py-1 sm:text-xs">
                          {t('selector.comingSoon')}
                        </span>
                      </div>
                    )}

                    {selected && !isComingSoon && (
                      <span className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-aegean-600 text-white shadow sm:top-3 sm:right-3 sm:h-8 sm:w-8">
                        <svg
                          className="h-3 w-3 sm:h-4 sm:w-4"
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

                  <div className="bg-white p-2.5 sm:p-4">
                    <h3 className="font-display text-sm font-semibold leading-tight text-ink sm:text-lg">
                      {apt.name}
                    </h3>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold sm:text-xs ${
                        isComingSoon
                          ? 'bg-sand-100 text-ink-muted'
                          : 'bg-aegean-50 text-aegean-700'
                      }`}
                    >
                      {apt.badge}
                    </span>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-ink-muted sm:text-sm">
                      {apt.distanceToBeach}
                      {!isComingSoon && (
                        <>
                          {' '}
                          · {apt.size}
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
