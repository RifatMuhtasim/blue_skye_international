import { Link } from 'react-router'
import { DeviceArt } from '../components/DeviceArt'
import { GridBackdrop } from '../components/GridBackdrop'
import { ServiceSelect } from '../components/forms/ServiceSelect'
import { Icon, type IconKey } from '../components/Icon'
import { PartnerMarquee } from '../components/PartnerMarquee'
import { StockImage } from '../components/Images'
import {
  Arrow,
  CheckList,
  CtaBand,
  FaqAccordion,
  GuideCards,
  HowItWorks,
  NextLinks,
  SectionHeading,
  Testimonials,
  WhoWeHelp,
  WhyChooseUs,
} from '../components/Sections'
import { catalogueStats, formatGBP, terminals } from '../content/cardMachines'
import { generalFaqs } from '../content/faqs'
import { primaryServices, secondaryServices, serviceNoun, servicePath } from '../content/services'
import { site } from '../content/site'
import { stock } from '../content/stockImages'
import { localBusinessSchema, organizationSchema, serviceListSchema, webSiteSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/home'

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Business Utilities & Card Machines | Blue Skye International',
    description:
      'Business energy, water, card machines, EPOS and broadband for UK restaurants, takeaways and shops, from one friendly team. Get a free quote.',
    path: '/',
    jsonLd: [webSiteSchema(), organizationSchema(), localBusinessSchema(), serviceListSchema(primaryServices)],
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
    imageSrcSet: stock.hero.picture.sources.avif,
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

const fieldLabel = 'block text-[0.8125rem] font-medium text-white/70'
const fieldBox = 'mt-2 rounded-lg bg-field ring-1 ring-white/20 transition-shadow focus-within:ring-2 focus-within:ring-sky-brand'

export default function Home() {
  return (
    <>
      {/* Hero: the restaurant photo fills the background; headline left, quick quote right. */}
      <section className="relative isolate flex min-h-[calc(100svh-4.0625rem)] flex-col justify-end overflow-clip bg-navy-900 text-white">
        <div className="absolute inset-0 -z-20">
          <StockImage image={stock.hero} aspect={HERO_ASPECT} sizes="100vw" priority quality={HERO_QUALITY} className="enter-zoom h-full w-full object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/75 via-navy-900/30 to-transparent" />
        <GridBackdrop />

        <div className="container-page grid w-full gap-14 pt-16 pb-20 sm:pt-24 lg:grid-cols-12 lg:items-end lg:pt-48 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="eyebrow-light enter">Business utilities · Payments · Connectivity</p>
            <h1 className="display-xl enter mt-7 [--enter:1]">
              Business utilities, card machines and broadband, <em>sorted.</em>
            </h1>
            <p className="enter mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/80 sm:text-lg [--enter:2]">
              Running a busy restaurant, takeaway or shop is hard enough. Blue Skye International compares business energy, card machines, EPOS and
              broadband for you, so you can get back to your customers.
            </p>
          </div>

          {/* Quick quote: sends the visitor to the full form with service and postcode pre-filled. */}
          <div className="lg:col-span-5">
            <form
              action="/contact/request-a-quote"
              method="get"
              className="enter card-grid overflow-hidden rounded-2xl bg-navy-900/70 shadow-(--shadow-lift) ring-1 ring-white/15 backdrop-blur-xl [--enter:3]"
              aria-labelledby="quick-quote-title"
            >
              <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 px-5 py-3">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="mono-label ml-2 text-[0.6875rem]">Quick quote</span>
              </div>
              <div className="p-5 sm:p-7">
                <p id="quick-quote-title" className="text-[1.25rem] font-semibold tracking-[-0.02em] text-heading">
                  Start your free quote
                </p>
                <p className="mt-1 text-[0.875rem] text-white/70">Two quick details and we’ll take it from there.</p>
                <span id="qq-service-label" className={`mt-6 ${fieldLabel}`}>
                  I’m interested in
                </span>
                <div className={`relative px-3.5 ${fieldBox}`}>
                  <ServiceSelect
                    id="qq-service"
                    labelId="qq-service-label"
                    defaultValue="business-utilities"
                    className="block min-h-11 w-full bg-transparent text-base font-medium text-heading focus:outline-none sm:text-[0.9375rem]"
                  />
                </div>
                <label htmlFor="qq-postcode" className={`mt-4 ${fieldLabel}`}>
                  Business postcode
                </label>
                <input
                  id="qq-postcode"
                  name="postcode"
                  autoComplete="postal-code"
                  placeholder="e.g. E1 6AN"
                  className={`block min-h-11 w-full border-0 bg-field px-3.5 text-base text-heading sm:text-[0.9375rem] placeholder:text-muted focus:outline-none ${fieldBox}`}
                />
                <button type="submit" className="btn-primary btn-lg mt-6 w-full">
                  Continue <Arrow />
                </button>
                <p className="mt-4 text-center text-[0.8125rem] text-white/70">
                  Prefer to talk?{' '}
                  <a href={`tel:${site.phone.tel}`} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    {site.phone.display}
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <PartnerMarquee />

      {/* Assurances */}
      <section aria-label="Why customers trust us" className="border-b border-line pt-12 pb-14 sm:pt-14">
        <div className="container-page">
          <ul className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {assurances.map((a) => (
              <li key={a.title} className="reveal-scale group flex items-center gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line">
                  <Icon name={a.icon} className="icon-nudge size-4.5" />
                </span>
                <span>
                  <span className="block text-[0.9375rem] font-semibold text-heading">{a.title}</span>
                  <span className="block text-[0.8125rem] text-muted">{a.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mono-label reveal mt-10">What every Blue Skye customer gets</p>
        </div>
      </section>

      {/* Statement */}
      <section aria-labelledby="statement-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <h2 id="statement-heading" className="statement reveal-blur max-w-4xl">
            One partner for your business utilities.{' '}
            <span className="text-muted">
              We help UK restaurants, takeaways, shops and small businesses save time and money on gas, electricity, water, card payments, phones and broadband — all from one friendly team.
            </span>
          </h2>
        </div>
      </section>

      {/* Featured offer: copy left, devices right */}
      <section aria-labelledby="offer-heading" className="pb-16 sm:pb-20">
        <div className="container-page">
          <div className="reveal-scale relative isolate grid items-center gap-10 overflow-clip rounded-(--radius-panel) bg-navy px-6 pt-12 text-white ring-1 ring-white/10 sm:px-12 lg:grid-cols-12 lg:py-12">
            <div aria-hidden="true" className="glow-drift absolute inset-0 -z-10 bg-[radial-gradient(50rem_26rem_at_100%_50%,rgb(0_173_241/0.28),transparent_60%)]" />
            <div className="reveal-left lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-sky-brand px-3 py-1 font-mono text-[0.6875rem] font-semibold tracking-[0.06em] text-navy-900 uppercase">
                <Icon name="sparkle" className="size-3.5" strokeWidth={2.4} /> Card machine offer
              </p>
              <h2 id="offer-heading" className="display-md mt-6 text-white">
                Card machines from <em>{formatGBP(offerStats.fromRental)} a month</em>
              </h2>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/80">
                Rent an {offerDevices} for {formatGBP(offerStats.fromRental)} a month for your first 12 months. Debit card rates from{' '}
                {offerStats.fromDebit}%, with every fee shown up front.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/services/card-machines#machines" className="btn-light">
                  See machines &amp; prices <Arrow />
                </Link>
                <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 px-2 text-[0.9375rem] font-medium text-white/90 hover:text-white">
                  <Icon name="phone" className="size-4 text-sky-brand" /> {site.phone.display}
                </a>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-white/55">
                £1 a month for 12 months, then the standard rental for the remaining 6 months of an 18-month contract. Subject to status; full
                terms confirmed in your quote.
              </p>
            </div>
            <div className="reveal-right relative lg:col-span-5">
              <div aria-hidden="true" className="absolute inset-x-8 bottom-4 -z-10 h-1/2 rounded-full bg-white/10 blur-2xl" />
              <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
                <DeviceArt variant="countertop" className="float-y float-y-late absolute bottom-[2%] left-[-14%] w-[86%]" />
                <DeviceArt variant="smartpos" className="float-y absolute right-[-14%] bottom-0 w-[92%] drop-shadow-[0_24px_30px_rgb(0_0_0/0.35)]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary services as feature rows: photo and copy alternate sides */}
      <section aria-labelledby="services-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="services-heading"
            eyebrow="Our services"
            title={
              <>
                Business utilities and payments, <em>handled properly</em>
              </>
            }
            intro="Tell us what you need and we’ll find options that suit your business — with every cost explained clearly."
            action={
              <Link to="/services" className="link-arrow">
                View all services <Arrow />
              </Link>
            }
          />
          <div className="mt-16 space-y-20 sm:space-y-28">
            {primaryServices.map((s, i) => (
              <article key={s.slug} aria-labelledby={`feature-${s.slug}`} className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-2 reveal-right' : 'reveal-left'}`}>
                  <div className="reveal-wipe img-zoom relative overflow-hidden rounded-(--radius-panel) ring-1 ring-line">
                    <StockImage image={s.image} aspect={4 / 3} sizes="(min-width: 1024px) 42rem, 100vw" maxWidth={1080} />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-navy-900/75 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur">
                      <Icon name={s.icon} className="size-3.5 text-sky-brand" /> {s.shortName}
                    </span>
                  </div>
                </div>
                <div className={`reveal lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`}>
                  <p className="eyebrow">
                    {i + 1}.0 {s.tagline}
                  </p>
                  <h3 id={`feature-${s.slug}`} className="mt-5 text-[1.875rem] leading-[1.08] font-[560] tracking-[-0.03em] sm:text-[2.375rem]">
                    {s.h1}
                  </h3>
                  <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink">{s.intro[0]}</p>
                  <CheckList items={s.highlights} className="mt-7 text-ink" />
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link to={servicePath(s.slug)} className="btn-outline">
                      Explore {serviceNoun(s)} <Arrow />
                    </Link>
                    {s.slug === 'card-machines' && (
                      <span className="text-[0.875rem] text-muted">
                        Plans from <strong className="font-semibold text-heading">{formatGBP(offerStats.fromRental)}/month</strong>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-24 border-t border-line pt-10">
            <h3 className="reveal text-[0.875rem] font-medium text-muted">We can also help with</h3>
            <div className="mt-8">
              <NextLinks
                items={[
                  ...secondaryServices.map((s) => ({ title: s.summary, to: servicePath(s.slug), link: s.shortName })),
                  { title: 'Not sure where to start? Talk it through with our team.', to: '/contact/book-an-appointment', link: 'Book a free call' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <WhoWeHelp />
      <HowItWorks />
      <Testimonials />

      <section aria-labelledby="guides-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="guides-heading"
            eyebrow="Free guides"
            title={
              <>
                Know what you’re paying for <em>before you sign</em>
              </>
            }
            intro="Plain-English help with energy bills, card fees and phone lines, including two free calculators."
            action={
              <Link to="/guides" className="link-arrow">
                See all guides <Arrow />
              </Link>
            }
          />
          <div className="mt-14">
            <GuideCards slugs={['card-machine-fees', 'vat-on-business-energy', 'pstn-switch-off']} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="home-faq-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 id="home-faq-heading" className="display-md mt-6">
              Business utilities <em>questions, answered</em>
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink">
              The things business owners ask us most. Can’t see yours? Call us on{' '}
              <a href={`tel:${site.phone.tel}`} className="link">
                {site.phone.display}
              </a>
              .
            </p>
            <Link to="/faq" className="link-arrow mt-6">
              See all FAQs <Arrow />
            </Link>
          </div>
          <div>
            <FaqAccordion faqs={generalFaqs.slice(0, 5)} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
