import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { QuoteSection } from '../components/QuickQuote'
import { QuoteLabel } from '../components/QuoteLabel'
import { Arrow, HowItWorks, PageHero, SectionHeading, ServiceCard } from '../components/Sections'
import { industryLinks, industryPath } from '../content/links'
import { primaryServices, secondaryServices, servicePath, services } from '../content/services'
import { stock } from '../content/stockImages'
import { breadcrumbSchema, serviceListSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/services'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
]

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Our Services: Energy, Payments, Broadband & Web | Blue Skye',
    description:
      'Explore business energy, change of tenancy, card machines, broadband, EPOS, website design and social media for UK businesses. Free quotes.',
    path: '/services',
    jsonLd: [serviceListSchema(services), breadcrumbSchema(crumbs)],
  })

export default function Services() {
  return (
    <>
      <PageHero
        title={<>Business utilities and services, <em className="text-sky-brand">all in one place</em></>}
        intro="From the energy that powers your kitchen to the card machine on your counter, we help you find the right services for your business — and explain everything clearly."
        crumbs={crumbs}
        image={stock.cardMachines}
        label="Seven services, one team"
      >
        <Link to="/contact/request-a-quote" className="btn-quote">
          <QuoteLabel />
          <Arrow />
        </Link>
        <Link to="/contact/book-an-appointment" className="btn-outline">
          Book a free call
        </Link>
      </PageHero>

      <section aria-labelledby="primary-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="primary-heading"
            eyebrow="Most popular"
            title={<>Business energy, payments <em className="text-blue-brand">and broadband</em></>}
            intro="The essentials every business depends on, compared and arranged for you."
          />
          <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {primaryServices.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="more-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="more-heading"
            eyebrow="More ways we help"
            title={<>EPOS, websites <em className="text-blue-brand">and social media</em></>}
            intro="Tools and services to help customers find you, order from you and pay you."
          />
          <div className="mt-14 grid gap-x-5 gap-y-12 md:grid-cols-3">
            {secondaryServices.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i + primaryServices.length} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="all-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading id="all-heading" eyebrow="At a glance" title={<>Every service <em>we offer</em></>} />
          {/* Index list: one hairline row per service. */}
          <ul className="mt-14 border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="reveal-right border-b border-line">
                <Link to={servicePath(s.slug)} className="group grid items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.3fr)_1rem]">
                  <span className="hidden size-9 place-items-center rounded-lg bg-surface text-blue-brand ring-1 ring-line transition-colors group-hover:text-sky-brand sm:grid">
                    <Icon name={s.icon} className="icon-nudge size-4.5" />
                  </span>
                  <span className="text-[1rem] font-semibold text-heading transition-colors group-hover:text-blue-brand">{s.name}</span>
                  <span className="text-[0.9375rem] text-muted">{s.summary}</span>
                  <Icon name="arrow" className="hidden size-4 text-muted transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-heading sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="industry-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="industry-heading"
            eyebrow="By business type"
            title={<>See what matters <em>for your trade</em></>}
            intro="How the services fit together for the businesses we work with most."
          />
          <ul className="mt-10 flex flex-wrap gap-3">
            {industryLinks.map((i) => (
              <li key={i.slug}>
                <Link to={industryPath(i.slug)} className="btn-outline">
                  {i.name} <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />

      <QuoteSection
        headingId="services-quote-heading"
        title={
          <>
            Start with <em className="text-sky-brand">two details</em>
          </>
        }
        intro="Choose a service and enter your postcode — we’ll take it from there and email you a tailored quote."
      />
    </>
  )
}
