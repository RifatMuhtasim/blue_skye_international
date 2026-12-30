import { Link } from 'react-router'
import { Icon, WhatsAppIcon, type IconKey } from '../components/Icon'
import { LocalImage, StockImage } from '../components/Images'
import { Placeholder } from '../components/Placeholder'
import { Arrow, CtaBand, PageHero, SectionHeading } from '../components/Sections'
import { servicePath, services } from '../content/services'
import { SITE_URL, addressLine, site, whatsappUrl } from '../content/site'
import { stock } from '../content/stockImages'
import { team } from '../content/team'
import { breadcrumbSchema, organizationSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/about'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About us', path: '/about' },
]

const DESCRIPTION =
  'Meet Blue Skye International: a friendly UK team helping restaurants, takeaways and shops with utilities, payments and broadband, all in one place.'

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'About Blue Skye International | Business Utilities UK',
    description: DESCRIPTION,
    path: '/about',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Blue Skye International',
        description: DESCRIPTION,
        url: `${SITE_URL}/about`,
        inLanguage: 'en-GB',
        mainEntity: {
          ...organizationSchema(),
          '@context': undefined,
          employee: team.map((m) => ({ '@type': 'Person', name: m.name, jobTitle: m.role, worksFor: { '@id': `${SITE_URL}/#organization` } })),
        },
      },
      breadcrumbSchema(crumbs),
    ],
  })

// Preload the hero (LCP) image in the best format the browser supports.
export const links: Route.LinksFunction = () => [
  {
    rel: 'preload',
    as: 'image',
    type: 'image/avif',
    imageSrcSet: stock.about.picture.sources.avif,
    imageSizes: '(min-width: 1024px) 47rem, 100vw',
    fetchPriority: 'high',
  },
]

const NUMBER_WORDS: Record<number, string> = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six' }

// --- Content (facts from the client brief only) -------------------------------------------

const facts = [
  { value: String(site.foundingYear), label: 'Founded' },
  { value: String(services.length), label: 'Business services', count: true },
  { value: 'UK-wide', label: 'Businesses we support' },
  { value: site.hours.short.replace('Mon–Fri ', ''), label: 'Open Monday to Friday' },
]

const before = [
  'Separate suppliers for energy, water, payments and phones',
  'Contracts full of jargon, with fees that are hard to compare',
  'Renewal dates missed and expensive out-of-contract rates',
  'Call centres and scripts when something goes wrong',
]

const after = [
  'One friendly team for utilities, payments and connectivity',
  'Plain-English quotes, with every cost explained up front',
  'Contract end dates tracked, so you can review in good time',
  'A real person on the phone, by email or on WhatsApp',
]

const values: { icon: IconKey; title: string; text: string; promise: string[] }[] = [
  {
    icon: 'smile',
    title: 'Friendly',
    text: 'We talk like people, not salespeople — and we take the time to understand how your business really runs.',
    promise: ['Speak to a real member of our UK team', 'Help by phone, email or WhatsApp', 'No pressure, ever'],
  },
  {
    icon: 'shield',
    title: 'Trustworthy',
    text: 'We give you clear information, keep our promises and look after your data carefully.',
    promise: ['Recommendations based on your needs', 'Data handled under UK GDPR', 'Bills used only to prepare quotes'],
  },
  {
    icon: 'check',
    title: 'Honest',
    text: 'No hidden costs and no exaggerated claims. We explain every fee before you agree to anything.',
    promise: ['Every fee shown before you sign', 'No unrealistic savings promises', 'Free, no-obligation quotes'],
  },
]

const approach: { icon: IconKey; title: string; text: string }[] = [
  { icon: 'headset', title: 'We listen', text: 'We start with how your business works — your opening hours, your premises and what’s not working today.' },
  { icon: 'layers', title: 'We compare', text: 'We look at options from trusted suppliers across energy, payments and connectivity.' },
  { icon: 'file', title: 'We explain', text: 'You get a clear, tailored quote by email, with every rate, fee and contract term in plain English.' },
  { icon: 'calendar', title: 'We stay with you', text: 'After you switch, we’re still here — for questions, changes and reviewing your contracts at renewal.' },
]

