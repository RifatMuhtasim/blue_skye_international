import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { QuickQuote } from '../components/QuickQuote'
import { CtaBand, HowItWorks, PageHero, SectionHeading, ServiceCard } from '../components/Sections'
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
    title: 'Business Services UK – Utilities, Payments, Broadband',
    description:
      'Business energy, change of tenancy, card machines, broadband, EPOS, websites and social media for UK businesses. One friendly team. Free quotes.',
    path: '/services',
    jsonLd: [serviceListSchema(services), breadcrumbSchema(crumbs)],
  })

export default function Services() {
  return (
    <>
      <PageHero
        title={<>Business services, <em className="text-sky-brand">all in one place</em></>}
        intro="From the energy that powers your kitchen to the card machine on your counter, we help you find the right services for your business — and explain everything clearly."
        crumbs={crumbs}
        image={stock.cardMachines}
      />

      <section aria-labelledby="primary-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="primary-heading"
            eyebrow="Most popular"
            title={<>Utilities, payments <em className="text-blue-brand">and connectivity</em></>}
            intro="The essentials every business depends on, compared and arranged for you."
          />
          <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
            {primaryServices.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="more-heading" className="bg-surface py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="more-heading"
            eyebrow="More ways we help"
            title={<>Grow and run <em className="text-blue-brand">your business</em></>}
            intro="Tools and services to help customers find you, order from you and pay you."
          />
          <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {secondaryServices.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i + primaryServices.length} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="all-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading id="all-heading" eyebrow="At a glance" title={<>Every service <em className="text-blue-brand">we offer</em></>} align="center" />
          <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to={servicePath(s.slug)}
                  className="group flex h-full items-start gap-4 rounded-2xl p-5 ring-1 ring-line hover:bg-surface hover:ring-navy/30"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                    <Icon name={s.icon} />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-navy group-hover:text-blue-brand">{s.name}</span>
                    <span className="mt-1 block text-muted">{s.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />

      <section aria-labelledby="services-quote-heading" className="py-24 sm:py-28">
        <div className="container-page">
          <div className="grid gap-10 rounded-[1.5rem] bg-surface p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Free quote</p>
              <h2 id="services-quote-heading" className="display-md mt-5">
                Start with <em className="text-blue-brand">two details</em>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">Choose a service and enter your postcode — we’ll take it from there.</p>
            </div>
            <div className="rounded-(--radius-card) bg-white p-6 ring-1 ring-line sm:p-8 lg:col-span-7">
              <QuickQuote idPrefix="services-qq" />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
