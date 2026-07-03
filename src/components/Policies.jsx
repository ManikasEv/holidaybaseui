import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'

export default function Policies({ apartment }) {
  const { t, m } = useI18n()

  if (apartment.status === 'coming-soon') return null

  const items = m.policies.items

  return (
    <section className="pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-sand-200 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
            {t('policies.eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
            {t('policies.title')}
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">{t('policies.intro')}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-sand-50 px-4 py-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {item.label}
                </dt>
                <dd className="mt-2 whitespace-pre-line text-[15px] font-medium leading-relaxed text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-aegean-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-aegean-600/25 hover:bg-aegean-700 transition"
          >
            {t('about.checkAvailability')}
          </a>
        </div>
      </div>
    </section>
  )
}
