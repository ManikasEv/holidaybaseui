import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'

const AmenityIcon = ({ name }) => {
  const paths = {
    bed: 'M2.25 12h19.5M3.75 12V7.5A2.25 2.25 0 0 1 6 5.25h12A2.25 2.25 0 0 1 20.25 7.5V12M3.75 12v5.25m16.5-5.25v5.25M6 16.5h.008v.008H6V16.5Zm12 0h.008v.008H18V16.5Z',
    bath: 'M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-19.5 0A2.25 2.25 0 0 0 4.5 15h15a2.25 2.25 0 0 0 2.25-2.25m-19.5 0v-1.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 .75.75v1.5M6 9.75V6a.75.75 0 0 1 .75-.75h1.5',
    guests:
      'M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z',
    size: 'M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15',
  }
  return (
    <svg
      className="h-5 w-5 text-sky-200"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={paths[name]} />
    </svg>
  )
}

export default function About({ apartment }) {
  const { t } = useI18n()
  const comingSoon = apartment.status === 'coming-soon'
  const paragraphs = apartment.description.split('\n\n').filter(Boolean)

  const stats = comingSoon
    ? []
    : [
        { icon: 'size', label: apartment.size, sub: t('about.livingSpace') },
        {
          icon: 'bed',
          label: t('about.bedrooms', { count: apartment.bedrooms }),
          sub: apartment.groundFloor
            ? t('about.groundFloor')
            : t('about.privateRooms'),
        },
        {
          icon: 'bath',
          label: t('about.bathroom', { count: apartment.bathrooms }),
          sub: t('about.walkInShower'),
        },
        {
          icon: 'guests',
          label: t('about.upToGuests', { count: apartment.guests }),
          sub: t('about.guests'),
        },
      ]

  return (
    <section className="pb-8 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
              {t('about.eyebrow')}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              {comingSoon ? t('about.titleSoon') : t('about.title')}
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>

            {!comingSoon && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {apartment.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-ink-soft"
                  >
                    <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-aegean-100 text-aegean-700">
                      <svg
                        className="h-3 w-3"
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
                    <span className="text-[15px]">{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {!comingSoon && (
              <div className="mt-10">
                <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
                  {t('about.areaEyebrow')}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {t('about.areaTitle')}
                </h3>
                <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink-soft">
                  {t('about.areaBody')
                    .split('\n\n')
                    .map((p) => (
                      <p key={p.slice(0, 32)}>{p}</p>
                    ))}
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {t('about.activities').map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-aegean-50 px-3 py-1.5 text-sm font-medium text-aegean-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!comingSoon && site.host && (
              <div className="mt-8 flex items-center gap-4 rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200">
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-aegean-600 font-display text-xl font-semibold text-white">
                  {site.host.name.charAt(0)}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-aegean-600">
                    {t('about.hostTitle')}
                  </p>
                  <p className="font-display text-lg font-semibold text-ink">
                    {site.host.name}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {t('about.hostScore')}: {site.host.rating}/10 ·{' '}
                    {t('about.hostLanguages')}: {t('policies.languagesValue')}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-3xl bg-gradient-to-br from-aegean-600 to-aegean-800 p-6 text-white shadow-xl shadow-aegean-600/20 sm:p-8">
              <p className="text-sm font-medium text-sky-200">
                {t('footer.locationLine')}
              </p>
              <p className="mt-1 font-display text-2xl font-semibold">
                {apartment.name}
              </p>
              <p className="mt-2 text-sm text-white/75">{site.address}</p>

              {stats.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl bg-white/10 px-3.5 py-3 backdrop-blur-sm ring-1 ring-white/10"
                    >
                      <AmenityIcon name={s.icon} />
                      <p className="mt-2 text-sm font-semibold text-white">
                        {s.label}
                      </p>
                      <p className="text-xs text-white/65">{s.sub}</p>
                    </div>
                  ))}
                </div>
              )}

              {comingSoon ? (
                <p className="mt-6 rounded-2xl bg-white/10 px-4 py-3 text-sm text-white/85 ring-1 ring-white/10">
                  {t('about.soonNote')}
                </p>
              ) : (
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-aegean-800 hover:bg-sky-50 transition"
                >
                  {t('about.checkAvailability')}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
