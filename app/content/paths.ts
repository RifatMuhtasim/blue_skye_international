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

export const ALL_PATHS = [
  '/',
  '/about',
  '/services',
  ...SERVICE_SLUGS.map((s) => `/services/${s}`),
  '/faq',
  '/contact',
  '/contact/request-a-quote',
  '/contact/book-an-appointment',
  '/privacy-policy',
  '/cookie-policy',
  '/terms-and-conditions',
]
