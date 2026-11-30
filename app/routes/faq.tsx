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
    title: 'FAQ – Business Utilities, Quotes & Switching | Blue Skye',
    description:
      'Answers to common questions about getting a quote, switching business energy supplier, change of tenancy, card machines and broadband.',
    path: '/faq',
    jsonLd: [faqSchema(generalFaqs), breadcrumbSchema(crumbs)],
  })

export default function Faq() {
  return (
    <>
      <PageHero
        title={<>Frequently asked <em className="text-sky-brand">questions</em></>}
        intro="Straight answers to the questions business owners ask us most. Can’t see yours? Our team is happy to help."
        crumbs={crumbs}
      />
      <section aria-labelledby="faq-heading" className="py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-heading" className="display-md">
              Getting <em className="text-blue-brand">started</em>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Looking for something specific? Each service page has its own questions too:
            </p>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`${servicePath(s.slug)}#service-faq-heading`} className="link">
                    {s.shortName} FAQ
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion faqs={generalFaqs} />
          </div>
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Call us, send a WhatsApp message or book a free consultation — we’re here Monday to Friday, 9am to 6pm." />
    </>
  )
}
