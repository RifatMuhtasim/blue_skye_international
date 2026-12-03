import { Link } from 'react-router'
import { ContactForm } from '../components/forms/ContactForm'
import { Icon, WhatsAppIcon } from '../components/Icon'
import { Placeholder } from '../components/Placeholder'
import { PageHero } from '../components/Sections'
import { site, whatsappUrl } from '../content/site'
import { stock } from '../content/stockImages'
import { breadcrumbSchema, localBusinessSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/contact'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact us', path: '/contact' },
]

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Contact Blue Skye International | Call, Email or WhatsApp',
    description:
      'Contact Blue Skye International by phone, email or WhatsApp, request a quote or book a free consultation. Open Monday to Friday, 9am to 6pm.',
    path: '/contact',
    jsonLd: [localBusinessSchema(), breadcrumbSchema(crumbs)],
  })

const channels = [
  { icon: 'phone' as const, label: 'Telephone', value: site.phone.display, href: `tel:${site.phone.tel}` },
  { icon: 'phone' as const, label: 'Mobile', value: site.mobile.display, href: `tel:${site.mobile.tel}` },
  { icon: 'mail' as const, label: 'Email', value: site.email, href: `mailto:${site.email}` },
]

export default function Contact() {
  return (
    <>
      <PageHero
        title={<>Get in <em className="text-sky-brand">touch</em></>}
        intro="Talk to a real person in our friendly UK team. Call, email, message us on WhatsApp, or use the form below."
        crumbs={crumbs}
        image={stock.call}
      />

      <section aria-labelledby="options-heading" className="py-16 sm:py-20">
        <div className="container-page">
          <h2 id="options-heading" className="sr-only">
            Ways to contact us
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            <li className="card flex flex-col p-8">
              <span className="grid size-12 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                <Icon name="pound" className="size-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">Request a quote</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">Tell us about your business — we’ll email you a tailored quote.</p>
              <Link to="/contact/request-a-quote" className="link mt-6 inline-flex items-center gap-2 self-start">
                Request a quote <Icon name="arrow" className="size-4" />
              </Link>
            </li>
            <li className="card flex flex-col p-8">
              <span className="grid size-12 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                <Icon name="calendar" className="size-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">Book an appointment</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">Choose a time for a free phone or video consultation.</p>
              <Link to="/contact/book-an-appointment" className="btn-primary mt-6 self-start">
                Book an appointment
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="details-heading" className="pb-20 sm:pb-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="details-heading" className="display-md">
              Contact details
            </h2>
            <address className="mt-8 space-y-6 not-italic">
              {channels.map((c) => (
                <p key={c.label} className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                    <Icon name={c.icon} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-muted">{c.label}</span>
                    <a href={c.href} className="text-lg font-semibold text-heading hover:text-blue-brand hover:underline">
                      {c.value}
                    </a>
                  </span>
                </p>
              ))}
              <p className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-whatsapp ring-1 ring-line">
                  <WhatsAppIcon />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-muted">WhatsApp</span>
                  <a href={whatsappUrl()} target="_blank" rel="noopener" className="text-lg font-semibold text-heading hover:text-blue-brand hover:underline">
                    {site.whatsapp.display}
                    <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                  <Icon name="pin" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-muted">Address</span>
                  <Placeholder>Business address to be supplied</Placeholder>
                </span>
              </p>
              <p className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                  <Icon name="clock" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-muted">Opening hours</span>
                  <span className="text-lg font-semibold text-heading">{site.hours.display}</span>
                </span>
              </p>
            </address>
          </div>
          <div className="card p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
