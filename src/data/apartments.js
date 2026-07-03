/**
 * Structural apartment data (language-agnostic).
 * All user-facing copy lives in src/i18n/locales.
 * Add photos as hbase8.jpg … in src/assets — loaded via import.meta.glob.
 */

export const site = {
  name: 'Holiday Base',
  /** Live site origin — update when you deploy (no trailing slash). */
  siteUrl: 'https://holidaybase-chania.com',
  address: 'ΠΕΟ Κισσάμου Χανίων 32, 731 00 Stalos, Greece',
  rating: 10,
  reviewCount: 2,
  license: '00003176767',
  bookingUrl: 'https://www.booking.com/hotel/gr/holiday-base-stalos.html',
  coordinates: { lat: 35.514389, lng: 23.942991 },
  /** Social / Google search thumbnail (1200×630). */
  ogImage: '/og-image.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  phone: null,
  email: null,
}

export const apartments = [
  {
    id: 'holidaybase-1',
    status: 'available',
    size: '70 m²',
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    amenityKeys: [
      'wifi',
      'parking',
      'ac',
      'kitchen',
      'tv',
      'washer',
      'patio',
      'beach',
      'garden',
      'entrance',
      'coffee',
      'nosmoke',
    ],
    policyTimes: {
      checkIn: '16:00 – 00:00',
      checkOut: '11:00',
    },
    nearby: [
      { key: 'stalosBeach', distance: '20 m' },
      { key: 'agiaMarina', distance: '700 m' },
      { key: 'platanias', distance: '3.3 km' },
      { key: 'chaniaOldTown', distance: '~8 km' },
      { key: 'airport', distance: '21 km' },
    ],
  },
  {
    id: 'holidaybase-2',
    status: 'coming-soon',
    size: null,
    bedrooms: null,
    bathrooms: null,
    guests: null,
    amenityKeys: [],
    policyTimes: null,
    nearby: [],
  },
]
