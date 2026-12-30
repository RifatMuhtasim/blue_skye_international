import { index, route, type RouteConfig } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('about', 'routes/about.tsx'),
  route('services', 'routes/services.tsx'),
  route('services/:slug', 'routes/service.tsx'),
  route('industries/:slug', 'routes/industry.tsx'),
  route('guides', 'routes/guides.tsx'),
  route('guides/:slug', 'routes/guide.tsx'),
  route('faq', 'routes/faq.tsx'),
  route('contact', 'routes/contact.tsx'),
  route('contact/request-a-quote', 'routes/quote.tsx'),
  route('contact/book-an-appointment', 'routes/booking.tsx'),
  route('privacy-policy', 'routes/privacy.tsx'),
  route('cookie-policy', 'routes/cookies.tsx'),
  route('terms-and-conditions', 'routes/terms.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
