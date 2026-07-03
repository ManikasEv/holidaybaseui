import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-aegean-500 font-display text-lg font-semibold">
                HB
              </span>
              <div>
                <p className="font-display text-lg font-semibold">{site.name}</p>
                <p className="text-sm text-white/60">{t('footer.locationLine')}</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {t('footer.blurb')}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">
              {t('footer.explore')}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>
                <a href="#apartments" className="hover:text-white transition">
                  {t('nav.apartments')}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition">
                  {t('nav.photos')}
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-white transition">
                  {t('nav.amenities')}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition">
                  {t('nav.location')}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">
              {t('footer.bookTitle')}
            </p>
            <p className="mt-4 text-sm text-white/65">{t('footer.bookBody')}</p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-aegean-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-aegean-400 transition"
            >
              {t('footer.bookCta')}
            </a>
            <p className="mt-4 text-xs text-white/40">
              {t('footer.licence', { n: site.license })}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>
            © {new Date().getFullYear()} {site.name}. {t('footer.rights')}
          </p>
          <p>{t('footer.madeIn')}</p>
        </div>
      </div>
    </footer>
  )
}
