// Plain data with no imports so it can be read by react-router.config.ts and build scripts.
export const SERVICE_SLUGS = [
  'business-utilities',
  'change-of-tenancy',
  'card-machines',
  'telephone-broadband',
  'epos-systems',
  'website-design',
  'social-media-management',
] as const

export const INDUSTRY_SLUGS = ['restaurants', 'takeaways', 'convenience-stores'] as const
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number]

export const GUIDE_SLUGS = [
  'card-machine-fees',
  'vat-on-business-energy',
  'deemed-rates-business-energy',
  'pstn-switch-off',
  'opening-a-takeaway-checklist',
] as const
export type GuideSlug = (typeof GUIDE_SLUGS)[number]

export const ALL_PATHS = [
  '/',
  '/about',
  '/services',
  ...SERVICE_SLUGS.map((s) => `/services/${s}`),
  ...INDUSTRY_SLUGS.map((s) => `/industries/${s}`),
  '/guides',
  ...GUIDE_SLUGS.map((s) => `/guides/${s}`),
  '/faq',
  '/contact',
  '/contact/request-a-quote',
  '/contact/book-an-appointment',
  '/privacy-policy',
  '/cookie-policy',
  '/terms-and-conditions',
]
