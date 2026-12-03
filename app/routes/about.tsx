import { Link } from 'react-router'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Icon, WhatsAppIcon, type IconKey } from '../components/Icon'
import { LocalImage, StockImage } from '../components/Images'
import { Placeholder } from '../components/Placeholder'
import { Arrow, CtaBand, SectionHeading } from '../components/Sections'
import { servicePath, services } from '../content/services'
import { SITE_URL, site, whatsappUrl } from '../content/site'
import { stock, stockUrl } from '../content/stockImages'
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
    title: 'About Blue Skye International | UK Business Solutions',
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

const HERO_ASPECT = 4 / 3

export const links: Route.LinksFunction = () => [
  {
    rel: 'preload',
    as: 'image',
    type: 'image/avif',
    imageSrcSet: [480, 768, 1080].map((w) => `${stockUrl(stock.about.id, w, 'avif', HERO_ASPECT)} ${w}w`).join(', '),
    imageSizes: '(min-width: 1024px) 38rem, 100vw',
    fetchPriority: 'high',
  },
]

const NUMBER_WORDS: Record<number, string> = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six' }

// --- Content (facts from the client brief only) -------------------------------------------

const facts = [
  { value: String(site.foundingYear), label: 'Founded' },
  { value: String(services.length), label: 'Business services' },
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

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80rem_40rem_at_100%_0%,rgb(31_94_168/0.45),transparent_60%)]" />
        <div className="container-page grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <Breadcrumbs crumbs={crumbs} tone="dark" />
            <p className="eyebrow-light mt-10">About Blue Skye International</p>
            <h1 className="display-lg mt-5 text-white">
              A friendly team <em className="text-sky-brand">on your side</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              We help UK businesses take control of their utilities, payments and connectivity — with honest advice, clear pricing and
              one team to call.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#leadership" className="btn-light">
                Meet our leadership <Arrow />
              </a>
              <a href={`tel:${site.phone.tel}`} className="btn-outline-light">
                <Icon name="phone" className="size-4" /> {site.phone.display}
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-6 lg:pl-6">
            <div className="overflow-hidden rounded-(--radius-card) ring-1 ring-white/10">
              <StockImage image={stock.about} aspect={HERO_ASPECT} sizes="(min-width: 1024px) 38rem, 100vw" priority maxWidth={1080} quality={60} />
            </div>
            <div className="absolute bottom-4 left-4 max-w-[16rem] rounded-(--radius-card) bg-card p-5 text-heading shadow-(--shadow-lift) sm:-left-2 lg:-left-6">
              <p className="font-display text-2xl leading-tight">“One team for everything your business runs on.”</p>
              <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Our promise</p>
            </div>
          </div>
        </div>

        {/* Key facts */}
        <div className="container-page">
          <dl className="grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`py-6 sm:py-8 ${i % 2 ? 'border-l border-white/10 pl-5 sm:pl-8' : 'pr-5'} ${i > 1 ? 'border-t border-white/10 lg:border-t-0' : ''} lg:px-8 lg:first:pl-0 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}
              >
                <dt className="text-sm text-white/65">{f.label}</dt>
                <dd className="mt-1 font-display text-4xl leading-none text-white sm:text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow">Our mission</p>
            <h2 id="mission-heading" className="mt-8 font-display text-[2.1rem] leading-[1.15] sm:text-5xl lg:text-[3.4rem]">
              Help UK businesses spend <em className="text-blue-brand">less time on admin</em> — and more time with their customers.
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted">
              Blue Skye International was founded in {site.foundingYear} to make business services simpler for owners across the United
              Kingdom — especially the restaurants, takeaways and shops that keep our high streets busy.
            </p>
          </div>
        </div>
      </section>

      {/* Story: before / after */}
      <section aria-labelledby="story-heading" className="bg-section py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading" className="display-md mt-5">
              All your business solutions, <em className="text-blue-brand">in one place</em>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Business owners told us the same thing again and again: they were juggling too many suppliers, contracts and bills — and
                nobody had time to explain them properly.
              </p>
              <p>
                So we brought everything together. From gas, electricity and water to card machines, EPOS, phone lines and broadband, you
                get one friendly team and clear, tailored quotes to help you make the right choice.
              </p>
            </div>
          </div>
          <div className="grid content-start gap-5 sm:grid-cols-2 lg:col-span-7 lg:pl-6">
            <div className="reveal rounded-(--radius-card) bg-card p-8 ring-1 ring-line sm:p-10">
              <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">Without Blue Skye</p>
              <h3 className="mt-3 font-display text-3xl font-normal">Too many suppliers</h3>
              <ul className="mt-6 space-y-4 text-[0.95rem]">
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
            <div className="reveal relative isolate overflow-hidden rounded-(--radius-card) bg-navy p-8 text-white sm:p-10">
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(30rem_20rem_at_100%_0%,rgb(31_94_168/0.55),transparent_60%)]" />
              <p className="text-xs font-semibold tracking-[0.18em] text-sky-200 uppercase">With Blue Skye</p>
              <h3 className="mt-3 font-display text-3xl font-normal text-white">One partner</h3>
              <ul className="mt-6 space-y-4 text-[0.95rem]">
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
            <div className="overflow-hidden rounded-(--radius-card) sm:col-span-2">
              <StockImage image={stock.consultationWide} aspect={16 / 7} sizes="(min-width: 1024px) 44rem, 100vw" maxWidth={1080} />
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section aria-labelledby="what-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="what-heading"
            eyebrow="What we do"
            title={
              <>
                Everything your business runs on, <em className="text-blue-brand">under one roof</em>
              </>
            }
            intro="Seven services, one point of contact — choose only the ones you need, and add more whenever you like."
            action={
              <Link to="/services" className="link inline-flex items-center gap-2">
                View all services <Arrow />
              </Link>
            }
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-(--radius-card) bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug} className="bg-card">
                <Link to={servicePath(s.slug)} className="group flex h-full flex-col p-7 transition-colors hover:bg-surface">
                  <span className="grid size-11 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line transition-colors group-hover:bg-navy group-hover:text-white group-hover:ring-heading">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="mt-6 text-lg font-semibold text-heading">{s.shortName}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-heading group-hover:text-blue-brand">
                    Learn more <Icon name="arrow" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
            <li className="flex flex-col justify-between bg-navy p-7 text-white">
              <p className="font-display text-3xl leading-tight">Not sure where to start?</p>
              <Link to="/contact/book-an-appointment" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-200 hover:text-white">
                Book a free consultation <Icon name="arrow" className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="bg-section py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title={
              <>
                Friendly. Trustworthy. <em className="text-blue-brand">Honest.</em>
              </>
            }
            intro="Three words that shape every conversation we have — and what each one means for you."
          />
          <ol className="mt-16 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="reveal flex flex-col rounded-(--radius-card) bg-card p-8 ring-1 ring-line sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                    <Icon name={v.icon} className="size-5" />
                  </span>
                  <span className="font-display text-4xl text-blue-brand/30 italic" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-4xl font-normal">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
                <p className="mt-8 border-t border-line pt-6 text-xs font-semibold tracking-[0.16em] text-muted uppercase">What this means for you</p>
                <ul className="mt-4 space-y-2.5 text-sm">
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
      <section aria-labelledby="approach-heading" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_0%_100%,rgb(31_94_168/0.4),transparent_60%)]" />
        <div className="container-page">
          <SectionHeading
            id="approach-heading"
            tone="dark"
            eyebrow="How we work"
            title={
              <>
                Straightforward help, <em className="text-sky-brand">from first call to renewal</em>
              </>
            }
          />
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {approach.map((a, i) => (
              <li key={a.title} className="reveal border-t border-white/15 pt-8">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-white/5 text-sky-brand ring-1 ring-white/15">
                    <Icon name={a.icon} className="size-5" />
                  </span>
                  <span className="font-display text-2xl text-white/40 italic" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" aria-labelledby="team-heading" className="scroll-mt-28 py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="team-heading"
            eyebrow="Our leadership"
            title={
              <>
                The people <em className="text-blue-brand">behind Blue Skye</em>
              </>
            }
            intro={`${site.name} is led by a ${NUMBER_WORDS[team.length] ?? team.length}-person leadership team, responsible for the service and standards you can expect from us.`}
          />
          <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <li key={m.name} className="reveal group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-(--radius-card) bg-gradient-to-b from-surface to-section ring-1 ring-line">
                  {m.photo ? (
                    <LocalImage
                      picture={m.photo}
                      alt={`Portrait of ${m.name}, ${m.role} at Blue Skye International`}
                      sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-5 p-6" data-placeholder="client-content">
                      <span aria-hidden="true" className="grid size-28 place-items-center rounded-full bg-card font-display text-5xl text-blue-brand ring-1 ring-line">
                        {m.name.replace(/[^A-Z]/g, '').slice(0, 2)}
                      </span>
                      <Placeholder>Photo to be supplied</Placeholder>
                    </div>
                  )}
                  {m.photo && <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/25 to-transparent" />}
                </div>
                <div className="mt-5 border-l-2 border-blue-brand pl-4">
                  <h3 className="font-display text-[1.75rem] leading-tight font-normal">{m.name}</h3>
                  <p className="mt-1 text-sm font-medium text-muted">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who we work with + company information */}
      <section aria-labelledby="sectors-heading" className="border-t border-line py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Who we work with</p>
            <h2 id="sectors-heading" className="display-md mt-5">
              Built for hospitality, <em className="text-blue-brand">open to every business</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              We specialise in food and retail — and we help businesses of every kind across the United Kingdom.
            </p>
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {sectors.map((s) => (
                <li key={s} className="rounded-full bg-surface px-4 py-2 text-sm font-medium text-heading ring-1 ring-line">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <aside aria-labelledby="company-heading" className="lg:col-span-5">
            <div className="rounded-(--radius-card) bg-surface p-8 sm:p-10">
              <h2 id="company-heading" className="font-display text-3xl">
                Company information
              </h2>
              <dl className="mt-6 divide-y divide-line text-sm">
                {(
                  [
                    ['Company', site.name],
                    ['Founded', String(site.foundingYear)],
                    ['Company number', site.companyNumber ?? null],
                    ['Registered address', null],
                    ['Opening hours', site.hours.display],
                  ] as [string, string | null][]
                ).map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 py-3.5">
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium text-heading">{value ?? <Placeholder>To be supplied</Placeholder>}</dd>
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
                      <WhatsAppIcon className="size-4 text-whatsapp" /> WhatsApp {site.whatsapp.display}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </dl>
              <Link to="/contact" className="link mt-6 inline-flex items-center gap-2 text-sm">
                All contact options <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand title="Let’s talk about your business" image={stock.restaurants} />
    </>
  )
}
