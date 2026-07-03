/**
 * Structural apartment data (language-agnostic).
 * All user-facing copy lives in src/i18n/locales.
 */

export const site = {
  name: 'Holiday Base',
  siteUrl: 'https://holidaybase-chania.com',
  address: 'ΠΕΟ Κισσάμου Χανίων 32, 731 00 Stalos, Greece',
  rating: 10,
  reviewCount: 2,
  license: '00003176767',
  bookingUrl: 'https://www.booking.com/hotel/gr/holiday-base-stalos.html',
  coordinates: { lat: 35.514389, lng: 23.942991 },
  ogImage: '/og-image.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  host: {
    name: 'Dimitris',
    rating: 10,
  },
  phone: null,
  email: null,
}

/** Amenity categories — labels in i18n under amenities.categories / amenities.items */
export const amenityCategories = [
  {
    key: 'greatForStay',
    items: [
      'parking',
      'freeWifi',
      'kitchen',
      'airConditioning',
      'view',
      'freeParking',
      'familyRooms',
      'flatScreenTv',
      'washingMachine',
      'nonSmokingRooms',
    ],
  },
  {
    key: 'parking',
    noteKey: 'parkingNote',
    items: ['streetParking'],
  },
  {
    key: 'internet',
    noteKey: 'internetNote',
    items: ['freeWifiAllAreas'],
  },
  {
    key: 'kitchen',
    items: [
      'diningTable',
      'cleaningProducts',
      'stovetop',
      'kitchenware',
      'electricKettle',
      'kitchen',
      'washingMachine',
      'refrigerator',
    ],
  },
  {
    key: 'bathroom',
    items: [
      'toiletPaper',
      'towels',
      'bathOrShower',
      'toilet',
      'sharedBathroom',
      'hairdryer',
      'shower',
    ],
  },
  {
    key: 'bedroom',
    items: ['linen', 'wardrobe'],
  },
  {
    key: 'livingArea',
    items: ['diningArea', 'sofa', 'seatingArea'],
  },
  {
    key: 'media',
    items: ['streaming', 'flatScreenTv', 'radio', 'tv'],
  },
  {
    key: 'roomAmenities',
    items: [
      'socketNearBed',
      'clothesRack',
      'tileFloor',
      'privateEntrance',
      'iron',
    ],
  },
  {
    key: 'accessibility',
    items: ['wheelchairAccessible', 'groundFloor'],
  },
  {
    key: 'foodDrink',
    items: ['teaCoffeeMaker'],
  },
  {
    key: 'outdoors',
    items: [
      'mountainView',
      'view',
      'outdoorFurniture',
      'outdoorDining',
      'sunTerrace',
      'patio',
      'terrace',
    ],
  },
  {
    key: 'building',
    items: ['privateApartment', 'detached'],
  },
  {
    key: 'reception',
    items: [
      'privateCheckIn',
      'luggageStorage',
      'tourDesk',
      'expressCheckIn',
    ],
  },
  {
    key: 'family',
    items: ['familyRooms'],
  },
  {
    key: 'misc',
    items: [
      'airConditioning',
      'nonSmokingThroughout',
      'heating',
      'nonSmokingRooms',
    ],
  },
  {
    key: 'beach',
    items: ['beach', 'sofaBed', 'beachfront'],
  },
  {
    key: 'languages',
    items: ['langGreek', 'langEnglish'],
  },
]

/** Surroundings — labels in i18n under location.categories / location.places */
export const surroundings = [
  {
    key: 'nearby',
    items: [
      { key: 'archaeologicalSite', distance: '1.6 km' },
      { key: 'agiosFragkiskos', distance: '1.6 km' },
      { key: 'plataniaBeach', distance: '3.1 km' },
      { key: 'plataniasSquare', distance: '3.3 km' },
      { key: 'germanTunnels', distance: '3.7 km' },
      { key: 'warMuseum', distance: '3.8 km' },
      { key: 'battleMonument', distance: '3.8 km' },
      { key: 'agiiApostoli', distance: '4.2 km' },
      { key: 'golgothas', distance: '4.3 km' },
    ],
  },
  {
    key: 'restaurants',
    items: [
      { key: 'cafeArgo', distance: '250 m' },
      { key: 'minosVillage', distance: '1.4 km' },
      { key: 'cabanaMare', distance: '1.5 km' },
    ],
  },
  {
    key: 'attractions',
    items: [
      { key: 'square1866', distance: '7 km' },
      { key: 'etzHayyim', distance: '7 km' },
      { key: 'folkloreMuseum', distance: '7 km' },
      { key: 'artGallery', distance: '7 km' },
      { key: 'mitropoleosSquare', distance: '7 km' },
      { key: 'firkasFortress', distance: '8 km' },
      { key: 'archaeologicalMuseum', distance: '9 km' },
      { key: 'venizelosMuseum', distance: '9 km' },
      { key: 'botanicalPark', distance: '15 km' },
    ],
  },
  {
    key: 'beaches',
    items: [
      { key: 'stalosBeach', distance: '20 m' },
      { key: 'agiaMarinaBeach', distance: '700 m' },
      { key: 'kalamakiBeach', distance: '2.5 km' },
      { key: 'glarosBeach', distance: '2.7 km' },
      { key: 'plataniasBeach', distance: '3.2 km' },
    ],
  },
  {
    key: 'airports',
    items: [{ key: 'chaniaAirport', distance: '20 km' }],
  },
]

export const apartments = [
  {
    id: 'holidaybase-1',
    status: 'available',
    size: '70 m²',
    bedrooms: 2,
    bathrooms: 1,
    guests: 6,
    groundFloor: true,
    amenityCategories,
    surroundings,
    policyTimes: {
      checkIn: '16:00 – 00:00',
      checkOut: '11:00',
    },
  },
  {
    id: 'holidaybase-2',
    status: 'coming-soon',
    size: null,
    bedrooms: null,
    bathrooms: null,
    guests: null,
    groundFloor: null,
    amenityCategories: [],
    surroundings: [],
    policyTimes: null,
  },
]
