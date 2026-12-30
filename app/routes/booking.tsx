import { BookingForm } from '../components/forms/BookingForm'
import { Icon } from '../components/Icon'
import { CheckList, PageHero } from '../components/Sections'
import { site } from '../content/site'
import { stock } from '../content/stockImages'
import { breadcrumbSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/booking'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact us', path: '/contact' },
  { name: 'Book an appointment', path: '/contact/book-an-appointment' },
]

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Book a Free Business Consultation | Blue Skye',
    description:
      'Book a free phone or video consultation with Blue Skye International, Monday to Friday 9am–6pm. Talk through your energy, payments and broadband.',
    path: '/contact/book-an-appointment',
    jsonLd: [breadcrumbSchema(crumbs)],
  })

export default function Booking() {
  return (
    <>
      <PageHero
        title={<>Book a <em className="text-sky-brand">free business consultation</em></>}
        intro="Choose a time for a phone or video call with our team. We’ll talk through your energy, card payments, phones and broadband, answer your questions and explain your options."
        crumbs={crumbs}
        image={stock.consultation}
      />
      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="enter card p-6 [--enter:3] sm:p-8">
            <BookingForm />
          </div>
          <aside aria-labelledby="expect-heading" className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="reveal-scale card p-7">
              <h2 id="expect-heading" className="text-[1.25rem] tracking-[-0.02em]">
                What to expect
              </h2>
              <CheckList
                className="mt-5"
                items={[
                  'A relaxed 20–30 minute chat',
                  'Phone or video — whichever suits you',
                  'Clear answers, no pressure to sign up',
                  'We confirm your slot by email',
                ]}
              />
            </div>
            <div className="reveal-scale card p-7">
              <h2 className="text-[1.25rem] tracking-[-0.02em]">Have these to hand</h2>
              <CheckList className="mt-5" items={['A recent energy or broadband bill', 'Your contract end dates, if known', 'Any questions you’d like to ask']} />
            </div>
            <div className="reveal-scale card-grid rounded-(--radius-card) bg-navy p-7 text-white ring-1 ring-white/10">
              <p className="flex items-center gap-2 font-semibold text-white">
                <Icon name="clock" className="size-5 text-sky-brand" /> {site.hours.display}
              </p>
              <p className="mt-3 text-white/85">
                Need us now? Call{' '}
                <a href={`tel:${site.phone.tel}`} className="font-semibold text-white underline">
                  {site.phone.display}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
