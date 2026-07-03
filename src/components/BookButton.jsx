import { site } from '../data/apartments'
import { useI18n } from '../i18n/LanguageContext'

export default function BookButton({ disabled }) {
  const { t } = useI18n()

  if (disabled) {
    return (
      <div
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-sand-200 text-ink-muted shadow-lg ring-4 ring-white cursor-not-allowed sm:bottom-8 sm:right-8 sm:h-[4.5rem] sm:w-[4.5rem]"
        title={t('book.titleSoon')}
        aria-disabled="true"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.75}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
          />
        </svg>
        <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wide">
          {t('book.soon')}
        </span>
      </div>
    )
  }

  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('book.aria')}
      className="group fixed bottom-6 right-6 z-50 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-aegean-600 text-white shadow-xl shadow-aegean-600/40 ring-4 ring-white transition hover:scale-105 hover:bg-aegean-700 active:scale-95 sm:bottom-8 sm:right-8 sm:h-[4.5rem] sm:w-[4.5rem]"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-aegean-400 opacity-20 group-hover:opacity-0" />
      <svg
        className="relative h-5 w-5 sm:h-6 sm:w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
        />
      </svg>
      <span className="relative mt-0.5 text-[10px] font-bold uppercase tracking-wide sm:text-[11px]">
        {t('book.label')}
      </span>
    </a>
  )
}
