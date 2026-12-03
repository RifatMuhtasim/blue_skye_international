import { Link } from 'react-router'
import { primaryServices, secondaryServices, servicePath } from '../content/services'
import { site, whatsappUrl } from '../content/site'
import { WhatsAppIcon } from './Icon'
import { LogoOnDark } from './Logo'
import { Placeholder } from './Placeholder'

// Evaluated once per build/page load so prerendered and hydrated output match.
const year = new Date().getFullYear()

const linkClass = 'text-white/70 transition-colors hover:text-white'

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-navy-900 text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_100%_0%,rgb(31_94_168/0.25),transparent_60%)]" />

      {/* Sign-off band */}
      <div className="container-page">
        <div className="grid gap-10 border-b border-white/10 py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <p className="font-display text-5xl leading-[1] sm:text-6xl lg:col-span-7 lg:text-7xl">
            Business, <em className="text-sky-brand">sorted.</em>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-outline-light">
              <WhatsAppIcon className="size-4" /> WhatsApp us
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <LogoOnDark />
          <div aria-hidden="true" className="mt-7 h-px w-16 bg-linear-to-r from-sky-brand to-transparent" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/70">{site.description}</p>
          {/* NAP block — must match the LocalBusiness schema exactly. */}
          <address className="mt-8 space-y-3 text-[0.95rem] not-italic">
            <p className="font-semibold text-white">{site.name}</p>
            <p>
              <Placeholder>Business address to be supplied</Placeholder>
            </p>
            <p>
              <a href={`tel:${site.phone.tel}`} className={linkClass}>
                T. {site.phone.display}
              </a>
              <span className="mx-2 text-white/30" aria-hidden="true">
                ·
              </span>
              <a href={`tel:${site.mobile.tel}`} className={linkClass}>
                M. {site.mobile.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </p>
            <p className="text-white/70">{site.hours.display}</p>
          </address>
        </div>

        <nav aria-label="Popular services" className="lg:col-span-3">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">Popular services</h3>
          <ul className="mt-5 space-y-3">
            {primaryServices.map((s) => (
              <li key={s.slug}>
                <Link to={servicePath(s.slug)} className={linkClass}>
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">More services</h3>
          <ul className="mt-5 space-y-3">
            {secondaryServices.map((s) => (
              <li key={s.slug}>
                <Link to={servicePath(s.slug)} className={linkClass}>
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">Company</h3>
          <ul className="mt-5 space-y-3">
            {[
              ['/about', 'About us'],
              ['/services', 'All services'],
              ['/faq', 'FAQ'],
              ['/contact', 'Contact us'],
              ['/contact/request-a-quote', 'Request a quote'],
              ['/contact/book-an-appointment', 'Book an appointment'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-white/50 uppercase">Talk to a real person</h3>
          <p className="mt-5 leading-relaxed text-white/70">Questions about your bills or contracts? Our friendly UK team is happy to help.</p>
          <a href={`tel:${site.phone.tel}`} className="mt-5 block font-display text-3xl text-white transition-colors hover:text-sky-brand">
            {site.phone.display}
          </a>
          <div className="mt-8">
            {site.socials.length > 0 ? (
              <ul className="flex gap-5">
                {site.socials.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener" target="_blank" className={linkClass}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder>Social media links to be supplied</Placeholder>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-7 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-2">
            <span>
              © {year} {site.name}. All rights reserved.
            </span>
            {site.companyNumber ? (
              <span>Registered in England and Wales, company number {site.companyNumber}.</span>
            ) : (
              <Placeholder>Company registration number to be supplied</Placeholder>
            )}
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {[
              ['/privacy-policy', 'Privacy Policy'],
              ['/cookie-policy', 'Cookie Policy'],
              ['/terms-and-conditions', 'Terms & Conditions'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/sitemap.xml" className="transition-colors hover:text-white">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
