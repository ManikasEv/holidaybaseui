import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/LanguageContext'

export default function LanguageSwitcher() {
  const { lang, setLang, languages, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const current = languages.find((l) => l.code === lang) ?? languages[0]

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.language')}
        className="inline-flex items-center gap-1.5 rounded-full border border-aegean-100 bg-white/80 px-2.5 py-1.5 text-sm font-semibold text-ink-soft hover:bg-aegean-50 hover:text-aegean-800 transition"
      >
        <svg
          className="h-4 w-4 text-aegean-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-7.5 9h15"
          />
        </svg>
        <span>{current.short}</span>
        <svg
          className={`h-3.5 w-3.5 transition ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('nav.language')}
          className="absolute right-0 mt-2 min-w-[10.5rem] overflow-hidden rounded-2xl bg-white py-1 shadow-xl ring-1 ring-sand-200 z-50"
        >
          {languages.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                type="button"
                onClick={() => {
                  setLang(l.code)
                  setOpen(false)
                  const url = new URL(window.location.href)
                  url.searchParams.set('lang', l.code)
                  window.history.replaceState({}, '', url)
                }}
                className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm transition ${
                  l.code === lang
                    ? 'bg-aegean-50 font-semibold text-aegean-800'
                    : 'text-ink-soft hover:bg-sand-50'
                }`}
              >
                <span>{l.label}</span>
                <span className="text-xs text-ink-muted">{l.short}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
