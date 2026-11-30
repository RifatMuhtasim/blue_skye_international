import { data, Link } from 'react-router'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Icon, WhatsAppIcon } from '../components/Icon'
import { StockImage } from '../components/Images'
import { DeviceShowcase, HeroStats, MachineChooser } from '../components/CatalogueExtras'
import { ArtPanel, MachineCatalogue, type CatalogueTab } from '../components/MachineCatalogue'
import { QuickQuote } from '../components/QuickQuote'
import { SectionNav, type SectionLink } from '../components/SectionNav'
import { Arrow, CheckList, FaqAccordion, SectionHeading, ServiceCard } from '../components/Sections'
import { getService, serviceNoun, services } from '../content/services'
import { site, whatsappUrl } from '../content/site'
import { eposGroups, onlineOffers, terminals } from '../content/cardMachines'
import { breadcrumbSchema, faqSchema, offerCatalogSchema, serviceSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/service'

// Runs at build time for each prerendered /services/:slug path (see react-router.config.ts).
export async function loader({ params }: Route.LoaderArgs) {
  const service = getService(params.slug)
  if (!service) throw data('Service not found', { status: 404 })
  return { slug: service.slug }
}

function catalogueSchemaFor(slug: string) {
  const epos = eposGroups.flatMap((g) =>
    g.offers.map((o) => ({ name: o.name, description: o.subtitle, price: o.price, months: o.contractMonths, product: o.subtitle })),
  )
  if (slug === 'epos-systems') return { hasOfferCatalog: offerCatalogSchema('EPOS packages', epos) }
  if (slug !== 'card-machines') return {}
  const termOffers = terminals.flatMap((t) =>
    t.plans.map((p) => ({ name: `${t.model} — ${p.name}`, description: p.summary, price: p.price, months: p.contractMonths, product: t.model })),
  )
  const online = onlineOffers.map((o) => ({ name: o.name, description: o.subtitle, price: o.price, months: o.contractMonths }))
  return { hasOfferCatalog: offerCatalogSchema('Card machines, EPOS and online payments', [...termOffers, ...epos, ...online]) }
}

export const meta: Route.MetaFunction = ({ params }) => {
  const service = getService(params.slug)
  if (!service) return [{ title: 'Service not found | Blue Skye' }, { name: 'robots', content: 'noindex' }]
  const path = `/services/${service.slug}`
  return buildMeta({
    title: service.seoTitle,
    description: service.seoDescription,
    path,
    jsonLd: [
      { ...serviceSchema(service), ...catalogueSchemaFor(service.slug) },
      faqSchema(service.faqs),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: service.shortName, path },
      ]),
    ],
  })
}

const BASE_SECTIONS: SectionLink[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'options', label: 'What we offer' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'process', label: 'How it works' },
  { id: 'guide', label: 'Buying guide' },
  { id: 'faqs', label: 'FAQs' },
]

/** Services that show the machines & prices catalogue, and which tabs they show. */
const CATALOGUE: Record<string, { tabs: CatalogueTab[]; label: string; title: string; intro: string }> = {
  'card-machines': {
    tabs: ['terminals', 'epos', 'online'],
    label: 'Machines & prices',
    title: 'Card machines',
    intro: 'Compare our card terminals, smart POS bundles and online payment plans — with every rental, rate and fee shown up front.',
  },
  'epos-systems': {
    tabs: ['epos'],
    label: 'Packages & prices',
    title: 'EPOS packages',
    intro: 'Compare our smart POS and EPOS packages — with every rental, rate and fee shown up front.',
  },
}

// Built once per service so SectionNav receives a stable array.
const SECTIONS: Record<string, SectionLink[]> = {}
const sectionsFor = (slug: string) =>
  (SECTIONS[slug] ??=
    slug === 'card-machines'
      ? [
          { id: 'options', label: 'Find your machine' },
          { id: 'machines', label: CATALOGUE[slug].label },
          { id: 'overview', label: 'Overview' },
          ...BASE_SECTIONS.slice(2),
        ]
      : CATALOGUE[slug]
        ? [...BASE_SECTIONS.slice(0, 2), { id: 'machines', label: CATALOGUE[slug].label }, ...BASE_SECTIONS.slice(2)]
        : BASE_SECTIONS)

