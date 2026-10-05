import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'

export default function Hero({ image }) {
  const { t } = useI18n()

  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={image}
          alt={t('hero.imageAlt')}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/35 to-aegean-900/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm text-white backdrop-blur-md ring-1 ring-white/25">
            <span className="h-2 w-2 rounded-full bg-coral-400 animate-pulse" />
            {t('hero.badge')}
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            {t('hero.titleBefore')}{' '}
            <span className="text-sky-200">{site.name}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-white/85 leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <ul className="mt-6 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-3">
            {t('hero.benefits').map((item) => (
              <li
                key={item}
                className="rounded-xl bg-white/15 px-3 py-2 text-[13px] font-medium leading-snug text-white ring-1 ring-white/25 backdrop-blur-sm"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#apartments"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-aegean-800 shadow-lg hover:bg-sky-50 active:scale-[0.98] transition"
            >
              {t('hero.chooseApartment')}
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm hover:bg-white/20 transition"
            >
              {t('hero.viewPhotos')}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-white/90">
            <div>
              <p className="font-display text-2xl font-semibold text-white">
                {site.rating}
                <span className="text-base font-normal text-white/70">
                  {' '}
                  / 10
                </span>
              </p>
              <p className="text-sm text-white/70">{t('hero.ratingLabel')}</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="font-display text-2xl font-semibold text-white">
                20 m
              </p>
              <p className="text-sm text-white/70">{t('hero.toBeach')}</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="font-display text-2xl font-semibold text-white">
                2
              </p>
              <p className="text-sm text-white/70">{t('hero.apartments')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1 text-white/60">
        <span className="text-[10px] uppercase tracking-[0.2em]">
          {t('hero.scroll')}
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-white/50 to-transparent animate-bounce" />
      </div>
    </section>
  )
}
