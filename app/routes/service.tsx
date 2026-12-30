import { data, Link } from 'react-router'
import { DeviceShowcase, HeroStats, MachineChooser } from '../components/CatalogueExtras'
import { Icon } from '../components/Icon'
import { StockImage } from '../components/Images'
import { ArtPanel, MachineCatalogue, type CatalogueTab } from '../components/MachineCatalogue'
import { QuoteSection } from '../components/QuickQuote'
import { QuoteLabel } from '../components/QuoteLabel'
import { SectionNav, type SectionLink } from '../components/SectionNav'
import { Arrow, CheckList, FaqAccordion, PageHero, SectionHeading, ServiceCard, StepTimeline } from '../components/Sections'
import { guidePath, guidesForService, industryLinks, industryPath } from '../content/links'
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
  { id: 'sectors', label: 'By business type' },
  { id: 'process', label: 'How it works' },
  { id: 'guide', label: 'Buying guide' },
  { id: 'faqs', label: 'FAQs' },
]

/** Services that show the machines & prices catalogue, and which tabs they show. */
const CATALOGUE: Record<string, { tabs: CatalogueTab[]; label: string; title: string; intro: string }> = {
  'card-machines': {
    tabs: ['terminals', 'epos', 'online'],
    label: 'Machines & prices',
    title: 'Card machine rental',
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

const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

// Sections sit on one canvas separated by hairlines; the first one follows the sticky menu's own rule.
// The negative scroll margin lands menu jumps on the content, not on the section's empty top padding.
const section = (first = false) =>
  `-scroll-mt-12 py-24 sm:py-28 ${first ? '' : 'border-t border-line'}`

/** Three hero selling points in hairline-divided columns. */
function HighlightsRow({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 border-t border-line pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
      {items.map((h) => (
        <li key={h} className="enter flex items-start gap-2.5 text-[0.9375rem] text-ink [--enter:5] sm:px-6 sm:first:pl-0">
          <Icon name="check" className="mt-0.5 size-4.5 shrink-0 text-sky-brand" strokeWidth={2} />
          {h}
        </li>
      ))}
    </ul>
  )
}

export default function ServicePage({ loaderData }: Route.ComponentProps) {
  const service = getService(loaderData.slug)!
  const path = `/services/${service.slug}`
  const quoteUrl = `/contact/request-a-quote?service=${service.slug}`
  const related = service.related.map((slug) => services.find((s) => s.slug === slug)!).filter(Boolean)
  const name = serviceNoun(service)
  const guides = guidesForService(service.slug)
  const catalogue = CATALOGUE[service.slug]
  const leadsWithProducts = service.slug === 'card-machines'

  // Hero right-hand column: the device line-up on catalogue pages, otherwise the service photo
  // with a small floating card — the same placement as before.
  const heroAside = catalogue ? (
    <DeviceShowcase tabs={catalogue.tabs} />
  ) : (
    <>
      <div className="overflow-hidden rounded-(--radius-card) ring-1 ring-white/10">
        <StockImage image={service.image} aspect={5 / 4} sizes="(min-width: 1024px) 47rem, 100vw" priority maxWidth={1080} quality={60} className="enter-zoom" />
      </div>
      <div className="enter absolute bottom-4 left-4 flex items-center gap-3.5 rounded-(--radius-card) bg-card p-4 pr-6 text-heading shadow-(--shadow-lift) ring-1 ring-line [--enter:5] sm:left-0 lg:-left-2">
        <span className="grid size-10 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line">
          <Icon name="mail" className="size-4.5" />
        </span>
        <span>
          <span className="block text-[0.9375rem] font-semibold">Free, tailored quote</span>
          <span className="block text-[0.8125rem] text-muted">Sent to you by email · No obligation</span>
        </span>
      </div>
    </>
  )

  const overviewSection = (
    <section id="overview" aria-labelledby="overview-heading" className={section(!leadsWithProducts)}>
      <div className="container-page">
        {/* Title on the left; both intro paragraphs and the link together on the right. */}
        <div className="reveal">
          <p className="eyebrow">Overview</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 id="overview-heading" className="display-md reveal-blur">
              {service.name.split(' — ')[0]}, <em>made simple</em>
            </h2>
            <div className="max-w-xl lg:pt-1.5">
              <p className="text-[1.0625rem] leading-relaxed text-ink">{service.intro[0]}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{service.intro[1]}</p>
              <div className="mt-6">
                <Link to={quoteUrl} className="link-arrow">
                  Get a tailored quote <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-10 border-t border-line pt-12 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-line">
          <div className="reveal-left lg:pr-12">
            <h3 className="text-[0.875rem] font-medium text-muted">Who it’s for</h3>
            <CheckList items={service.whoFor} className="mt-5 text-ink" />
          </div>
          <div className="reveal-right lg:pl-12">
            <h3 className="text-[0.875rem] font-medium text-muted">What’s included</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {service.includes.map((i) => (
                <li key={i} className="reveal flex items-center gap-2.5 text-[0.875rem] text-ink">
                  <Icon name="plus" className="size-3.5 shrink-0 text-blue-brand" strokeWidth={2} />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )

  const optionsSection = (
    <section id="options" aria-labelledby="options-heading" className={section()}>
      <div className="container-page">
        <SectionHeading
          id="options-heading"
          eyebrow="What we offer"
          title={
            <>
              {sentenceCase(service.keyphrase)} options <em>we can arrange</em>
            </>
          }
          intro="Every business is different, so we recommend the options that fit how you work — never a one-size-fits-all package."
        />
        {/* Bento: each option as a cell with a small product-style card. */}
        <ul className="mt-14 grid gap-px overflow-clip rounded-(--radius-panel) bg-line ring-1 ring-line sm:grid-cols-2 lg:-mx-6">
          {service.options.map((o) => (
            <li key={o.title} className="reveal-scale group flex min-h-[19rem] flex-col bg-page p-6 sm:p-8">
              <div aria-hidden="true" className="relative flex flex-1 items-center justify-center pb-8">
                <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_45%,rgb(0_118_206/0.14),transparent_70%)]" />
                <div className="lift relative w-full max-w-[16rem] rounded-xl bg-card p-3 shadow-(--shadow-lift) ring-1 ring-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-brand/15 text-sky-brand ring-1 ring-sky-brand/30">
                      <Icon name={o.icon} className="icon-nudge size-4" />
                    </span>
                    <span className="truncate text-[0.8125rem] font-medium text-heading">{o.title}</span>
                    <span className="ml-auto size-1.5 shrink-0 rounded-full bg-sky-brand" />
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <span className="block h-1.5 w-4/5 rounded-full bg-white/10" />
                    <span className="block h-1.5 w-3/5 rounded-full bg-white/[0.06]" />
                  </div>
                </div>
              </div>
              <h3 className="text-[0.9375rem] font-semibold">{o.title}</h3>
              <p className="mt-1 max-w-md text-[0.875rem] leading-relaxed text-muted">{o.text}</p>
              <Link to={quoteUrl} className="link-arrow mt-4 self-start text-[0.8125rem]">
                Ask about this <Arrow className="size-3.5" />
                <span className="sr-only">: {o.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )

  const machinesSection = catalogue && (
    <section id="machines" aria-labelledby="machines-heading" className={section()}>
      <div className="container-page">
        <SectionHeading
          id="machines-heading"
          eyebrow={catalogue.label}
          title={
            <>
              {catalogue.title}, <em>priced clearly</em>
            </>
          }
          intro={catalogue.intro}
        />
        <div className="mt-14">
          <MachineCatalogue service={service.slug} tabs={catalogue.tabs} />
        </div>
      </div>
    </section>
  )

  const chooserSection = (
    <section id="options" aria-labelledby="options-heading" className={section(true)}>
      <div className="container-page">
        <SectionHeading
          id="options-heading"
          eyebrow="Find your machine"
          title={
            <>
              Which card machine is <em>right for you?</em>
            </>
          }
          intro="Tell us how you serve customers and we’ll point you to the right machine — then compare rentals and rates side by side."
        />
        <div className="mt-14">
          <MachineChooser />
        </div>
      </div>
    </section>
  )

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.shortName, path },
        ]}
        label={service.tagline}
        title={service.h1}
        intro={service.summary}
        aside={heroAside}
        footer={catalogue ? <HeroStats tabs={catalogue.tabs} /> : <HighlightsRow items={service.highlights} />}
      >
        <Link to={quoteUrl} className="btn-quote">
          <QuoteLabel />
          <Arrow />
        </Link>
        <a href={`tel:${site.phone.tel}`} className="btn-outline">
          <Icon name="phone" className="size-4" /> {site.phone.display}
        </a>
      </PageHero>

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

      {/* Benefits: photo (or device art) on the left, benefits on the right — as before */}
      <section id="benefits" aria-labelledby="benefits-heading" className={section()}>
        <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="reveal-left lg:col-span-5">
            <div className="reveal-wipe img-zoom overflow-hidden rounded-(--radius-card) ring-1 ring-line">
              {catalogue ? (
                <ArtPanel variant={service.slug === 'card-machines' ? 'portable' : 'dual-screen'} className="aspect-[4/5] content-center bg-card" />
              ) : (
                <StockImage image={service.image} aspect={4 / 5} sizes="(min-width: 1024px) 35rem, 100vw" maxWidth={1080} />
              )}
            </div>
          </div>
          <div className="lg:col-span-7 lg:pl-4">
            <div className="reveal">
              <p className="eyebrow">Benefits</p>
              <h2 id="benefits-heading" className="display-md reveal-blur mt-6">
                Why choose Blue Skye for <em>{service.keyphrase}</em>
              </h2>
            </div>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {service.benefits.map((b, i) => (
                <li key={b.title} className="reveal-scale border-t border-line py-6">
                  <p className="mono-label">0.{i + 1}</p>
                  <h3 className="mt-3 text-[1rem] font-semibold">{b.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* By business type: the advice customers search for ("EPOS system for takeaway"), with links to related services */}
      <section id="sectors" aria-labelledby="sectors-heading" className={section()}>
        <div className="container-page">
          <SectionHeading
            id="sectors-heading"
            eyebrow="By business type"
            title={
              <>
                {sentenceCase(service.keyphrase)} for <em>your type of business</em>
              </>
            }
            intro="What works for a busy restaurant may not suit a corner shop. Here’s what matters most for businesses like yours."
          />
          <ul className="mt-14 grid gap-px overflow-clip rounded-(--radius-panel) bg-line ring-1 ring-line sm:grid-cols-2">
            {service.sectors.map((s) => (
              <li key={s.title} className="reveal-scale group flex flex-col bg-page p-6 sm:p-8">
                <span className="grid size-10 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line">
                  <Icon name={s.icon} className="icon-nudge size-4.5" />
                </span>
                <h3 className="mt-6 text-[1.0625rem] font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
                {s.link && (
                  <Link to={s.link.to} className="link-arrow mt-5 self-start text-[0.875rem]">
                    {s.link.label} <Arrow className="size-3.5" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <p className="reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem] text-muted">
            <span>Everything we arrange for:</span>
            {industryLinks.map((i) => (
              <Link key={i.slug} to={industryPath(i.slug)} className="link -my-3 inline-block py-3">
                {i.name}
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* Process */}
      <section id="process" aria-labelledby="process-heading" className={section()}>
        <div className="container-page">
          <SectionHeading
            id="process-heading"
            eyebrow="How it works"
            title={
              <>
                Your {name} quote in <em>{['one', 'two', 'three', 'four', 'five'][service.steps.length - 1]} simple steps</em>
              </>
            }
          />
          <StepTimeline steps={service.steps} />
        </div>
      </section>

      {/* Buying guide */}
      <section id="guide" aria-labelledby="guide-heading" className={section()}>
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">Buying guide</p>
            <h2 id="guide-heading" className="display-md reveal-blur mt-6">
              {service.guideTitle}
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink">
              Plain-English guidance on the things that matter most, so you can compare options with confidence.
            </p>
            <p className="mt-8 flex items-center gap-3 text-[0.9375rem] text-muted">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface text-blue-brand ring-1 ring-line">
                <Icon name="headset" className="size-4.5" />
              </span>
              <span>
                Still not sure?{' '}
                <Link to="/contact/book-an-appointment" className="link">
                  Book a free consultation
                </Link>
              </span>
            </p>
            {guides.length > 0 && (
              <div className="mt-10 border-t border-line pt-6">
                <h3 className="text-[0.875rem] font-medium text-muted">Read more in our guides</h3>
                <ul className="mt-3">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link to={guidePath(g.slug)} className="link-arrow py-2.5 text-[0.9375rem]">
                        {g.name} <Arrow className="size-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div>
            <FaqAccordion faqs={service.considerations.map((c) => ({ question: c.title, answer: c.text }))} />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" aria-labelledby="service-faq-heading" className={section()}>
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">FAQs</p>
            <h2 id="service-faq-heading" className="display-md reveal-blur mt-6">
              {sentenceCase(service.keyphrase)} <em>questions, answered</em>
            </h2>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-ink">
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
          <div>
            <FaqAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      {/* Closing quote section */}
      <QuoteSection
        id="get-quote"
        headingId="get-quote-heading"
        title={
          <>
            Ready for your <em>{name}</em> quote?
          </>
        }
        intro="Tell us about your business and we’ll email you a clear, tailored quote — with every fee explained."
        service={service.slug}
        formTitle={`Your ${name} quote`}
      />

      {/* Related: photo cards, as before */}
      <section aria-labelledby="related-heading" className="border-t border-line py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading
            id="related-heading"
            eyebrow="Related services"
            title={
              <>
                Better <em>together</em>
              </>
            }
            intro="Many customers bundle these services to save time on admin — one team, one point of contact."
            action={
              <Link to="/services" className="link-arrow">
                View all services <Arrow />
              </Link>
            }
          />
          <div className="mt-14 grid gap-x-5 gap-y-12 md:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
