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

function loadGalleryImages() {
  return Object.entries(galleryModules)
    .sort(([a], [b]) => {
      const num = (path) => {
        const match = path.match(/hbase(\d+)/i)
        return match ? Number(match[1]) : 0
      }
      return num(a) - num(b)
    })
    .map(([, url]) => url)
}

export default function App() {
  const [selectedId, setSelectedId] = useState('holidaybase-1')
  const images = useMemo(() => loadGalleryImages(), [])
  const selected = useApartmentContent(selectedId)
  const isComingSoon = selected.status === 'coming-soon'

  const heroImage = images[1] ?? images[0]

  const coverImages = {
    'holidaybase-1': images[0] ?? heroImage,
    'holidaybase-2': images[1] ?? images[0],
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
