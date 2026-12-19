// Relative imports only: vite.config.ts loads this file too, where the src/ alias does not exist yet.
import { clinic } from '../../data/clinic.ts'
import { type Service, services } from '../../data/services.ts'
import { localizePath } from '../helpers/index.ts'
import { en } from '../i18n/en.ts'
import { ka } from '../i18n/ka.ts'
import type { Locale } from '../types/index.ts'

const dictionaries = { ka, en }

export const LOCALES: Array<Locale> = ['ka', 'en']

/** Every page a search engine should know, without the language prefix. */
export const PAGES: Array<string> = ['/', ...services.map(({ slug }) => `/services/${slug}`)]

export const getService = (page: string): Service | undefined => services.find(({ slug }) => page === `/services/${slug}`)

export interface PageSeo {
  title: string
  description: string
}

export const getPageSeo = (page: string, locale: Locale): PageSeo => {
  const { seo } = dictionaries[locale]
  const service = getService(page)

  return service
    ? { title: `${service.title[locale]} | ${seo.brand}`, description: `${service.summary[locale]} ${service.intro[locale]}` }
    : { title: seo.title, description: seo.description }
}

/** Only confirmed facts belong here. Ratings stay out: search engines reject self-published ones. */
export const getStructuredData = (siteUrl: string, page: string, locale: Locale): object => {
  const { nav, seo, faq } = dictionaries[locale]
  const clinicId = `${siteUrl}/#clinic`
  const getUrl = (path: string) => siteUrl + localizePath(path, locale)
  const service = getService(page)
  const { openingHours } = clinic

  const dentist = {
    '@type': 'Dentist',
    '@id': clinicId,
    name: locale === 'ka' ? clinic.nameKa : clinic.name,
    alternateName: [clinic.name, clinic.nameKa, clinic.listingName],
    description: seo.description,
    url: getUrl('/'),
    image: `${siteUrl}/images/og-image.jpg`,
    logo: `${siteUrl}/favicon.svg`,
    telephone: clinic.phone,
    email: clinic.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinic.structuredAddress.street,
      addressLocality: clinic.structuredAddress.city,
      addressRegion: clinic.structuredAddress.locality,
      postalCode: clinic.structuredAddress.postalCode,
      addressCountry: clinic.structuredAddress.countryCode
    },
    geo: { '@type': 'GeoCoordinates', ...clinic.coordinates },
    hasMap: clinic.googleMapsUrl,
    areaServed: [clinic.structuredAddress.locality, clinic.structuredAddress.city],
    sameAs: [clinic.facebookUrl],
    knowsAbout: services.map(({ title }) => title[locale]),
    ...openingHours && {
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: openingHours.days,
        opens: openingHours.opens,
        closes: openingHours.closes
      }
    }
  }

  const website = { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: clinic.name, url: `${siteUrl}/`, inLanguage: LOCALES }

  const homePage = page === '/' && [
    {
      '@type': 'FAQPage',
      inLanguage: locale,
      mainEntity: faq.items.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    }
  ]

  const servicePage = service && [
    {
      '@type': 'MedicalProcedure',
      name: service.title[locale],
      description: service.intro[locale],
      url: getUrl(page),
      howPerformed: service.treatments.map(({ name }) => name[locale]).join(', '),
      provider: { '@id': clinicId }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: nav.home, item: getUrl('/') },
        { '@type': 'ListItem', position: 2, name: nav.services, item: getUrl('/#services') },
        { '@type': 'ListItem', position: 3, name: service.title[locale], item: getUrl(page) }
      ]
    }
  ]

  return { '@context': 'https://schema.org', '@graph': [dentist, website, ...homePage || [], ...servicePage || []] }
}
