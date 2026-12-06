import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import {
  eposGroups,
  formatGBP,
  onlineOffers,
  RATES_FOOTNOTE,
  RATES_UPDATED,
  steppedTotal,
  terminals,
  type Fee,
  type Offer,
  type Terminal,
} from '../content/cardMachines'
import { DeviceArt, type DeviceArtVariant } from './DeviceArt'
import { CATALOGUE_EVENT, machineAnchor, type CatalogueTab, type CatalogueTarget } from '../lib/catalogue'
import { Icon } from './Icon'

export type { CatalogueTab }


const TAB_LABELS: Record<CatalogueTab, { long: string; short: string; count: number }> = {
  terminals: { long: 'Card terminals', short: 'Terminals', count: terminals.length },
  epos: { long: 'Smart POS & EPOS', short: 'EPOS', count: eposGroups.reduce((n, g) => n + g.offers.length, 0) },
  online: { long: 'Online payments', short: 'Online', count: onlineOffers.length },
}

// Stable default so effects that depend on `tabs` don't re-run every render.
const ALL_TABS: CatalogueTab[] = ['terminals', 'epos', 'online']

const quoteHref = (service: string, plan: string) => `/contact/request-a-quote?service=${service}&plan=${plan}`

// ---------------------------------------------------------------------------
// Building blocks

function Price({ amount, suffix = '/month', note, from = false }: { amount: number; suffix?: string; note?: string; from?: boolean }) {
  return (
    <div>
      {from && <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">From</p>}
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-[2.75rem] leading-none font-[560] tracking-[-0.035em] text-heading">{formatGBP(amount)}</span>
        <span className="text-sm font-medium text-muted">{suffix}</span>
      </p>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
    </div>
  )
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-brand/10 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.08em] text-sky-200 uppercase ring-1 ring-sky-brand/30">
      <Icon name="sparkle" className="size-3 text-sky-brand" strokeWidth={2.2} />
      {children}
    </span>
  )
}

function Chip({ children, icon }: { children: ReactNode; icon?: 'calendar' | 'clock' }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-heading ring-1 ring-line">
      {icon && <Icon name={icon} className="size-3.5 text-blue-brand" />}
      {children}
    </span>
  )
}

