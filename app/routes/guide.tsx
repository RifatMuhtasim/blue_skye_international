import { data, Link } from 'react-router'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { CardFeeCalculator, VatChecker } from '../components/GuideTools'
import { QuoteSection } from '../components/QuickQuote'
import { GuideBlock } from '../components/RichText'
import { Arrow, FaqAccordion, GuideCards, SectionHeading } from '../components/Sections'
import { getGuide } from '../content/guides'
import { getGuideLink, guideLinks, guidePath } from '../content/links'
import { getService, servicePath } from '../content/services'
import { site } from '../content/site'
import { articleSchema, breadcrumbSchema, faqSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/guide'

// Runs at build time for each prerendered path, so the guide text stays out of the browser bundle.
export async function loader({ params }: Route.LoaderArgs) {
  const guide = getGuide(params.slug)
  if (!guide) throw data('Guide not found', { status: 404 })
  return { guide }
}

const crumbsFor = (slug: Parameters<typeof guidePath>[0]) => [
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
  { name: getGuideLink(slug).name, path: guidePath(slug) },
]

export const meta: Route.MetaFunction = ({ loaderData }) => {
  if (!loaderData) return [{ title: 'Guide not found | Blue Skye' }, { name: 'robots', content: 'noindex' }]
  const g = loaderData.guide
  const path = guidePath(g.slug)
  return buildMeta({
    title: g.seoTitle,
    description: g.seoDescription,
    path,
    type: 'article',
    jsonLd: [
      articleSchema({ headline: g.h1, description: g.seoDescription, path, published: g.published, updated: g.updated }),
      faqSchema(g.faqs),
      breadcrumbSchema(crumbsFor(g.slug)),
    ],
  })
}

const longDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function GuidePage({ loaderData }: Route.ComponentProps) {
  const { guide } = loaderData
  const link = getGuideLink(guide.slug)
  const services = link.services.map((s) => getService(s)!)
  // Guides that share a service come first.
  const others = guideLinks.filter((g) => g.slug !== guide.slug)
  const shares = (g: (typeof others)[number]) => g.services.some((s) => link.services.includes(s))
  const related = [...others.filter(shares), ...others.filter((g) => !shares(g))].slice(0, 3).map((g) => g.slug)

  return (
    <>
      <article className="container-page pt-14 pb-20 sm:pt-20">
        <header className="max-w-3xl">
          <Breadcrumbs crumbs={crumbsFor(guide.slug)} />
          <h1 className="display-lg mt-8">{guide.h1}</h1>
          <p className="mt-6 text-[0.875rem] text-muted">
            By {site.name} · Last checked <time dateTime={guide.updated}>{longDate(guide.updated)}</time>
          </p>
        </header>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-(--radius-panel) bg-navy p-6 ring-1 ring-white/10 sm:p-8">
              <p className="text-[0.875rem] font-medium text-sky-200">The short answer</p>
              <p className="mt-3 text-[1.125rem] leading-relaxed text-heading">{guide.answer}</p>
            </div>

            {guide.tool === 'vat' && <VatChecker />}
            {guide.tool === 'card-fees' && <CardFeeCalculator />}

            {guide.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="-scroll-mt-6 pt-14">
                <h2 id={`${s.id}-heading`} className="text-[1.625rem] leading-tight font-semibold tracking-[-0.025em] sm:text-[1.875rem]">
                  {s.heading}
                </h2>
                {s.body.map((b, i) => (
                  <GuideBlock key={i} block={b} />
                ))}
              </section>
            ))}

            <section id="faqs" aria-labelledby="guide-faq-heading" className="-scroll-mt-6 pt-14">
              <h2 id="guide-faq-heading" className="mb-6 text-[1.625rem] leading-tight font-semibold tracking-[-0.025em] sm:text-[1.875rem]">
                Common questions
              </h2>
              <FaqAccordion faqs={guide.faqs} />
            </section>

            <section aria-labelledby="sources-heading" className="pt-14">
              <h2 id="sources-heading" className="text-[1.0625rem] font-semibold">
                Sources
              </h2>
              <ul className="mt-3 space-y-2 text-[0.9375rem]">
                {guide.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} className="link">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.875rem] leading-relaxed text-muted">
                This guide is general information, not legal, tax or financial advice. Rules and rates change, so check the sources before you decide.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-10 lg:sticky lg:top-28">
              <nav aria-label="In this guide" className="hidden border-l border-line pl-6 lg:block">
                <p className="text-[0.875rem] font-medium text-heading">In this guide</p>
                <ul className="mt-3 space-y-2.5 text-[0.9375rem]">
                  {[...guide.sections.map((s) => ({ id: s.id, heading: s.heading })), { id: 'faqs', heading: 'Common questions' }].map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="text-muted transition-colors hover:text-heading">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="lg:pl-6">
                <p className="text-[0.875rem] font-medium text-heading">How we can help</p>
                <ul className="mt-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={servicePath(s.slug)} className="link-arrow py-2.5 text-[0.9375rem]">
                        {s.shortName} <Arrow className="size-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <QuoteSection
        headingId="guide-quote-heading"
        title={
          <>
            Want us to <em>check it for you?</em>
          </>
        }
        intro="Tell us about your business and we’ll email you a clear, tailored quote, with every fee explained."
        service={guide.quoteService}
      />

      <section aria-labelledby="more-guides-heading" className="border-t border-line py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading
            id="more-guides-heading"
            title="More guides"
            action={
              <Link to="/guides" className="link-arrow">
                See all guides <Arrow />
              </Link>
            }
          />
          <div className="mt-14">
            <GuideCards slugs={related} />
          </div>
        </div>
      </section>
    </>
  )
}
