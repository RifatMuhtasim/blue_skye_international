import { useMemo } from 'react'
import { QuoteForm } from '../components/forms/QuoteForm'
import { Icon } from '../components/Icon'
import { CheckList, PageHero } from '../components/Sections'
import { planLabel } from '../content/cardMachines'
import { getService } from '../content/services'
import { site, whatsappUrl } from '../content/site'
import { breadcrumbSchema } from '../lib/schema'
import { buildMeta } from '../lib/seo'
import { useClientValue } from '../lib/useClientValue'
import type { Route } from './+types/quote'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact us', path: '/contact' },
  { name: 'Request a quote', path: '/contact/request-a-quote' },
]

export const meta: Route.MetaFunction = () =>
  buildMeta({
    title: 'Request a Free Business Quote | Blue Skye International',
    description:
      'Request a free, no-obligation quote for business energy, card machines, broadband, EPOS and more. Tell us about your business — we’ll email you.',
    path: '/contact/request-a-quote',
    jsonLd: [breadcrumbSchema(crumbs)],
  })

export default function Quote() {
  // Read ?service=, ?postcode= and ?plan= on the client only, so the prerendered HTML and first client render match.
  const search = useClientValue(() => window.location.search, '')
  const prefill = useMemo(() => {
    const params = new URLSearchParams(search)
    return {
      service: getService(params.get('service') ?? undefined)?.slug,
      postcode: params.get('postcode')?.trim().toUpperCase().slice(0, 10) || undefined,
      plan: planLabel(params.get('plan')),
    }
  }, [search])

  return (
    <>
      <PageHero
        title={<>Request a <em className="text-sky-brand">free business quote</em></>}
        intro="Get a tailored quote for business energy, card machines, EPOS, broadband and more. It only takes a couple of minutes."
        crumbs={crumbs}
      />
      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="enter card p-6 [--enter:3] sm:p-8">
            {/* key forces the checkbox defaults to update when ?service= changes after hydration */}
            <QuoteForm key={`${prefill.service}-${prefill.postcode}-${prefill.plan}`} preselected={prefill.service} postcode={prefill.postcode} plan={prefill.plan} />
          </div>
          <aside aria-labelledby="next-heading" className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="reveal-scale card p-7">
              <h2 id="next-heading" className="text-[1.25rem] tracking-[-0.02em]">
                What happens next?
              </h2>
              <ol className="mt-5 space-y-4">
                {[
                  'We review your details and any bill you upload.',
                  'We compare options from trusted suppliers.',
                  'We email you a clear, tailored quote.',
                ].map((s, i) => (
                  <li key={s} className="reveal flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-brand/15 text-sm font-semibold text-sky-brand ring-1 ring-sky-brand/30">{i + 1}</span>
                    <span className="pt-1 leading-relaxed">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="reveal-scale card p-7">
              <h2 className="text-[1.25rem] tracking-[-0.02em]">Our promise</h2>
              <CheckList className="mt-5" items={['Free and no obligation', 'No hidden costs', 'Your data kept secure']} />
            </div>
            <div className="reveal-scale card-grid rounded-(--radius-card) bg-navy p-7 text-white ring-1 ring-white/10">
              <h2 className="text-[1.25rem] tracking-[-0.02em] text-white">Rather talk?</h2>
              <p className="mt-2 text-white/85">{site.hours.display}</p>
              <div className="mt-5 flex flex-col gap-3">
                <a href={`tel:${site.phone.tel}`} className="btn-light">
                  <Icon name="phone" className="size-5" /> {site.phone.display}
                </a>
                <a href={whatsappUrl()} target="_blank" rel="noopener" className="btn-outline-light">
                  WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
