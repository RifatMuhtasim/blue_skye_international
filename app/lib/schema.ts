import type { Faq, Service } from '../content/services'
import { SITE_URL, site } from '../content/site'
import { absoluteUrl, DEFAULT_OG_IMAGE } from './seo'

const ORG_ID = `${SITE_URL}/#organization`
const BUSINESS_ID = `${SITE_URL}/#localbusiness`

const contactPoints = [
  {
    '@type': 'ContactPoint',
    telephone: site.phone.tel,
    email: site.email,
    contactType: 'customer service',
    areaServed: 'GB',
    availableLanguage: ['en-GB'],
  },
]

/** Home page only: tells search engines the site name to show in results. */
export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: site.name,
    alternateName: site.shortName,
    url: `${SITE_URL}/`,
    inLanguage: 'en-GB',
    publisher: { '@id': ORG_ID },
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    alternateName: site.shortName,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: site.email,
    telephone: site.phone.tel,
    foundingDate: String(site.foundingYear),
    description: site.description,
    contactPoint: contactPoints,
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.url) } : {}),
  }
}

export function localBusinessSchema() {
  const a = site.address
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: site.name,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    email: site.email,
    telephone: site.phone.tel,
    description: site.description,
    parentOrganization: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    // Address is a placeholder until the client supplies it; only the country is emitted.
    address: {
      '@type': 'PostalAddress',
      addressCountry: a.addressCountry,
      ...(a.streetAddress ? { streetAddress: a.streetAddress } : {}),
      ...(a.addressLocality ? { addressLocality: a.addressLocality } : {}),
      ...(a.postalCode ? { postalCode: a.postalCode } : {}),
      ...(a.addressRegion ? { addressRegion: a.addressRegion } : {}),
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: site.hours.days.map((d) => `https://schema.org/${d}`),
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    contactPoint: contactPoints,
  }
}

export function serviceSchema(service: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(`/services/${service.slug}`)}#service`,
    name: service.shortName,
    serviceType: service.name,
    description: service.seoDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    audience: { '@type': 'BusinessAudience', name: 'UK businesses' },
  }
}

export function serviceListSchema(services: Service[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: serviceSchema(s),
    })),
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

export function webPageSchema(name: string, path: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: 'en-GB',
    isPartOf: { '@type': 'WebSite', name: site.name, url: SITE_URL },
    publisher: { '@id': ORG_ID },
  }
}

/** A guide: who wrote it and when it was last checked. */
export function articleSchema(a: { headline: string; description: string; path: string; published: string; updated: string }) {
  const org = { '@type': 'Organization', '@id': ORG_ID, name: site.name, url: `${SITE_URL}/`, logo: `${SITE_URL}/logo.png` }
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.headline,
    description: a.description,
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    datePublished: a.published,
    dateModified: a.updated,
    inLanguage: 'en-GB',
    mainEntityOfPage: absoluteUrl(a.path),
    author: org,
    publisher: org,
  }
}

type CatalogueOffer = { name: string; description: string; price: number; months: number; product?: string }

/** OfferCatalog of monthly rental plans, attached to a Service via hasOfferCatalog. */
export function offerCatalogSchema(name: string, offers: CatalogueOffer[]) {
  return {
    '@type': 'OfferCatalog',
    name,
    itemListElement: offers.map((o) => ({
      '@type': 'Offer',
      name: o.name,
      description: o.description,
      priceCurrency: 'GBP',
      price: o.price.toFixed(2),
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: o.price.toFixed(2),
        priceCurrency: 'GBP',
        unitText: 'MONTH',
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
        billingDuration: { '@type': 'QuantitativeValue', value: o.months, unitCode: 'MON' },
      },
      areaServed: 'GB',
      seller: { '@id': `${SITE_URL}/#localbusiness` },
      ...(o.product ? { itemOffered: { '@type': 'Product', name: o.product } } : {}),
    })),
  }
}