/** Debit and credit rates as two prominent figures. */
function KeyRates({ fees }: { fees: Fee[] }) {
  const debit = fees.find((f) => f.label === 'Debit card')?.value
  const credit = fees.find((f) => f.label === 'Credit card')?.value
  if (!debit && !credit) {
    return (
      <p className="rounded-xl bg-surface px-4 py-3.5 text-sm text-muted ring-1 ring-line">
        <span className="font-semibold text-heading">Card rates</span> confirmed in your tailored quote
      </p>
    )
  }
  return (
    <dl className="grid grid-cols-2 gap-2">
      {[
        ['Debit cards', debit],
        ['Credit cards', credit],
      ].map(([label, value]) => (
        <div key={label} className="rounded-xl bg-surface px-4 py-3.5 ring-1 ring-line">
          <dt className="text-xs font-medium text-muted">{label}</dt>
          <dd className="mt-1.5 text-[1.625rem] leading-none font-[560] tracking-[-0.03em] text-heading">{value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  )
}

const FeeRows = ({ fees }: { fees: Fee[] }) => (
  <>
    {fees.map((f) => (
      <tr key={f.label} className="border-b border-line last:border-0">
        <th scope="row" className="py-2.5 pr-4 text-left font-normal text-muted">
          {f.label}
        </th>
        <td className="py-2.5 text-right font-semibold text-heading tabular-nums">{f.value}</td>
      </tr>
    ))}
  </>
)

/** Fees other than card rates: the first few are visible, the rest sit under "Show all fees". */
function OtherFees({ fees, caption }: { fees: Fee[]; caption: string }) {
  const rest = fees.filter((f) => f.label !== 'Debit card' && f.label !== 'Credit card')
  if (!rest.length) return null
  // Collapse only when it hides at least two rows.
  const visible = rest.length <= 4 ? rest.length : 3
  const shown = rest.slice(0, visible)
  const hidden = rest.slice(visible)
  return (
    <div>
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <tbody>
          <FeeRows fees={shown} />
        </tbody>
      </table>
      {hidden.length > 0 && (
        <details className="group border-t border-line [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-blue-brand">
            <span className="group-open:hidden">Show all fees ({rest.length})</span>
            <span className="hidden group-open:inline">Show fewer fees</span>
            <Icon name="chevron" className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <table className="w-full text-sm">
            <caption className="sr-only">{caption} (continued)</caption>
            <tbody>
              <FeeRows fees={hidden} />
            </tbody>
          </table>
        </details>
      )}
    </div>
  )
}

export function ArtPanel({ variant, size = 'lg', className = '' }: { variant: DeviceArtVariant; size?: 'lg' | 'md' | 'sm'; className?: string }) {
  const max = size === 'lg' ? 'max-w-[20rem]' : size === 'md' ? 'max-w-[15rem]' : 'max-w-[11rem]'
  return (
    <div className={`relative isolate overflow-hidden rounded-xl bg-surface ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(22rem_14rem_at_50%_35%,rgb(0_173_241/0.14),transparent_70%)]" />
      <DeviceArt variant={variant} className={`mx-auto w-full ${max}`} />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Cards

function TerminalCard({ terminal, service }: { terminal: Terminal; service: string }) {
  const from = Math.min(...terminal.plans.map((p) => p.price))
  return (
    <article
      id={machineAnchor(terminal.id)}
      aria-labelledby={`t-${terminal.id}`}
      className="reveal scroll-mt-10 overflow-hidden rounded-(--radius-panel) bg-card ring-1 ring-line"
    >
      <div className="grid lg:grid-cols-12">
        {/* Device */}
        <div className="flex flex-col border-b border-line p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
          <ArtPanel variant={terminal.art} />
          <p className="mt-7 text-xs font-semibold tracking-[0.18em] text-blue-brand uppercase">{terminal.type}</p>
          <h4 id={`t-${terminal.id}`} className="mt-2 text-[1.75rem] font-semibold tracking-[-0.025em]">
            {terminal.model}
          </h4>
          <p className="mt-2 text-sm text-muted">
            Plans from <strong className="font-semibold text-heading">{formatGBP(from)}/month</strong> · {terminal.connectivity}
          </p>
          <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm">
            {terminal.keyFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-blue-brand" strokeWidth={2.2} />
                {f}
              </li>
            ))}
          </ul>
          {terminal.specs && (
            <details className="group mt-6 rounded-xl ring-1 ring-line [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold text-heading">
                Full specification
                <Icon name="chevron" className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="grid gap-1.5 px-4 pb-4 text-sm text-muted">
                {terminal.specs.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span aria-hidden="true" className="text-blue-brand">
                      ·
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>

        {/* Plans */}
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-8">
          {terminal.plans.map((p) => {
            const total = steppedTotal(p)
            return (
              <section key={p.id} aria-labelledby={`p-${p.id}`} className="group flex flex-col bg-card p-6 sm:p-8">
                <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                  <h5 id={`p-${p.id}`} className="text-lg font-semibold text-heading">
                    {p.name}
                  </h5>
                  {p.badge && <Badge>{p.badge}</Badge>}
                </div>
                <p className="mt-1 text-sm text-muted">{p.summary}</p>

                <div className="mt-6">
                  <Price amount={p.price} note={p.priceNote} />
                </div>
                {p.then && (
                  <p className="mt-2 text-sm text-ink">
                    then <strong className="font-semibold">{formatGBP(p.then.price)}/month</strong> for the remaining {p.then.months} months
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  <Chip icon="calendar">{p.contract}</Chip>
                  {total !== undefined && <Chip>Total rental {formatGBP(total)}</Chip>}
                </div>

                {p.rentalOptions && (
                  <p className="mt-4 text-sm text-muted">
                    <span className="font-semibold text-heading">Rental options: </span>
                    {p.rentalOptions.length > 6
                      ? `${formatGBP(p.rentalOptions[0])} to ${formatGBP(p.rentalOptions[p.rentalOptions.length - 1])} a month`
                      : p.rentalOptions.map(formatGBP).join(' · ')}
                  </p>
                )}

                <div className="mt-6">
                  <KeyRates fees={p.fees} />
                </div>
                <div className="mt-4 flex-1">
                  <OtherFees fees={p.fees} caption={`${terminal.model} ${p.name} fees`} />
                  {p.notes?.map((n) => (
                    <p key={n} className="mt-3 text-xs text-muted">
                      {n}
                    </p>
                  ))}
                </div>
                <Link
                  to={quoteHref(service, p.id)}
                  className="mt-8 tap-expand inline-flex items-center gap-2 self-start border-b border-heading/30 pb-0.5 text-sm font-semibold text-heading transition-colors hover:border-blue-brand hover:text-blue-brand"
                >
                  Ask about this plan <Icon name="arrow" className="icon-nudge size-4" />
                  <span className="sr-only">: {terminal.model}, {p.name}</span>
                </Link>
              </section>
            )
          })}
        </div>
      </div>
    </article>
  )
}

function OfferCard({ offer, service }: { offer: Offer; service: string }) {
  const hasOptions = !!(offer.priceOptions || offer.tiers)
  return (
    <article aria-labelledby={`o-${offer.id}`} className="reveal-scale card-glow flex flex-col rounded-(--radius-panel) bg-card p-3 ring-1 ring-line">
      <div className="relative">
        <ArtPanel variant={offer.art} size="md" />
        {offer.badge && (
          <span className="absolute top-3 left-3">
            <Badge>{offer.badge}</Badge>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 pt-6">
        <h4 id={`o-${offer.id}`} className="text-xl font-semibold">
          {offer.name}
        </h4>
        <p className="mt-1 text-sm text-muted">{offer.subtitle}</p>

        <div className="mt-6">
          {offer.price === 0 ? (
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-[2.75rem] leading-none font-[560] tracking-[-0.035em] text-heading">£0</span>
              <span className="text-sm font-medium text-muted">{offer.priceSuffix ?? '/month'}</span>
            </p>
          ) : (
            <Price amount={offer.price} from={hasOptions} />
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          <Chip icon="calendar">{offer.contract}</Chip>
          {offer.priceOptions?.map((o) => (
            <Chip key={o.label}>{o.label === formatGBP(o.price) ? o.label : `${o.label} ${formatGBP(o.price)}`}</Chip>
          ))}
        </div>

        <div className="mt-6">
          {offer.tiers ? (
            <table className="w-full text-sm">
              <caption className="sr-only">{offer.name} rate options</caption>
              <thead>
                <tr className="text-left text-xs text-muted">
                  <th scope="col" className="pb-2 font-medium">
                    Rental
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    Debit
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    Credit
                  </th>
                </tr>
              </thead>
              <tbody>
                {offer.tiers.map((t) => (
                  <tr key={t.label} className="border-t border-line">
                    <th scope="row" className="py-2.5 text-left font-semibold text-heading">
                      {formatGBP(t.price)}/month
                    </th>
                    {['Debit card', 'Credit card'].map((l) => (
                      <td key={l} className="py-2.5 text-right text-lg font-semibold text-heading tabular-nums">
                        {t.fees.find((f) => f.label === l)?.value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : offer.fees.some((f) => f.label.startsWith('Debit')) ? (
            <KeyRates fees={offer.fees} />
          ) : null}
        </div>

        <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-muted uppercase">What’s included</p>
        <ul className="mt-3 space-y-2 text-sm">
          {offer.includes.map((i) => (
            <li key={i} className="flex items-start gap-2.5">
              <Icon name="check" className="mt-0.5 size-4 shrink-0 text-blue-brand" strokeWidth={2.2} />
              {i}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex-1">
          <OtherFees fees={offer.fees} caption={`${offer.name} fees`} />
          {offer.notes?.map((n) => (
            <p key={n} className="mt-3 text-xs text-muted">
              {n}
            </p>
          ))}
        </div>
        <Link
          to={quoteHref(service, offer.id)}
          className="mt-7 tap-expand inline-flex items-center gap-2 self-start border-b border-heading/30 pb-0.5 text-sm font-semibold text-heading transition-colors hover:border-blue-brand hover:text-blue-brand"
        >
          Ask about this package <Icon name="arrow" className="icon-nudge size-4" />
          <span className="sr-only">: {offer.name}</span>
        </Link>
      </div>
    </article>
  )
}

function CompareTerminals() {
  const rows = terminals.flatMap((t) =>
    t.plans.map((p) => ({
      key: p.id,
      device: t.model,
      plan: p.name,
      type: t.type,
      connectivity: t.connectivity,
      contract: p.contract,
      price: p.priceNote ? `${formatGBP(p.price)} (${p.priceNote.replace('for the ', '')})` : `from ${formatGBP(p.price)}`,
      total: steppedTotal(p),
      debit: p.fees.find((f) => f.label === 'Debit card')?.value ?? 'In quote',
      credit: p.fees.find((f) => f.label === 'Credit card')?.value ?? 'In quote',
    })),
  )
  return (
    <div className="mt-16">
      <div className="reveal flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h4 className="text-2xl font-semibold tracking-[-0.02em]">Compare card terminals</h4>
        <p className="text-sm text-muted lg:hidden">Scroll sideways to see every column.</p>
      </div>
      <div className="reveal-scale mt-6 overflow-x-auto overscroll-x-contain rounded-(--radius-card) ring-1 ring-line" tabIndex={0} role="region" aria-label="Compare card terminals (scrolls sideways)">
        <table className="w-full min-w-[60rem] text-sm">
          <caption className="sr-only">Card terminal plans compared</caption>
          <thead className="bg-navy text-left text-xs tracking-[0.1em] text-white/80 uppercase">
            <tr>
              {['Device & plan', 'Type', 'Connectivity', 'Contract', 'Monthly rental', 'Total rental', 'Debit', 'Credit'].map((h, i) => (
                <th key={h} scope="col" className={`px-5 py-4 font-semibold ${i === 0 ? 'sticky left-0 bg-navy' : ''}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.key} className={i % 2 ? 'bg-surface' : 'bg-card'}>
                <th scope="row" className={`sticky left-0 px-5 py-4 text-left ${i % 2 ? 'bg-surface' : 'bg-card'}`}>
                  <span className="block font-semibold text-heading">{r.device}</span>
                  <span className="block text-xs text-muted">{r.plan}</span>
                </th>
                <td className="px-5 py-4">{r.type}</td>
                <td className="px-5 py-4">{r.connectivity}</td>
                <td className="px-5 py-4 whitespace-nowrap">{r.contract}</td>
                <td className="px-5 py-4 font-semibold whitespace-nowrap text-heading">{r.price}</td>
                <td className="px-5 py-4 whitespace-nowrap">{r.total !== undefined ? formatGBP(r.total) : '—'}</td>
                <td className="px-5 py-4 font-semibold text-heading tabular-nums">{r.debit}</td>
                <td className="px-5 py-4 font-semibold text-heading tabular-nums">{r.credit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------

/**
 * Tabbed catalogue of card terminals, EPOS bundles and online payment plans.
 * All panels are prerendered (inactive ones are `hidden`) so every price is in the HTML.
 */
export function MachineCatalogue({
  service,
  tabs = ALL_TABS,
}: {
  service: string
  tabs?: CatalogueTab[]
}) {
  const [active, setActive] = useState<CatalogueTab>(tabs[0])
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const rootRef = useRef<HTMLDivElement>(null)

  // Let other parts of the page (e.g. the machine chooser) open a tab and scroll to a product.
  useEffect(() => {
    const onShow = (e: Event) => {
      const { tab, terminal } = (e as CustomEvent<CatalogueTarget>).detail
      if (!tabs.includes(tab)) return
      setActive(tab)
      // Wait for React to reveal the panel before scrolling.
      setTimeout(() => {
        const el = (terminal && document.getElementById(machineAnchor(terminal))) || rootRef.current
        el?.scrollIntoView({ block: 'start' })
      }, 0)
    }
    window.addEventListener(CATALOGUE_EVENT, onShow)
    return () => window.removeEventListener(CATALOGUE_EVENT, onShow)
  }, [tabs])

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tabs.length - 1
    const next =
      e.key === 'ArrowRight'
        ? index === last
          ? 0
          : index + 1
        : e.key === 'ArrowLeft'
          ? index === 0
            ? last
            : index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : -1
    if (next < 0) return
    e.preventDefault()
    setActive(tabs[next])
    tabRefs.current[next]?.focus()
  }

  const panelProps = (t: CatalogueTab) =>
    tabs.length > 1
      ? { role: 'tabpanel' as const, id: `${baseId}-panel-${t}`, 'aria-labelledby': `${baseId}-tab-${t}`, hidden: active !== t, tabIndex: 0 }
      : { id: `${baseId}-panel-${t}` }

  return (
    <div ref={rootRef} className="scroll-mt-10">
      {tabs.length > 1 && (
        <div
          role="tablist"
          aria-label="Product types"
          className="grid gap-1 rounded-2xl bg-surface p-1.5 ring-1 ring-line sm:inline-grid sm:rounded-full"
          style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
        >
          {tabs.map((t, i) => {
            const selected = active === t
            return (
              <button
                key={t}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={`${baseId}-tab-${t}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${t}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(t)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold whitespace-nowrap transition-colors sm:rounded-full sm:px-6 ${
                  selected ? 'bg-sky-brand/15 text-white ring-1 ring-sky-brand/50 shadow-sm' : 'text-heading hover:bg-white/5'
                }`}
              >
                <span className="sm:hidden">{TAB_LABELS[t].short}</span>
                <span className="hidden sm:inline">{TAB_LABELS[t].long}</span>
                <span
                  aria-hidden="true"
                  className={`hidden rounded-full px-2 py-0.5 text-[0.7rem] tabular-nums sm:inline ${selected ? 'bg-white/15 text-white' : 'bg-card text-muted ring-1 ring-line'}`}
                >
                  {TAB_LABELS[t].count}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {tabs.includes('terminals') && (
        <div {...panelProps('terminals')} className="mt-10 focus:outline-none">
          <h3 className="sr-only">Card terminals</h3>
          <div className="space-y-8">
            {terminals.map((t) => (
              <TerminalCard key={t.id} terminal={t} service={service} />
            ))}
          </div>
          <CompareTerminals />
        </div>
      )}

      {tabs.includes('epos') && (
        <div {...panelProps('epos')} className="mt-10 space-y-16 focus:outline-none">
          <h3 className="sr-only">Smart POS and EPOS packages</h3>
          {eposGroups.map((g) => (
            <div key={g.id}>
              <div className="reveal flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
                <h4 className="text-2xl font-semibold tracking-[-0.02em]">{g.title}</h4>
                <p className="max-w-md text-sm text-muted">{g.intro}</p>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {g.offers.map((o) => (
                  <OfferCard key={o.id} offer={o} service={service} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {tabs.includes('online') && (
        <div {...panelProps('online')} className="mt-10 focus:outline-none">
          <h3 className="sr-only">Online payments</h3>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="reveal-left lg:col-span-4">
              <h4 className="text-2xl font-semibold tracking-[-0.02em]">Take payments online</h4>
              <p className="mt-4 leading-relaxed text-muted">
                Accept card payments on your website, in mobile apps, or by sending a secure payment link by text, email or WhatsApp — ideal for phone and
                delivery orders.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {['Secure checkout with 3D Secure', 'Virtual terminal for phone orders', 'Pay by link for WhatsApp and email'].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-blue-brand" strokeWidth={2.2} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:col-span-8">
              {onlineOffers.map((o) => (
                <OfferCard key={o.id} offer={o} service={service} />
              ))}
            </div>
          </div>
        </div>
      )}

      <p className="reveal mt-12 flex items-start gap-3 rounded-xl border border-line p-5 text-xs leading-relaxed text-muted">
        <Icon name="file" className="mt-0.5 size-4 shrink-0 text-blue-brand" />
        <span>
          {RATES_FOOTNOTE} <span className="sr-only">Rates last updated {RATES_UPDATED}.</span>
        </span>
      </p>
    </div>
  )
}
