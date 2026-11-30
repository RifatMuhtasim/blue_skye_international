import { Link } from 'react-router'
import { Icon, type IconKey } from '../components/Icon'
import { StockImage } from '../components/Images'
import { DeviceArt } from '../components/DeviceArt'
import { Arrow, CheckList, CtaBand, FaqAccordion, HowItWorks, SectionHeading, Testimonials, WhoWeHelp, WhyChooseUs } from '../components/Sections'
import { catalogueStats, formatGBP, terminals } from '../content/cardMachines'
import { generalFaqs } from '../content/faqs'
import { primaryServices, secondaryServices, serviceNoun, servicePath, services } from '../content/services'
import { site } from '../content/site'
import { stock, stockUrl } from '../content/stockImages'
import { localBusinessSchema, organizationSchema, serviceListSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/home'

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Business Energy, Card Machines & Broadband UK | Blue Skye',
    description:
      'Business gas, electricity, water, card machines, EPOS and broadband for UK restaurants, takeaways and shops — all in one place. Get a free quote.',
    path: '/',
    jsonLd: [organizationSchema(), localBusinessSchema(), serviceListSchema(primaryServices)],
  })

const HERO_ASPECT = 16 / 10
// The hero sits under a dark gradient, so a lower quality is visually lossless and keeps LCP fast.
const HERO_QUALITY = 45

export const links: Route.LinksFunction = () => [
  // Preload the hero (LCP) image in the best format the browser supports.
  {
    rel: 'preload',
    as: 'image',
    type: 'image/avif',
    imageSrcSet: [480, 768, 1080, 1440].map((w) => `${stockUrl(stock.hero.id, w, 'avif', HERO_ASPECT, HERO_QUALITY)} ${w}w`).join(', '),
    imageSizes: '100vw',
    fetchPriority: 'high',
  },
]

const assurances: { icon: IconKey; title: string; text: string }[] = [
  { icon: 'pound', title: 'Free, no-obligation quotes', text: 'Tailored to your business' },
  { icon: 'smile', title: 'Friendly UK team', text: 'Real people, by phone or WhatsApp' },
  { icon: 'shield', title: 'No hidden costs', text: 'Every fee explained up front' },
  { icon: 'layers', title: 'One partner', text: 'Energy, payments and connectivity' },
]

