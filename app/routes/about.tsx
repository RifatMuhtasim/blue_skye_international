import { Link } from 'react-router'
import { Icon, type IconKey } from '../components/Icon'
import { StockImage } from '../components/Images'
import { CtaBand, PageHero, SectionHeading, TeamGrid } from '../components/Sections'
import { site } from '../content/site'
import { stock } from '../content/stockImages'
import { team } from '../content/team'
import { breadcrumbSchema, organizationSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/about'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About us', path: '/about' },
]

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'About Blue Skye International | UK Business Solutions',
    description:
      'Meet Blue Skye International: a friendly UK team helping restaurants, takeaways and shops with utilities, payments and broadband, all in one place.',
    path: '/about',
    jsonLd: [
      {
        ...organizationSchema(),
        employee: team.map((m) => ({ '@type': 'Person', name: m.name, jobTitle: m.role })),
      },
      breadcrumbSchema(crumbs),
    ],
  })

const values: { icon: IconKey; title: string; text: string }[] = [
  {
    icon: 'smile',
    title: 'Friendly',
    text: 'We talk like people, not salespeople. You’ll always reach a real member of our team by phone, email or WhatsApp.',
  },
  {
    icon: 'shield',
    title: 'Trustworthy',
    text: 'We give you clear information, keep our promises and look after your data carefully.',
  },
  {
    icon: 'check',
    title: 'Honest',
    text: 'No hidden costs and no exaggerated claims. We explain every fee in plain English before you agree to anything.',
  },
]

export default function About() {
  return (
    <>
      <PageHero
        title={<>A friendly team <em className="text-sky-brand">on your side</em></>}
        intro="Blue Skye International was founded in 2026 to make business services simpler for UK business owners — especially the restaurants, takeaways and shops that keep our high streets busy."
        crumbs={crumbs}
        image={stock.about}
      />

      <section aria-labelledby="story-heading" className="py-24 sm:py-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading" className="display-md mt-5">
              All your business solutions, <em className="text-blue-brand">in one place</em>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Business owners told us the same thing again and again: they were juggling too many suppliers, contracts
                and bills, and nobody had time to explain them properly.
              </p>
              <p>
                So we brought everything together. From gas, electricity and water to card machines, EPOS, phone lines
                and broadband, {site.name} gives you one friendly team to talk to — and clear, tailored quotes so you can
                make the right choice for your business.
              </p>
              <p>
                Our mission is simple: help UK businesses spend less time on admin and more time with their customers.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className="btn-primary">
                Explore our services
              </Link>
              <Link to="/contact" className="btn-outline">
                Get in touch
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-(--radius-card)">
            <StockImage image={stock.consultation} aspect={4 / 3} sizes="(min-width: 1024px) 40rem, 100vw" maxWidth={1080} />
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="bg-surface py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title={
              <>
                Friendly. Trustworthy. <em className="text-blue-brand">Honest.</em>
              </>
            }
          />
          <ul className="mt-16 grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="card p-8 sm:p-10">
                <span className="grid size-12 place-items-center rounded-full bg-surface text-blue-brand ring-1 ring-line">
                  <Icon name={v.icon} className="size-5" />
                </span>
                <h3 className="mt-8 font-display text-3xl font-normal">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            id="team-heading"
            eyebrow="Our leadership"
            title={<>Meet the <em className="text-blue-brand">team</em></>}
            intro="The people behind Blue Skye International."
          />
          <TeamGrid team={team} />
        </div>
      </section>

      <CtaBand title="Let’s talk about your business" image={stock.restaurants} />
    </>
  )
}
