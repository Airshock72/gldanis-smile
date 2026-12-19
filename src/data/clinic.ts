import type { Locale, Localized } from 'src/core/types'

export interface Review {
  author: string
  rating: number
  /** Exactly as written, in the original language. */
  text: string
  locale: Locale
  /** Share link of the single review. Falls back to the clinic's Google Maps listing. */
  url?: string
}

interface Clinic {
  name: string
  nameKa: string
  /** The name on the Facebook page and the Google Maps listing. Only helps search engines match the site to them. */
  listingName: string
  phone: string
  phoneHref: string
  /** Digits only, with the country code, as wa.me links expect. */
  whatsAppNumber: string
  whatsAppUrl: string
  email: string
  emailHref: string
  address: Localized
  addressShort: Localized
  district: Localized
  structuredAddress: { street: string, locality: string, city: string, postalCode: string, countryCode: string }
  coordinates: { latitude: number, longitude: number }
  googleMapsUrl: string
  directionsUrl: string
  mapEmbedUrl: string
  facebookUrl: string
  /** null when unknown: the site then says "by appointment" and leaves hours out of structured data. */
  openingHours: (Localized & { days: Array<string>, opens: string, closes: string }) | null
  reviews: Array<Review>
  usesStockPhotos: boolean
  isDemo: boolean
}

/** The clinic's Google Maps listing: its id (0x6f060fb601181a75 in decimal) and exact pin. */
const MAPS_LISTING_ID = '8000757047044184693'
const COORDINATES = { latitude: 41.7926167, longitude: 44.8174438 }
const WHATSAPP_NUMBER = '995598320451'

/** Single source of truth for business facts. Never repeat these values in components. */
export const clinic: Clinic = {
  name: 'Gldani’s Smile',
  nameKa: 'გლდანის სმაილი',
  listingName: 'Gldanis "smile"',

  phone: '+995 598 32 04 51',
  phoneHref: 'tel:+995598320451',
  whatsAppNumber: WHATSAPP_NUMBER,
  whatsAppUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
  email: 'dentistmaisuradze@gmail.com',
  emailHref: 'mailto:dentistmaisuradze@gmail.com',

  address: {
    ka: 'ილია ვეკუას ქუჩა 23, გლდანი, თბილისი 0167',
    en: '23 Ilia Vekua Street, Gldani, Tbilisi 0167, Georgia'
  },
  addressShort: {
    ka: 'ილია ვეკუას ქ. 23, გლდანი',
    en: '23 Ilia Vekua St, Gldani'
  },
  district: { ka: 'გლდანი, თბილისი', en: 'Gldani, Tbilisi' },
  structuredAddress: {
    street: '23 Ilia Vekua Street',
    locality: 'Gldani',
    city: 'Tbilisi',
    postalCode: '0167',
    countryCode: 'GE'
  },
  coordinates: COORDINATES,

  // The listing page, exactly as the owner shared it: it opens straight on the clinic.
  googleMapsUrl: 'https://www.google.com/maps/place/Gldanis+%22smile%22/@41.7926167,44.8174438,19z/data=!4m15!1m8!3m7!1s0x40446d05d1fd156b:0x6f060fb601181a75!2sGldanis+%22smile%22!8m2!3d41.7926167!4d44.8174438!10e1!16s%2Fg%2F11ynbclqd4!3m5!1s0x40446d05d1fd156b:0x6f060fb601181a75!8m2!3d41.7926167!4d44.8174438!16s%2Fg%2F11ynbclqd4!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${COORDINATES.latitude},${COORDINATES.longitude}`,
  mapEmbedUrl: `https://www.google.com/maps?cid=${MAPS_LISTING_ID}&z=16&output=embed`,
  facebookUrl: 'https://www.facebook.com/qristismile/',

  // Every day of the week, confirmed by the owner on 2026-12-19. opens and closes also set the times offered in the form.
  openingHours: {
    ka: 'ყოველდღე, 10:00–20:00',
    en: 'Every day, 10:00–20:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '10:00',
    closes: '20:00'
  },

  // Genuine Google reviews only, exactly as written. While empty, the section links to Google Maps instead.
  reviews: [],

  // Shows the "illustrative photos" notes. Set to false once /public/images has real clinic photos.
  usesStockPhotos: true,

  // Shows the demo notice in the footer and stops the form from opening WhatsApp. Set to false for a real launch.
  isDemo: true
}
