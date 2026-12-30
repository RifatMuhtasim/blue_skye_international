import { data, Link } from 'react-router'
import { Icon } from '../components/Icon'
import { QuoteSection } from '../components/QuickQuote'
import { QuoteLabel } from '../components/QuoteLabel'
import { Arrow, FaqAccordion, GuideCards, PageHero, SectionHeading } from '../components/Sections'
import { getIndustry } from '../content/industries'
import { getIndustryLink, industryPath } from '../content/links'
import { getService, servicePath } from '../content/services'
import { site } from '../content/site'
import { breadcrumbSchema, faqSchema, webPageSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/industry'

// Runs at build time for each prerendered path (see react-router.config.ts).
export async function loader({ params }: Route.LoaderArgs) {
  const industry = getIndustry(params.slug)
  if (!industry) throw data('Page not found', { status: 404 })
  return { industry }
}

const crumbsFor = (slug: Parameters<typeof industryPath>[0]) => [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: getIndustryLink(slug).name, path: industryPath(slug) },
]

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return [{ title: 'Page not found | Blue Skye' }, { name: 'robots', content: 'noindex' }]
  const i = loaderData.industry
  const path = industryPath(i.slug)
  return buildMeta({
    title: i.seoTitle,
    description: i.seoDescription,
    path,
    jsonLd: [webPageSchema(i.h1, path, i.seoDescription), faqSchema(i.faqs), breadcrumbSchema(crumbsFor(i.slug))],
  })
}

const section = 'border-t border-line py-24 sm:py-28'

export default function IndustryPage({ loaderData }: Route.ComponentProps) {
  const { industry } = loaderData
  return (
    <>
      <PageHero crumbs={crumbsFor(industry.slug)} title={industry.h1} intro={industry.summary} image={industry.image}>
        <Link to="/contact/request-a-quote" className="btn-quote">
          <QuoteLabel />
          <Arrow />
        </Link>
        <a href={`tel:${site.phone.tel}`} className="btn-outline">
          <Icon name="phone" className="size-4" /> {site.phone.display}
        </a>
      </PageHero>

      <section aria-labelledby="needs-heading" className="py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading
            id="needs-heading"
            title={
              <>
                What {industry.noun} need <em>from each service</em>
              </>
            }
            intro={industry.intro[0]}
          />
          <p className="reveal mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-muted lg:ml-auto lg:w-1/2 lg:max-w-none lg:pl-8">{industry.intro[1]}</p>
          <ul className="mt-14 grid gap-px overflow-clip rounded-(--radius-panel) bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
            {industry.needs.map((n) => {
              const service = getService(n.service)!
              return (
                <li key={n.service} className="reveal-scale group flex flex-col bg-page p-6 sm:p-8">
                  <span className="grid size-10 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line">
                    <Icon name={service.icon} className="icon-nudge size-4.5" />
                  </span>
                  <h3 className="mt-6 text-[1.0625rem] font-semibold">{n.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{n.text}</p>
                  <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink">
                    <strong className="font-semibold text-heading">Ask:</strong> {n.ask}
                  </p>
                  <Link to={servicePath(n.service)} className="link-arrow mt-5 self-start text-[0.875rem]">
                    {service.shortName} <Arrow className="size-3.5" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="day-heading" className={section}>
        <div className="container-page">
          <SectionHeading id="day-heading" title={industry.dayTitle} />
          <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {industry.day.map((d) => (
              <li key={d.title} className="reveal border-t border-line pt-6">
                <h3 className="text-[1.0625rem] font-semibold">{d.title}</h3>
                <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="industry-faq-heading" className={section}>
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <h2 id="industry-faq-heading" className="display-md reveal-blur">
            Questions from <em>{industry.noun}</em>
          </h2>
          <FaqAccordion faqs={industry.faqs} />
        </div>
      </section>

      <section aria-labelledby="industry-guides-heading" className={section}>
        <div className="container-page">
          <SectionHeading id="industry-guides-heading" title={`Useful guides for ${industry.noun}`} />
          <div className="mt-14">
            <GuideCards slugs={industry.guides} />
          </div>
        </div>
      </section>

      <QuoteSection
        headingId="industry-quote-heading"
        title={
          <>
            Get a quote for <em>your business</em>
          </>
        }
        intro="Tell us what you need help with first. We’ll email you a clear, tailored quote, with every fee explained."
      />
    </>
  )
}
