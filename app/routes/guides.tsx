import { CtaBand, GuideCards, PageHero } from '../components/Sections'
import { GUIDE_SLUGS } from '../content/paths'
import { breadcrumbSchema, webPageSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import type { Route } from './+types/guides'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Guides', path: '/guides' },
]
const title = 'Business Utilities & Card Fee Guides (UK) | Blue Skye'
const description =
  'Plain-English guides for UK restaurants, takeaways and shops: card machine fees, business energy VAT, deemed rates and the landline switch-off.'

export const meta: Route.MetaFunction = () =>
  buildMeta({ title, description, path: '/guides', jsonLd: [webPageSchema('Guides', '/guides', description), breadcrumbSchema(crumbs)] })

export default function Guides() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={
          <>
            Guides to business utilities, <em>card fees and phone lines</em>
          </>
        }
        intro="Clear answers for restaurants, takeaways and shops, checked against official sources, with free calculators you can use on your own bills."
      />
      <section aria-label="All guides" className="py-20 sm:py-28">
        <div className="container-page">
          <GuideCards slugs={GUIDE_SLUGS} headingLevel="h2" />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
