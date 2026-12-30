import { Link } from 'react-router'
import { CtaBand, FaqAccordion, PageHero } from '../components/Sections'
import { generalFaqs } from '../content/faqs'
import { servicePath, services } from '../content/services'
import { breadcrumbSchema, faqSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/faq'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
]

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Business Energy, Card Machine & Switching FAQs | Blue Skye',
    description:
      'Plain-English answers about switching business energy supplier, change of tenancy, card machines, the PSTN switch-off and getting a free quote.',
    path: '/faq',
    jsonLd: [faqSchema(generalFaqs), breadcrumbSchema(crumbs)],
  })

export default function Faq() {
  return (
    <>
      <PageHero
        title={<>Business utilities and switching <em className="text-sky-brand">FAQs</em></>}
        intro="Straight answers to the questions business owners ask us most. Can’t see yours? Our team is happy to help."
        crumbs={crumbs}
      />
      <section aria-labelledby="faq-heading" className="py-14 sm:py-16">
        <div className="container-page">
          {/* Topic chips: general questions here, service questions on each service page. */}
          <nav aria-label="FAQs by service" className="reveal flex flex-wrap items-center gap-2">
            <span aria-current="page" className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-3.5 py-1.5 sm:min-h-0 text-[0.8125rem] font-medium text-heading ring-1 ring-white/15">
              General
            </span>
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`${servicePath(s.slug)}#service-faq-heading`}
                className="inline-flex min-h-11 items-center rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium text-muted ring-1 ring-line transition-colors hover:text-heading hover:ring-sky-brand/40 sm:min-h-0"
              >
                {s.shortName}
              </Link>
            ))}
          </nav>
          <div className="mt-14 grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
            <div className="reveal-left">
              <h2 id="faq-heading" className="text-[1.25rem] font-semibold tracking-[-0.02em]">
                Getting started
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                Looking for something specific? Each service page has its own questions too — choose a service above.
              </p>
            </div>
            <FaqAccordion faqs={generalFaqs} />
          </div>
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Call us, send a WhatsApp message or book a free consultation — we’re here Monday to Friday, 9am to 6pm." />
    </>
  )
}
