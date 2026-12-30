import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ContactForm } from '../components/forms/ContactForm'
import { Icon, WhatsAppIcon } from '../components/Icon'
import { Arrow, PageHero } from '../components/Sections'
import { addressLine, site, whatsappUrl } from '../content/site'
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

const options: { title: string; text: string; link: ReactNode; to: string; external?: boolean }[] = [
  {
    title: 'Request a quote',
    text: 'Tell us about your business — we’ll email you a tailored quote.',
    link: 'Request a quote',
    to: '/contact/request-a-quote',
  },
  {
    title: 'Book an appointment',
    text: 'Choose a time for a free phone or video consultation with our team.',
    link: 'Book a call',
    to: '/contact/book-an-appointment',
  },
  {
    title: 'Message us on WhatsApp',
    text: 'Send us a question or a photo of a recent bill — whatever is easiest for you.',
    link: 'Open WhatsApp',
    to: whatsappUrl(),
    external: true,
  },
]

/** One cell of the contact details grid: a label, the detail itself and an optional action link. */
function Detail({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col bg-page p-6 sm:p-7">
      <p className="text-[0.9375rem] font-semibold text-heading">{title}</p>
      <div className="mt-1 text-[0.9375rem] text-muted">{children}</div>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

const action = 'link-arrow text-[0.8125rem]'

export default function Contact() {
  return (
    <>
      <PageHero
        title={
          <>
            Contact <em>Blue Skye International</em>
          </>
        }
        intro="Talk to a real person in our friendly UK team. Call, email, message us on WhatsApp, or use the form below."
        crumbs={crumbs}
        image={stock.call}
      />

      {/* Ways to get in touch */}
      <section aria-labelledby="options-heading" className="pt-14 pb-20 sm:pt-16 sm:pb-24">
        <div className="container-page">
          <h2 id="options-heading" className="sr-only">
            Ways to contact us
          </h2>
          <ul className="grid gap-3 md:grid-cols-3">
            {options.map((o) => (
              <li key={o.title} className="reveal-scale card card-glow lift flex min-h-[13rem] flex-col p-6 sm:p-7">
                <h3 className="text-[1.0625rem] font-semibold">{o.title}</h3>
                <p className="mt-auto pt-8 text-[0.9375rem] leading-relaxed text-muted">{o.text}</p>
                {o.external ? (
                  <a href={o.to} target="_blank" rel="noopener" className={`${action} mt-4 self-start`}>
                    <WhatsAppIcon className="size-3.5 text-whatsapp-bright" /> {o.link} <Arrow className="size-3.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link to={o.to} className={`${action} mt-4 self-start`}>
                    {o.link} <Arrow className="size-3.5" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact details: label on the left, hairline-divided grid on the right */}
      <section aria-labelledby="details-heading" className="border-t border-line py-20 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <h2 id="details-heading" className="reveal text-[0.9375rem] font-semibold tracking-normal text-heading">
            Contact details
          </h2>
          <address className="reveal-scale grid gap-px overflow-clip rounded-(--radius-panel) bg-line not-italic ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
            <Detail
              title="Telephone"
              action={
                <a href={`tel:${site.phone.tel}`} className={action}>
                  Call {site.phone.display} <Arrow className="size-3.5" />
                </a>
              }
            >
              {site.hours.short}
            </Detail>
            <Detail
              title="Mobile"
              action={
                <a href={`tel:${site.mobile.tel}`} className={action}>
                  Call {site.mobile.display} <Arrow className="size-3.5" />
                </a>
              }
            >
              Also on WhatsApp
            </Detail>
            <Detail
              title="Email"
              action={
                <a href={`mailto:${site.email}`} className={action}>
                  {site.email} <Arrow className="size-3.5" />
                </a>
              }
            >
              For quotes, bills and questions
            </Detail>
            <Detail
              title="WhatsApp"
              action={
                <a href={whatsappUrl()} target="_blank" rel="noopener" className={action}>
                  {site.whatsapp.display} <Arrow className="size-3.5" />
                  <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              }
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-whatsapp-bright" aria-hidden="true" /> Chat with our UK team
              </span>
            </Detail>
            {/* Shows the business address once the client supplies it (app/content/site.ts). */}
            {addressLine ? <Detail title="Address">{addressLine}</Detail> : <Detail title="Area we cover">Businesses across the United Kingdom</Detail>}
            <Detail title="Opening hours">{site.hours.display}</Detail>
          </address>
        </div>
      </section>

      {/* Message form */}
      <section aria-labelledby="message-heading" className="border-t border-line py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">Send a message</p>
            <h2 id="message-heading" className="display-md reveal-blur mt-6">
              How can we <em>help?</em>
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink">
              Tell us a little about your business and what you need, and our team will get back to you by phone or email.
            </p>
            <p className="mt-6 flex items-center gap-2 text-[0.875rem] text-muted">
              <Icon name="clock" className="size-4 text-blue-brand" /> {site.hours.display}
            </p>
          </div>
          <div className="reveal-scale card p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