// Offer figures come from the card machine price list, so they stay in sync with it.
const offerStats = catalogueStats(['terminals'])
const offerDevices = terminals
  .filter((t) => t.plans.some((p) => p.price === offerStats.fromRental))
  .map((t) => t.model)
  .join(' or ')

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 -z-20">
          <StockImage image={stock.hero} aspect={HERO_ASPECT} sizes="100vw" priority quality={HERO_QUALITY} className="h-full w-full object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900/90 via-transparent to-navy-900/40" />

        <div className="container-page grid gap-14 pt-16 pb-20 sm:pt-24 lg:grid-cols-12 lg:items-end lg:pt-32 lg:pb-28">
          <div className="lg:col-span-7">
            <p className="eyebrow-light">Business utilities · Payments · Connectivity</p>
            <h1 className="display-xl mt-7 text-white">
              Everything your business runs on, <em className="text-sky-brand">sorted.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Running a busy kitchen or shop is hard enough. Let us sort your energy, card machines and broadband — so you can
              get back to your customers.
            </p>
          </div>

          {/* Quick quote: sends the visitor to the full form with service and postcode pre-filled. */}
          <div className="lg:col-span-5">
            <form
              action="/contact/request-a-quote"
              method="get"
              className="rounded-[1.5rem] bg-white/[0.08] p-6 ring-1 ring-white/15 backdrop-blur-xl sm:p-8"
              aria-labelledby="quick-quote-title"
            >
              <p id="quick-quote-title" className="font-display text-3xl leading-tight">
                Start your free quote
              </p>
              <p className="mt-2 text-sm text-white/70">Two quick details and we’ll take it from there.</p>
              <label htmlFor="qq-service" className="mt-7 block text-xs font-semibold tracking-[0.14em] text-white/70 uppercase">
                I’m interested in
              </label>
              <select
                id="qq-service"
                name="service"
                className="mt-2 block min-h-12 w-full rounded-xl border-0 bg-white px-4 text-base text-navy ring-1 ring-white/20 focus:ring-2 focus:ring-sky-brand focus:outline-none"
                defaultValue="business-utilities"
              >
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.shortName}
                  </option>
                ))}
              </select>
              <label htmlFor="qq-postcode" className="mt-5 block text-xs font-semibold tracking-[0.14em] text-white/70 uppercase">
                Business postcode
              </label>
              <input
                id="qq-postcode"
                name="postcode"
                autoComplete="postal-code"
                placeholder="e.g. E1 6AN"
                className="mt-2 block min-h-12 w-full rounded-xl border-0 bg-white px-4 text-base text-navy ring-1 ring-white/20 placeholder:text-muted focus:ring-2 focus:ring-sky-brand focus:outline-none"
              />
              <button type="submit" className="btn-light mt-6 w-full bg-sky-brand text-navy-900 hover:bg-white">
                Continue <Arrow />
              </button>
              <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/70">
                Prefer to talk?
                <a href={`tel:${site.phone.tel}`} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  {site.phone.display}
                </a>
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Assurance strip */}
      <section aria-label="Why customers trust us" className="border-b border-line bg-white">
        <ul className="container-page grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {assurances.map((a) => (
            <li key={a.title} className="flex items-center gap-4 py-6 sm:py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface text-blue-brand">
                <Icon name={a.icon} className="size-5" />
              </span>
              <span>
                <span className="block font-semibold text-navy">{a.title}</span>
                <span className="block text-sm text-muted">{a.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* How can we help? */}
      <section aria-labelledby="help-heading" className="pt-20 pb-6 sm:pt-24">
        <div className="container-page">
          <h2 id="help-heading" className="text-center font-display text-3xl sm:text-4xl">
            How can we <em className="text-blue-brand">help today?</em>
          </h2>
          <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {[
              ...services.map((s) => ({ to: servicePath(s.slug), icon: s.icon, label: s.shortName })),
              { to: '/contact/book-an-appointment', icon: 'calendar' as const, label: 'Book a call' },
            ].map((q) => (
              <li key={q.to}>
                <Link
                  to={q.to}
                  className="group flex h-full min-h-28 flex-col items-center justify-center gap-3 rounded-xl px-3 py-5 text-center ring-1 ring-line transition-colors hover:bg-navy hover:ring-navy"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-surface text-blue-brand transition-colors group-hover:bg-white/10 group-hover:text-sky-brand">
                    <Icon name={q.icon} className="size-5" />
                  </span>
                  <span className="text-sm leading-snug font-semibold text-navy group-hover:text-white">{q.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured offer */}
      <section aria-labelledby="offer-heading" className="py-16 sm:py-20">
        <div className="container-page">
          <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-[1.75rem] bg-navy px-6 pt-12 text-white sm:px-12 lg:grid-cols-12 lg:py-12">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_26rem_at_100%_50%,rgb(0_173_241/0.28),transparent_60%)]" />
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-sky-brand px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-navy-900 uppercase">
                <Icon name="sparkle" className="size-3.5" strokeWidth={2.4} /> Card machine offer
              </p>
              <h2 id="offer-heading" className="display-md mt-6 text-white">
                Card machines from <em className="text-sky-brand">{formatGBP(offerStats.fromRental)} a month</em>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                Rent an {offerDevices} for {formatGBP(offerStats.fromRental)} a month for your first 12 months. Debit card rates from{' '}
                {offerStats.fromDebit}%, with every fee shown up front.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/services/card-machines#machines" className="btn-light">
                  See machines &amp; prices <Arrow />
                </Link>
                <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 px-2 font-semibold text-white/90 hover:text-white">
                  <Icon name="phone" className="size-4 text-sky-brand" /> {site.phone.display}
                </a>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-white/55">
                £1 a month for 12 months, then the standard rental for the remaining 6 months of an 18-month contract. Subject to status;
                full terms confirmed in your quote.
              </p>
            </div>
            <div className="relative lg:col-span-5">
              <div aria-hidden="true" className="absolute inset-x-8 bottom-4 -z-10 h-1/2 rounded-full bg-white/10 blur-2xl" />
              <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
                <DeviceArt variant="countertop" className="absolute bottom-[2%] left-[-14%] w-[86%]" />
                <DeviceArt variant="smartpos" className="absolute right-[-14%] bottom-0 w-[92%] drop-shadow-[0_24px_30px_rgb(0_0_0/0.35)]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary services as feature rows */}
      <section aria-labelledby="services-heading" className="pt-8 pb-24 sm:pb-32">
        <div className="container-page">
          <SectionHeading
            id="services-heading"
            eyebrow="Our services"
            title={
              <>
                The essentials, <em className="text-blue-brand">handled properly</em>
              </>
            }
            intro="Tell us what you need and we’ll find options that suit your business — with every cost explained clearly."
            action={
              <Link to="/services" className="link inline-flex items-center gap-2">
                View all services <Arrow />
              </Link>
            }
          />
          <div className="mt-16 space-y-20 sm:space-y-28">
            {primaryServices.map((s, i) => (
              <article key={s.slug} aria-labelledby={`feature-${s.slug}`} className="reveal grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden rounded-[1.5rem]">
                    <StockImage image={s.image} aspect={4 / 3} sizes="(min-width: 1024px) 38rem, 100vw" maxWidth={1080} />
                    <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur">
                      <Icon name={s.icon} className="size-4 text-blue-brand" /> {s.shortName}
                    </span>
                  </div>
                </div>
                <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`}>
                  <p className="font-display text-xl text-blue-brand italic">{String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-muted uppercase">{s.tagline}</p>
                  <h3 id={`feature-${s.slug}`} className="mt-3 font-display text-4xl leading-tight font-normal sm:text-5xl">
                    {s.h1}
                  </h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{s.intro[0]}</p>
                  <CheckList items={s.highlights} className="mt-7" />
                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link to={servicePath(s.slug)} className="btn-outline">
                      Explore {serviceNoun(s)} <Arrow />
                    </Link>
                    {s.slug === 'card-machines' && (
                      <span className="text-sm text-muted">
                        Plans from <strong className="font-semibold text-navy">{formatGBP(offerStats.fromRental)}/month</strong>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-24 grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:items-center">
            <p className="font-display text-3xl text-navy lg:col-span-4">We can also help with</p>
            <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
              {secondaryServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={servicePath(s.slug)}
                    className="group flex min-h-16 items-center justify-between gap-3 rounded-xl px-5 py-4 ring-1 ring-line transition-colors hover:bg-navy hover:ring-navy"
                  >
                    <span className="flex items-center gap-3 font-semibold text-navy group-hover:text-white">
                      <Icon name={s.icon} className="size-5 text-blue-brand group-hover:text-sky-brand" />
                      {s.shortName}
                    </span>
                    <Icon name="arrow" className="size-4 text-muted group-hover:text-white" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <WhoWeHelp />
      <HowItWorks />
      <Testimonials />

      {/* FAQ */}
      <section aria-labelledby="home-faq-heading" className="py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">FAQ</p>
            <h2 id="home-faq-heading" className="display-md mt-5">
              Questions, <em className="text-blue-brand">answered</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              The things business owners ask us most. Can’t see yours? Call us on{' '}
              <a href={`tel:${site.phone.tel}`} className="link">
                {site.phone.display}
              </a>
              .
            </p>
            <Link to="/faq" className="link mt-8 inline-flex items-center gap-2">
              See all FAQs <Arrow />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion faqs={generalFaqs.slice(0, 5)} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
