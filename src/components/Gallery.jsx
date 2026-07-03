import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/LanguageContext'

export default function Gallery({ images, apartmentName, comingSoon }) {
  const [lightbox, setLightbox] = useState(null)
  const { t } = useI18n()

  if (comingSoon) {
    return (
      <section id="gallery" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-aegean-50 to-sand-50 px-8 py-20 text-center ring-1 ring-aegean-100">
            <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
              {t('gallery.photos')}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              {t('gallery.comingSoonTitle')}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-ink-muted">
              {t('gallery.comingSoonBody')}
            </p>
          </div>
        </div>
      </section>
    )
  }

  const [hero, ...rest] = images
  const gridPhotos = rest.slice(0, 4)
  const extraCount = Math.max(0, images.length - 5)
  const countLabel =
    images.length === 1
      ? t('gallery.photoCountOne', { count: images.length })
      : t('gallery.photoCount', { count: images.length })

  return (
    <section id="gallery" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-aegean-600">
              {t('gallery.photos')}
            </p>
            <h2 className="font-display text-3xl font-semibold text-ink">
              {apartmentName}
            </h2>
            <p className="mt-1 text-ink-muted">
              {countLabel}
              {images.length < 44 && (
                <span className="text-ink-muted/70">
                  {' '}
                  {t('gallery.moreComing')}
                </span>
              )}
            </p>
          </div>
          {images.length > 0 && (
            <button
              type="button"
              onClick={() => setLightbox(0)}
              className="rounded-full border border-aegean-200 bg-white px-4 py-2 text-sm font-semibold text-aegean-800 hover:bg-aegean-50 transition"
            >
              {t('gallery.showAll')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2 overflow-hidden rounded-3xl sm:grid-cols-4 sm:grid-rows-2 sm:h-[420px] lg:h-[480px]">
          <button
            type="button"
            onClick={() => setLightbox(0)}
            className="relative sm:col-span-2 sm:row-span-2 overflow-hidden group"
          >
            {hero && (
              <img
                src={hero}
                alt={t('gallery.mainAlt', { name: apartmentName })}
                className="h-full w-full min-h-[240px] object-cover transition duration-500 group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition" />
          </button>

          {gridPhotos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightbox(i + 1)}
              className="relative hidden sm:block overflow-hidden group"
            >
              <img
                src={src}
                alt={t('gallery.photoAlt', {
                  name: apartmentName,
                  n: i + 2,
                })}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition" />
              {i === gridPhotos.length - 1 && extraCount > 0 && (
                <div className="absolute inset-0 flex items-center justify-center bg-ink/45 text-white font-semibold text-lg">
                  {t('gallery.more', { count: extraCount })}
                </div>
              )}
            </button>
          ))}

          {Array.from({ length: Math.max(0, 4 - gridPhotos.length) }).map(
            (_, i) => (
              <div
                key={`placeholder-${i}`}
                className="hidden sm:flex items-center justify-center bg-aegean-50 text-aegean-300 text-sm font-medium"
              >
                {t('gallery.photoSoon')}
              </div>
            ),
          )}
        </div>

        {rest.length > 0 && (
          <div className="mt-3 flex gap-2 overflow-x-auto sm:hidden pb-1">
            {rest.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightbox(i + 1)}
                className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-xl"
              >
                <img
                  src={src}
                  alt={t('gallery.photoAlt', {
                    name: apartmentName,
                    n: i + 2,
                  })}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onChange={setLightbox}
          title={apartmentName}
        />
      )}
    </section>
  )
}

function Lightbox({ images, index, onClose, onChange, title }) {
  const { t } = useI18n()
  const prev = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') {
        onChange((index - 1 + images.length) % images.length)
      }
      if (e.key === 'ArrowRight') {
        onChange((index + 1) % images.length)
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, images.length, onClose, onChange])

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t('gallery.photos')}
    >
      <div className="flex items-center justify-between px-4 py-4 text-white sm:px-8">
        <p className="text-sm font-medium">
          {title} · {index + 1} / {images.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 transition"
        >
          {t('gallery.close')}
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-8">
        <button
          type="button"
          onClick={prev}
          className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
          aria-label="Previous"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>

        <img
          src={images[index]}
          alt={t('gallery.photoAlt', { name: title, n: index + 1 })}
          className="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={next}
          className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
          aria-label="Next"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  )
}