export default function ServicePage({ loaderData }: Route.ComponentProps) {
  const service = getService(loaderData.slug)!
  const path = `/services/${service.slug}`
  const quoteUrl = `/contact/request-a-quote?service=${service.slug}`
  const related = service.related.map((slug) => services.find((s) => s.slug === slug)!).filter(Boolean)
  const name = serviceNoun(service)
  const catalogue = CATALOGUE[service.slug]


  const leadsWithProducts = service.slug === 'card-machines'
  const overviewSection = (
    <>
      {/* Overview */}
      <section id="overview" aria-labelledby="overview-heading" className="scroll-mt-4 py-24 sm:py-28 md:scroll-mt-12 lg:scroll-mt-16">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Overview</p>
            <h2 id="overview-heading" className="display-md mt-5">
              {service.name.split(' — ')[0]}, <em className="text-blue-brand">made simple</em>
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted">
              {service.intro.map((p, i) => (
                <p key={p.slice(0, 24)} className={i === 0 ? 'text-xl leading-relaxed text-ink' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <aside aria-labelledby="who-for-heading" className="lg:col-span-5 lg:pl-6">
            <div className="rounded-(--radius-card) bg-surface p-8 sm:p-10">
              <h3 id="who-for-heading" className="font-display text-3xl font-normal">
                Who it’s for
              </h3>
              <CheckList items={service.whoFor} className="mt-6" />
              <h3 className="mt-10 text-xs font-semibold tracking-[0.2em] text-muted uppercase">What’s included</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.includes.map((i) => (
                  <li key={i} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-navy ring-1 ring-line">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
  const optionsSection = (
    <>
      {/* Options */}
      <section id="options" aria-labelledby="options-heading" className="scroll-mt-4 md:scroll-mt-12 lg:scroll-mt-16 border-t border-line py-24 sm:py-28 ">
        <div className="container-page">
          <SectionHeading
            id="options-heading"
            eyebrow="What we offer"
            title={
              <>
                What we can <em className="text-blue-brand">arrange for you</em>
              </>
            }
            intro="Every business is different, so we recommend the options that fit how you work — never a one-size-fits-all package."
          />
          <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.options.map((o) => (
              <li key={o.title} className="reveal group card flex flex-col p-8 transition-shadow duration-300 hover:shadow-(--shadow-lift)">
                <span className="grid size-14 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line transition-colors duration-300 group-hover:bg-navy group-hover:text-white group-hover:ring-navy">
                  <Icon name={o.icon} className="size-6" />
                </span>
                <h3 className="mt-8 text-xl font-semibold">{o.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{o.text}</p>
                <Link to={quoteUrl} className="mt-8 inline-flex items-center gap-2 border-t border-line pt-5 text-sm font-semibold text-navy hover:text-blue-brand">
                  Ask about this <Arrow />
                  <span className="sr-only">: {o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
  const machinesSection = (
    <>
      {/* Machines & prices */}
      {catalogue && (
        <section
          id="machines"
          aria-labelledby="machines-heading"
          className={`scroll-mt-4 py-24 sm:py-28 md:scroll-mt-12 lg:scroll-mt-16 ${leadsWithProducts ? 'bg-surface' : 'border-t border-line bg-white'}`}
        >
          <div className="container-page">
            <SectionHeading
              id="machines-heading"
              eyebrow={catalogue.label}
              title={
                <>
                  {catalogue.title}, <em className="text-blue-brand">priced clearly</em>
                </>
              }
              intro={catalogue.intro}
            />
            <div className="mt-14">
              <MachineCatalogue service={service.slug} tabs={catalogue.tabs} />
            </div>
          </div>
        </section>
      )}
    </>
  )
  const chooserSection = (
    <>
      {/* Chooser (catalogue pages) */}
      <section id="options" aria-labelledby="options-heading" className="scroll-mt-4 py-24 sm:py-28 md:scroll-mt-12 lg:scroll-mt-16">
        <div className="container-page">
          <SectionHeading
            id="options-heading"
            eyebrow="Find your machine"
            title={
              <>
                Which card machine is <em className="text-blue-brand">right for you?</em>
              </>
            }
            intro="Tell us how you serve customers and we’ll point you to the right machine — then compare rentals and rates side by side."
          />
          <div className="mt-14">
            <MachineChooser />
          </div>
        </div>
      </section>
    </>
  )
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80rem_40rem_at_100%_0%,rgb(31_94_168/0.45),transparent_60%)]" />
        <div className="container-page grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <Breadcrumbs
              tone="dark"
              crumbs={[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: service.shortName, path },
              ]}
            />
            <p className="eyebrow-light mt-10">{service.tagline}</p>
            <h1 className="display-lg mt-5 text-white">{service.h1}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{service.summary}</p>
            <ul className="mt-8 space-y-3">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-white/90">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sky-brand/15 text-sky-brand">
                    <Icon name="check" className="size-3.5" strokeWidth={2.5} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${site.phone.tel}`} className="btn-outline-light">
                <Icon name="phone" className="size-4" /> {site.phone.display}
              </a>
            </div>
          </div>
          {catalogue ? (
            <div className="lg:col-span-6 lg:pl-6">
              <DeviceShowcase tabs={catalogue.tabs} />
            </div>
          ) : (
          <div className="relative lg:col-span-6 lg:pl-6">
            <div className="overflow-hidden rounded-(--radius-card) ring-1 ring-white/10">
              <StockImage image={service.image} aspect={5 / 4} sizes="(min-width: 1024px) 38rem, 100vw" priority maxWidth={1080} quality={60} />
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-4 rounded-(--radius-card) bg-white p-5 pr-7 text-navy shadow-(--shadow-lift) sm:left-0 lg:-left-2">
              <span className="grid size-12 place-items-center rounded-full bg-surface text-blue-brand">
                <Icon name="mail" className="size-5" />
              </span>
              <span>
                <span className="block font-semibold">Free, tailored quote</span>
                <span className="block text-sm text-muted">Sent to you by email · No obligation</span>
              </span>
            </div>
          </div>
          )}
        </div>
        {catalogue && (
          <div className="container-page">
            <HeroStats tabs={catalogue.tabs} />
          </div>
        )}
      </section>

      <SectionNav links={sectionsFor(service.slug)} />

      {leadsWithProducts ? (
        <>
          {chooserSection}
          {machinesSection}
          {overviewSection}
        </>
      ) : (
        <>
          {overviewSection}
          {optionsSection}
          {machinesSection}
        </>
      )}

      {/* Benefits */}
      <section id="benefits" aria-labelledby="benefits-heading" className="scroll-mt-4 md:scroll-mt-12 lg:scroll-mt-16 bg-surface py-24 sm:py-28 ">
        <div className="container-page grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-(--radius-card)">
              {catalogue ? (
                <ArtPanel variant={service.slug === 'card-machines' ? 'portable' : 'dual-screen'} className="aspect-[4/5] content-center bg-white" />
              ) : (
                <StockImage image={service.image} aspect={4 / 5} sizes="(min-width: 1024px) 30rem, 100vw" maxWidth={1080} />
              )}
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <p className="eyebrow">Benefits</p>
            <h2 id="benefits-heading" className="display-md mt-5">
              Why choose Blue Skye for <em className="text-blue-brand">{name}</em>
            </h2>
            <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {service.benefits.map((b, i) => (
                <li key={b.title} className="border-t border-surface-2 py-7">
                  <span className="font-display text-2xl text-blue-brand italic" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" aria-labelledby="process-heading" className="relative isolate scroll-mt-4 md:scroll-mt-12 lg:scroll-mt-16 overflow-hidden bg-navy py-24 text-white sm:py-28 ">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_0%_100%,rgb(31_94_168/0.4),transparent_60%)]" />
        <div className="container-page">
          <SectionHeading
            id="process-heading"
            tone="dark"
            eyebrow="How it works"
            title={
              <>
                Your {name} quote in <em className="text-sky-brand">{['one', 'two', 'three', 'four', 'five'][service.steps.length - 1]} simple steps</em>
              </>
            }
          />
          <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {service.steps.map((s, i) => (
              <li key={s.title} className="reveal relative border-t border-white/15 pt-8">
                <span className="font-display text-6xl leading-none text-sky-brand italic" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Buying guide */}
      <section id="guide" aria-labelledby="guide-heading" className="scroll-mt-4 md:scroll-mt-12 lg:scroll-mt-16 py-24 sm:py-28 ">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Buying guide</p>
            <h2 id="guide-heading" className="display-md mt-5">
              What to consider when <em className="text-blue-brand">choosing</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Plain-English guidance on the things that matter most, so you can compare options with confidence.
            </p>
            <div className="mt-10 flex items-center gap-4 rounded-(--radius-card) bg-surface p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-blue-brand ring-1 ring-line">
                <Icon name="headset" className="size-5" />
              </span>
              <p className="text-sm leading-relaxed text-muted">
                <span className="block font-semibold text-navy">Still not sure?</span>
                <Link to="/contact/book-an-appointment" className="link">
                  Book a free consultation
                </Link>{' '}
                and we’ll talk it through.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion faqs={service.considerations.map((c) => ({ question: c.title, answer: c.text }))} />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" aria-labelledby="service-faq-heading" className="scroll-mt-4 md:scroll-mt-12 lg:scroll-mt-16 border-t border-line py-24 sm:py-28 ">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">FAQs</p>
            <h2 id="service-faq-heading" className="display-md mt-5">
              Questions, <em className="text-blue-brand">answered</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Can’t find your answer? See our{' '}
              <Link to="/faq" className="link">
                full FAQ
              </Link>{' '}
              or{' '}
              <a href={whatsappUrl(`Hi Blue Skye, I have a question about ${service.shortName}.`)} target="_blank" rel="noopener" className="link">
                ask us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      {/* Inline quote */}
      <section id="get-quote" aria-labelledby="get-quote-heading" className="scroll-mt-4 md:scroll-mt-12 lg:scroll-mt-16 pb-24 sm:pb-28 ">
        <div className="container-page">
          <div className="grid gap-10 rounded-[1.5rem] bg-surface p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Free quote</p>
              <h2 id="get-quote-heading" className="display-md mt-5">
                Ready for your <em className="text-blue-brand">{name}</em> quote?
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">Tell us about your business — we’ll email you a tailored quote.</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-navy">
                <li className="flex items-center gap-2">
                  <Icon name="clock" className="size-4 text-blue-brand" /> {site.hours.short}
                </li>
                <li className="flex items-center gap-2">
                  <WhatsAppIcon className="size-4 text-whatsapp" /> WhatsApp {site.whatsapp.display}
                </li>
              </ul>
            </div>
            <div className="rounded-(--radius-card) bg-white p-6 ring-1 ring-line sm:p-8 lg:col-span-7">
              <QuickQuote service={service.slug} idPrefix={`sq-${service.slug}`} heading={`Start your ${name} quote`} />
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-heading" className="border-t border-line py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading
            id="related-heading"
            eyebrow="Related services"
            title={
              <>
                Better <em className="text-blue-brand">together</em>
              </>
            }
            intro="Many customers bundle these services to save time on admin — one team, one point of contact."
            action={
              <Link to="/services" className="link inline-flex items-center gap-2">
                View all services <Arrow />
              </Link>
            }
          />
          <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
