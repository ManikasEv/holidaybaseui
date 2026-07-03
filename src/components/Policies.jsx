import { useI18n } from '../i18n/LanguageContext'

export default function Policies({ apartment }) {
  const { t } = useI18n()

  if (apartment.status === 'coming-soon' || !apartment.policies) return null

  const { policies } = apartment
  const items = [
    { label: t('policies.checkIn'), value: policies.checkIn },
    { label: t('policies.checkOut'), value: policies.checkOut },
    { label: t('policies.pets'), value: policies.pets },
    { label: t('policies.parties'), value: policies.parties },
    { label: t('policies.age'), value: policies.minAge },
    { label: t('policies.languages'), value: policies.languages },
  ]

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
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-sand-50 px-4 py-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[15px] font-medium text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
