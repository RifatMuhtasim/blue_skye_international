import { Link } from 'react-router'
import { primaryServices, secondaryServices, servicePath } from '../content/services'
import { site, whatsappUrl } from '../content/site'
import { LogoOnDark } from './Logo'
import { Placeholder } from './Placeholder'

// Evaluated once per build/page load so prerendered and hydrated output match.
const year = new Date().getFullYear()

// py-3 with a matching negative margin gives each link a 44px tap target without changing the layout.
const linkClass = '-my-3 inline-block py-3 text-[0.875rem] text-muted transition-colors hover:text-heading'
const headClass = 'text-[0.875rem] font-medium text-heading'

const columns: { title: string; links: { to: string; label: string; external?: boolean }[] }[] = [
  { title: 'Services', links: primaryServices.map((s) => ({ to: servicePath(s.slug), label: s.shortName })) },
  {
    title: 'More services',
    links: [...secondaryServices.map((s) => ({ to: servicePath(s.slug), label: s.shortName })), { to: '/services', label: 'All services' }],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About us' },
      { to: '/faq', label: 'FAQ' },
      { to: '/contact', label: 'Contact us' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { to: '/contact/request-a-quote', label: 'Request a quote' },
      { to: '/contact/book-an-appointment', label: 'Book an appointment' },
      { to: whatsappUrl(), label: 'WhatsApp us', external: true },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-navy-900" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-page grid gap-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.9fr_repeat(4,1fr)] lg:gap-8 lg:pt-20">
        <div className="reveal sm:col-span-2 lg:col-span-1 lg:pr-8">
          <LogoOnDark className="h-7 w-auto" />
          {/* NAP block — must match the LocalBusiness schema exactly. */}
          <address className="mt-6 space-y-1.5 text-[0.875rem] text-muted not-italic">
            <p className="font-medium text-heading">{site.name}</p>
            <p>
              <Placeholder>Business address to be supplied</Placeholder>
            </p>
            <p>
              <a href={`tel:${site.phone.tel}`} className="transition-colors hover:text-heading max-sm:inline-block max-sm:py-3">
                T. {site.phone.display}
              </a>
            </p>
            <p>
              <a href={`tel:${site.mobile.tel}`} className="transition-colors hover:text-heading max-sm:inline-block max-sm:py-3">
                M. {site.mobile.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-heading max-sm:inline-block max-sm:py-3">
                {site.email}
              </a>
            </p>
            <p>{site.hours.display}</p>
          </address>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="reveal">
            <h3 className={headClass}>{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.to} target="_blank" rel="noopener" className={linkClass}>
                      {l.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link to={l.to} className={linkClass}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* The divider sits inside the container, so it lines up with the content above it. */}
      <div className="container-page pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-6">
        <div className="flex flex-col gap-4 border-t border-line pt-6 text-[0.8125rem] text-muted lg:flex-row lg:items-center lg:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>
              © {year} {site.name}
            </span>
            {site.companyNumber ? (
              <span>Registered in England and Wales, company number {site.companyNumber}.</span>
            ) : (
              <Placeholder>Company registration number to be supplied</Placeholder>
            )}
            {site.socials.length > 0 ? (
              site.socials.map((s) => (
                <a key={s.url} href={s.url} rel="noopener" target="_blank" className="transition-colors hover:text-heading">
                  {s.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))
            ) : (
              <Placeholder>Social media links to be supplied</Placeholder>
            )}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {[
              ['/privacy-policy', 'Privacy'],
              ['/cookie-policy', 'Cookies'],
              ['/terms-and-conditions', 'Terms'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="-my-3 inline-block py-3 transition-colors hover:text-heading">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/sitemap.xml" className="-my-3 inline-block py-3 transition-colors hover:text-heading">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
