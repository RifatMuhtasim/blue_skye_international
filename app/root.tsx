import type { ReactNode } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import type { Route } from './+types/root'
import './app.css'
import { CookieBanner } from './components/CookieBanner'
import { consentBootScript } from './lib/consent'
import { Footer } from './components/Footer'
import { PageGrid } from './components/GridBackdrop'
import { Header } from './components/Header'
import { MotionController } from './components/MotionController'
import { WhatsAppButton } from './components/WhatsAppButton'

export const links: Route.LinksFunction = () => [
  { rel: 'preload', href: '/fonts/plus-jakarta-sans-latin.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'preconnect', href: 'https://images.unsplash.com' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'icon', href: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/site.webmanifest' },
]

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#040b16" />
        <meta name="format-detection" content="telephone=no" />
        <script dangerouslySetInnerHTML={{ __html: consentBootScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-sky-brand px-5 py-3 font-semibold text-navy-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <PageGrid />
        <Header />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
        <MotionController />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404
  return (
    <section className="container-page py-24 text-center">
      <h1 className="text-4xl font-extrabold">{notFound ? 'Page not found' : 'Something went wrong'}</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
        {notFound
          ? 'Sorry, we couldn’t find that page.'
          : 'Sorry, there was a problem loading this page. Please try again, or contact us if it keeps happening.'}
      </p>
      <p className="mt-8">
        <a href="/" className="btn-primary">
          Go to the home page
        </a>
      </p>
    </section>
  )
}
