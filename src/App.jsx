import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ApartmentSelector from './components/ApartmentSelector'
import Gallery from './components/Gallery'
import About from './components/About'
import Amenities from './components/Amenities'
import Location from './components/Location'
import Policies from './components/Policies'
import Footer from './components/Footer'
import BookButton from './components/BookButton'
import Seo from './components/Seo'
import { useApartmentContent } from './i18n/useApartmentContent'

/**
 * Auto-load every hbase*.jpg|png|webp in assets.
 * Drop in hbase8.jpg … hbase44.jpg and they appear in the gallery.
 */
const galleryModules = import.meta.glob(
  './assets/hbase*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
)

/** Emotional shots first: sunset beach, terrace, patio table, bright living room. */
const FEATURED_ORDER = [8, 13, 3, 22, 15, 1]

function photoNumber(path) {
  const match = path.match(/hbase(\d+)/i)
  return match ? Number(match[1]) : 0
}

function loadGalleryImages() {
  const entries = Object.entries(galleryModules)
  const byNumber = new Map(entries.map(([path, url]) => [photoNumber(path), url]))

  const featured = FEATURED_ORDER.map((n) => byNumber.get(n)).filter(Boolean)
  const rest = entries
    .filter(([path]) => !FEATURED_ORDER.includes(photoNumber(path)))
    .sort(([a], [b]) => photoNumber(a) - photoNumber(b))
    .map(([, url]) => url)

  return [...featured, ...rest]
}

export default function App() {
  const [selectedId, setSelectedId] = useState('holidaybase-1')
  const images = useMemo(() => loadGalleryImages(), [])
  const selected = useApartmentContent(selectedId)
  const isComingSoon = selected.status === 'coming-soon'

  const findPhoto = (n) => {
    const entry = Object.entries(galleryModules).find(
      ([path]) => photoNumber(path) === n,
    )
    return entry?.[1]
  }

  // Sunset over Stalos Beach — the strongest “holiday” first impression.
  const heroImage = findPhoto(8) ?? images[0]
  const patioImage = findPhoto(3) ?? images[0]
  const exteriorImage = findPhoto(2) ?? images[1] ?? images[0]

  const coverImages = {
    'holidaybase-1': patioImage,
    'holidaybase-2': exteriorImage,
  }

  const activeImages = isComingSoon ? [] : images

  return (
    <div className="min-h-screen bg-white text-ink antialiased">
      <Seo apartment={selected} />
      <Navbar />
      <main>
        <Hero image={heroImage} />
        <ApartmentSelector
          selectedId={selectedId}
          onSelect={setSelectedId}
          coverImages={coverImages}
        />
        <Gallery
          images={activeImages}
          apartmentName={selected.name}
          comingSoon={isComingSoon}
        />
        <About apartment={selected} />
        <Amenities apartment={selected} />
        <Location apartment={selected} />
        <Policies apartment={selected} />
      </main>
      <Footer />
      <BookButton disabled={isComingSoon} />
    </div>
  )
}
