import { Link } from 'react-router'
import { Icon, type IconKey } from '../components/Icon'
import { StockImage } from '../components/Images'
import { Arrow, CtaBand, HowItWorks, SectionHeading, ServiceCard, Testimonials, WhoWeHelp, WhyChooseUs } from '../components/Sections'
import { primaryServices, secondaryServices, servicePath, services } from '../content/services'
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
            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:hidden">
              <a href={`tel:${site.phone.tel}`} className="btn-outline-light">
                <Icon name="phone" className="size-4" /> {site.phone.display}
              </a>
            </div>
          </div>

          {/* Quick quote: sends the visitor to the full form with service and postcode pre-filled. */}
          <div className="hidden lg:col-span-5 lg:block">
            <form
              action="/contact/request-a-quote"
              method="get"
              className="rounded-[1.5rem] bg-white/[0.08] p-8 ring-1 ring-white/15 backdrop-blur-xl"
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

      {/* Primary services */}
      <section aria-labelledby="services-heading" className="py-24 sm:py-32">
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
          <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
            {primaryServices.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>

          <div className="mt-20 grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:items-center">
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
      <CtaBand />
    </>
  )
}
