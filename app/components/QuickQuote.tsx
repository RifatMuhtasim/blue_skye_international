import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { site, whatsappUrl } from '../content/site'
import { ServiceSelect } from './forms/ServiceSelect'
import { GridBackdrop } from './GridBackdrop'
import { Icon, WhatsAppIcon, type IconKey } from './Icon'

const fieldBox =
  'relative flex min-h-[4.25rem] cursor-pointer flex-col justify-center rounded-xl bg-card px-4 py-2.5 ring-1 ring-line-strong/80 transition-shadow focus-within:ring-2 focus-within:ring-sky-brand hover:ring-sky-brand/60'

function FieldLabel({ id, icon, children }: { id?: string; icon: IconKey; children: ReactNode }) {
  return (
    <span id={id} className="flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-muted uppercase">
      <Icon name={icon} className="size-3.5 text-blue-brand" />
      {children}
    </span>
  )
}

/** A labelled field box for a text input: small label + icon on top, control underneath. */
function Field({ htmlFor, label, icon, children }: { htmlFor: string; label: string; icon: IconKey; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className={fieldBox}>
      <FieldLabel icon={icon}>{label}</FieldLabel>
      {children}
    </label>
  )
}

/**
 * Two-field quote starter in a card. Submits with GET to the full Request a Quote form,
 * which pre-fills the chosen service and postcode. Works without JavaScript.
 */
export function QuickQuote({ service, idPrefix = 'qq', title = 'Start your free quote' }: { service?: string; idPrefix?: string; title?: string }) {
  const control = 'mt-0.5 block w-full bg-transparent text-base font-semibold text-heading placeholder:font-normal placeholder:text-muted/80 focus:outline-none'
  const titleId = `${idPrefix}-title`
  return (
    <form
      action="/contact/request-a-quote"
      method="get"
      aria-labelledby={titleId}
      className="rounded-2xl bg-card p-5 text-ink shadow-(--shadow-lift) ring-1 ring-white/10 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p id={titleId} className="text-[1.25rem] font-semibold tracking-[-0.02em] text-heading">
            {title}
          </p>
          <p className="mt-1.5 text-sm text-muted">Two quick details — we’ll do the rest.</p>
        </div>
        <span className="shrink-0 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-blue-brand ring-1 ring-sky-brand/30">Free</span>
      </div>

      <div className="mt-7 space-y-3">
        {/* A div, not a label: the custom dropdown holds its own button and option list. */}
        <div className={fieldBox}>
          <FieldLabel id={`${idPrefix}-service-label`} icon="layers">
            Service
          </FieldLabel>
          <ServiceSelect id={`${idPrefix}-service`} labelId={`${idPrefix}-service-label`} defaultValue={service} className={control} />
        </div>
        <Field htmlFor={`${idPrefix}-postcode`} label="Business postcode" icon="pin">
          <input
            id={`${idPrefix}-postcode`}
            name="postcode"
            autoComplete="postal-code"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={8}
            placeholder="e.g. E1 6AN"
            className={`${control} uppercase placeholder:normal-case`}
          />
        </Field>
      </div>

      <button type="submit" className="btn-primary btn-lg mt-5 w-full">
        Continue to your quote <Icon name="arrow" data-arrow className="size-4" />
      </button>

      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm text-muted">
        {['No obligation', 'Every fee explained', 'Reply by email'].map((r) => (
          <li key={r} className="flex items-center gap-1.5">
            <Icon name="check" className="size-4 shrink-0 text-blue-brand" strokeWidth={2.4} />
            {r}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        We only use your details to prepare your quote. See our{' '}
        <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-heading">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  )
}

const nextSteps = ['Tell us two quick details', 'We compare trusted suppliers', 'Your tailored quote arrives by email']

const pill =
  'inline-flex min-h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-[0.875rem] font-medium text-white ring-1 ring-white/15 transition-colors hover:bg-white/15 hover:ring-white/25'

/**
 * Closing "get a quote" section shared by service pages and the Services page:
 * what happens next and contact options on the left, the quote card on the right.
 */
export function QuoteSection({
  id,
  headingId,
  title,
  intro,
  service,
  formTitle,
}: {
  id?: string
  headingId: string
  title: ReactNode
  intro: string
  service?: string
  formTitle?: string
}) {
  return (
    <section id={id} aria-labelledby={headingId} className="-scroll-mt-12 py-20 sm:py-24">
      <div className="container-page">
        <div className="relative isolate grid gap-10 overflow-clip rounded-(--radius-panel) bg-navy ring-1 ring-white/10 px-5 py-10 text-white sm:px-12 sm:py-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0 lg:px-16">
          <div aria-hidden="true" className="glow-drift absolute inset-0 -z-10 bg-[radial-gradient(55rem_30rem_at_0%_0%,rgb(0_118_206/0.5),transparent_60%)]" />
          <div aria-hidden="true" className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-sky-brand/15 blur-3xl" />
          <GridBackdrop variant="panel" />

          {/* Heading — first on every screen size */}
          <div className="reveal lg:col-span-6 lg:row-start-1">
            <p className="eyebrow-light">Free, no-obligation quote</p>
            <h2 id={headingId} className="display-md mt-5 text-white">
              {title}
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{intro}</p>
          </div>

          {/* Form — straight after the heading on phones, beside it on desktop */}
          <div className="reveal lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center lg:pl-4">
            <div className="mx-auto max-w-md lg:mr-0">
              <QuickQuote service={service} idPrefix={`${headingId}-qq`} title={formTitle} />
            </div>
          </div>

          {/* What happens next + other ways to get in touch */}
          <div className="lg:col-span-6 lg:row-start-2 lg:pt-9">
            <ol className="space-y-4" aria-label="What happens next">
              {nextSteps.map((s, i) => (
                <li key={s} className="reveal flex items-center gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-semibold text-sky-brand ring-1 ring-white/15">
                    {i + 1}
                  </span>
                  <span className="text-white/90">{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="text-sm text-white/65">Prefer to talk? We’re here {site.hours.display}.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={`tel:${site.phone.tel}`} className={pill}>
                  <Icon name="phone" className="size-4" /> {site.phone.display}
                </a>
                <a href={whatsappUrl()} target="_blank" rel="noopener" className={pill}>
                  <WhatsAppIcon className="size-4" /> WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
                <Link to="/contact/book-an-appointment" className={pill}>
                  <Icon name="calendar" className="size-4" /> Book a call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