const sectors = [
  'Indian restaurants',
  'Turkish restaurants',
  'Italian restaurants',
  'Chinese restaurants',
  'Takeaways',
  'Pizza & kebab shops',
  'Supermarkets',
  'Convenience stores',
  'Cafés',
  'Retail shops',
  'Offices',
  'Salons & local services',
]

// -------------------------------------------------------------------------------------------

/** Key facts in hairline-divided columns along the foot of the hero. */
function FactsRow() {
  return (
    <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
      {facts.map((f, i) => (
        <div
          key={f.label}
          className={`pt-6 ${i % 2 ? 'border-l border-line pl-5 sm:pl-8' : 'pr-5'} ${i > 1 ? 'mt-6 border-t border-line lg:mt-0 lg:border-t-0' : ''} lg:px-8 lg:first:pl-0 ${i > 0 ? 'lg:border-l lg:border-line' : ''}`}
        >
          <dt className="text-[0.8125rem] text-muted">{f.label}</dt>
          <dd
            data-count={'count' in f ? '' : undefined}
            className="mt-2 text-[1.75rem] leading-none font-[560] tracking-[-0.03em] text-heading tabular-nums sm:text-[2.25rem]"
          >
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export default function About() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        label="About Blue Skye International"
        title={
          <>
            The business utilities team <em>on your side</em>
          </>
        }
        intro="We help UK businesses take control of their utilities, payments and connectivity — with honest advice, clear pricing and one team to call."
        aside={
          <>
            <div className="overflow-hidden rounded-(--radius-card) ring-1 ring-white/10">
              <StockImage image={stock.about} aspect={4 / 3} sizes="(min-width: 1024px) 47rem, 100vw" priority className="enter-zoom" />
            </div>
            <div className="enter absolute bottom-4 left-4 max-w-[16rem] rounded-(--radius-card) bg-card p-5 text-heading shadow-(--shadow-lift) ring-1 ring-line [--enter:5] sm:-left-2 lg:-left-6">
              <p className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.02em]">“One team for everything your business runs on.”</p>
              <p className="mono-label mt-2">Our promise</p>
            </div>
          </>
        }
        footer={<FactsRow />}
      >
        <a href="#leadership" className="btn-primary">
          Meet our leadership <Arrow />
        </a>
        <a href={`tel:${site.phone.tel}`} className="btn-outline">
          <Icon name="phone" className="size-4" /> {site.phone.display}
        </a>
      </PageHero>

      {/* Mission */}
      <section aria-labelledby="mission-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <p className="eyebrow reveal">Our mission</p>
          <h2 id="mission-heading" className="statement reveal-blur mt-8 max-w-4xl">
            Help UK businesses spend less time on admin — and more time with their customers.{' '}
            <span className="text-muted">
              Blue Skye International was founded in {site.foundingYear} to make business services simpler for owners across the United Kingdom —
              especially the restaurants, takeaways and shops that keep our high streets busy.
            </span>
          </h2>
        </div>
      </section>

      {/* Story: before / after */}
      <section aria-labelledby="story-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="reveal-left lg:col-span-5">
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading" className="display-md mt-6">
              All your business solutions, <em>in one place</em>
            </h2>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-ink">
              <p>
                Business owners told us the same thing again and again: they were juggling too many suppliers, contracts and bills — and
                nobody had time to explain them properly.
              </p>
              <p className="text-muted">
                So we brought everything together. From gas, electricity and water to card machines, EPOS, phone lines and broadband, you get
                one friendly team and clear, tailored quotes to help you make the right choice.
              </p>
            </div>
          </div>
          <div className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7 lg:pl-6">
            <div className="reveal-scale card p-7 sm:p-8">
              <p className="mono-label">Without Blue Skye</p>
              <h3 className="mt-3 text-[1.375rem] font-semibold tracking-[-0.02em]">Too many suppliers</h3>
              <ul className="mt-6 space-y-3.5 text-[0.9375rem]">
                {before.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-muted">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-surface-2 text-muted">
                      <Icon name="close" className="size-3" strokeWidth={2.4} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal-scale card-grid card-glow relative isolate overflow-clip rounded-(--radius-card) bg-navy p-7 ring-1 ring-white/10 sm:p-8">
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(30rem_20rem_at_100%_0%,rgb(0_118_206/0.5),transparent_60%)]" />
              <p className="mono-label text-sky-200/85">With Blue Skye</p>
              <h3 className="mt-3 text-[1.375rem] font-semibold tracking-[-0.02em] text-white">One partner</h3>
              <ul className="mt-6 space-y-3.5 text-[0.9375rem]">
                {after.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-white/85">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sky-brand/20 text-sky-brand">
                      <Icon name="check" className="size-3" strokeWidth={2.6} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal-wipe img-zoom overflow-hidden rounded-(--radius-card) ring-1 ring-line sm:col-span-2">
              <StockImage image={stock.consultationWide} aspect={16 / 7} sizes="(min-width: 1024px) 50rem, 100vw" maxWidth={1080} />
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section aria-labelledby="what-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="what-heading"
            eyebrow="What we do"
            title={
              <>
                Everything your business runs on, <em>under one roof</em>
              </>
            }
            intro="Seven services, one point of contact — choose only the ones you need, and add more whenever you like."
            action={
              <Link to="/services" className="link-arrow">
                View all services <Arrow />
              </Link>
            }
          />
          <ul className="reveal-scale mt-14 grid gap-px overflow-clip rounded-(--radius-panel) bg-line ring-1 ring-line sm:grid-cols-2 lg:-mx-6 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug} className="bg-page">
                <Link to={servicePath(s.slug)} className="group flex h-full flex-col p-6 transition-colors hover:bg-surface sm:p-7">
                  <span className="grid size-10 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line transition-colors group-hover:bg-sky-brand group-hover:text-navy-900 group-hover:ring-sky-brand">
                    <Icon name={s.icon} className="icon-nudge size-4.5" />
                  </span>
                  <span className="mt-6 text-[1rem] font-semibold text-heading">{s.shortName}</span>
                  <span className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-muted">{s.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-muted transition-colors group-hover:text-heading">
                    Learn more <Icon name="arrow" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
            <li className="relative isolate flex flex-col justify-between overflow-clip bg-navy p-6 sm:p-7">
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(20rem_14rem_at_100%_0%,rgb(0_118_206/0.45),transparent_65%)]" />
              <p className="text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-white">Not sure where to start?</p>
              <Link to="/contact/book-an-appointment" className="mt-6 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-sky-200 hover:text-white">
                Book a free consultation <Icon name="arrow" className="size-3.5" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title={
              <>
                Friendly. Trustworthy. <em>Honest.</em>
              </>
            }
            intro="Three words that shape every conversation we have — and what each one means for you."
          />
          <ol className="mt-14 grid gap-3 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="reveal-scale card card-glow group lift flex flex-col p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line">
                    <Icon name={v.icon} className="icon-nudge size-4.5" />
                  </span>
                  <span className="mono-label" aria-hidden="true">
                    0.{i + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-[1.5rem] font-semibold tracking-[-0.025em]">{v.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{v.text}</p>
                <p className="mono-label mt-8 border-t border-line pt-6">What this means for you</p>
                <ul className="mt-4 space-y-2.5 text-[0.875rem]">
                  {v.promise.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-blue-brand" strokeWidth={2.2} />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How we work */}
      <section aria-labelledby="approach-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="approach-heading"
            eyebrow="How we work"
            title={
              <>
                Straightforward help, <em>from first call to renewal</em>
              </>
            }
          />
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
            {approach.map((a, i) => (
              <li key={a.title} className="reveal-scale group lg:px-6 lg:first:pl-0 lg:last:pr-0">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line">
                    <Icon name={a.icon} className="icon-nudge size-4.5" />
                  </span>
                  <span className="mono-label" aria-hidden="true">
                    0.{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-[1rem] font-semibold">{a.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" aria-labelledby="team-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="team-heading"
            eyebrow="Our leadership"
            title={
              <>
                The people <em>behind Blue Skye</em>
              </>
            }
            intro={`${site.name} is led by a ${NUMBER_WORDS[team.length] ?? team.length}-person leadership team, responsible for the service and standards you can expect from us.`}
          />
          <ul className="mt-14 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name} className="reveal-scale group">
                <div className="card-glow img-zoom relative aspect-[4/5] overflow-hidden rounded-(--radius-card) bg-card ring-1 ring-line">
                  {m.photo ? (
                    <LocalImage
                      picture={m.photo}
                      alt={`Portrait of ${m.name}, ${m.role} at Blue Skye International`}
                      sizes="(min-width: 1024px) 20rem, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-5 p-6" data-placeholder="client-content">
                      <span aria-hidden="true" className="grid size-24 place-items-center rounded-full bg-surface text-3xl font-semibold text-blue-brand ring-1 ring-line">
                        {m.name.replace(/[^A-Z]/g, '').slice(0, 2)}
                      </span>
                      <Placeholder>Photo to be supplied</Placeholder>
                    </div>
                  )}
                </div>
                <h3 className="mt-4 text-[1.0625rem] font-semibold">{m.name}</h3>
                <p className="mt-1 text-[0.875rem] text-muted">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who we work with + company information */}
      <section aria-labelledby="sectors-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="reveal-left">
            <p className="eyebrow">Who we work with</p>
            <h2 id="sectors-heading" className="display-md mt-6">
              Built for hospitality, <em>open to every business</em>
            </h2>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink">
              We specialise in food and retail — and we help businesses of every kind across the United Kingdom.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {sectors.map((s) => (
                <li key={s} className="reveal-scale rounded-full bg-surface px-3.5 py-1.5 text-[0.8125rem] font-medium text-heading ring-1 ring-line">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <aside aria-labelledby="company-heading" className="reveal-right">
            <div className="card p-7 sm:p-8">
              <h2 id="company-heading" className="text-[1.25rem] font-semibold tracking-[-0.02em]">
                Company information
              </h2>
              <dl className="mt-5 divide-y divide-line text-[0.875rem]">
                {(
                  [
                    ['Company', site.name],
                    ['Founded', String(site.foundingYear)],
                    ['Company number', site.companyNumber ?? null],
                    ['Registered address', addressLine || null],
                    ['Opening hours', site.hours.display],
                  ] as [string, string | null][]
                )
                  // Rows appear once the client supplies the detail in app/content/site.ts.
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 py-3.5">
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium text-heading">{value}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[9rem_1fr] gap-4 py-3.5">
                  <dt className="text-muted">Contact</dt>
                  <dd className="space-y-1 font-medium text-heading">
                    <a href={`tel:${site.phone.tel}`} className="block hover:text-blue-brand">
                      {site.phone.display}
                    </a>
                    <a href={`mailto:${site.email}`} className="block break-all hover:text-blue-brand">
                      {site.email}
                    </a>
                    <a href={whatsappUrl()} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:text-blue-brand">
                      <WhatsAppIcon className="size-4 text-whatsapp-bright" /> WhatsApp {site.whatsapp.display}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </dl>
              <Link to="/contact" className="link-arrow mt-6 text-[0.875rem]">
                All contact options <Icon name="arrow" className="size-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand title="Let’s talk about your business" image={stock.restaurants} />
    </>
  )
}
