import { useEffect, useState } from 'react'
import { useScrollDirection } from '../hooks/useScrollDirection'
import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const visible = useScrollDirection(60)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useI18n()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#apartments', label: t('nav.apartments') },
    { href: '#gallery', label: t('nav.photos') },
    { href: '#amenities', label: t('nav.amenities') },
    { href: '#location', label: t('nav.location') },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrolled
          ? 'bg-white/95 shadow-md shadow-aegean-900/5 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 transition-all duration-300 ${
          scrolled
            ? ''
            : 'mt-3 mx-4 sm:mx-6 lg:mx-8 rounded-2xl bg-white/90 shadow-lg shadow-aegean-900/10 backdrop-blur-md'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 group min-w-0">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-aegean-600 text-white font-display text-lg font-semibold shadow-sm shadow-aegean-600/30">
            HB
          </span>
          <div className="leading-tight hidden sm:block">
            <p className="font-display text-base font-semibold text-ink group-hover:text-aegean-700 transition-colors">
              {site.name}
            </p>
            <p className="text-[11px] text-ink-muted tracking-wide">
              Stalos - Chania
            </p>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-ink-soft hover:bg-aegean-50 hover:text-aegean-700 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-aegean-600 px-3.5 py-2 text-sm font-semibold text-white shadow-md shadow-aegean-600/25 hover:bg-aegean-700 active:scale-[0.98] transition"
          >
            <span className="hidden sm:inline">{t('nav.bookStay')}</span>
            <span className="sm:hidden">{t('book.label')}</span>
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </div>
      </nav>
    </header>
  )
}
