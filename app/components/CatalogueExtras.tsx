import { catalogueStats, formatGBP, fromPriceFor, machineChooser } from '../content/cardMachines'
import { DeviceArt } from './DeviceArt'
import { Icon } from './Icon'
import { showInCatalogue, type CatalogueTab } from '../lib/catalogue'
import { ArtPanel } from './MachineCatalogue'

/** Hero artwork for catalogue pages: a line-up of devices with key price call-outs. */
export function DeviceShowcase({ tabs }: { tabs: CatalogueTab[] }) {
  const stats = catalogueStats(tabs)
  const showTerminals = tabs.includes('terminals')
  return (
    <div className="relative isolate overflow-hidden rounded-(--radius-panel) bg-gradient-to-br from-card via-surface to-sky-100 p-6 sm:p-8">
      <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-sky-brand/25 blur-3xl" />
      {/* Overlapping device line-up: two supporting devices behind a larger hero device. */}
      <div className="relative mx-auto aspect-[4/3] w-full max-w-[34rem]" role="group" aria-label="Payment devices available">
        <DeviceArt
          variant={showTerminals ? 'countertop' : 'dual-screen'}
          className="float-y float-y-late absolute bottom-[6%] left-[-8%] w-[62%] opacity-95"
        />
        <DeviceArt variant="smartpos" className="float-y absolute right-[-8%] bottom-[6%] w-[62%] opacity-95" />
        <DeviceArt
          variant={showTerminals ? 'portable' : 'epos-station'}
          className="float-y float-y-mid absolute bottom-0 left-1/2 w-[82%] -translate-x-1/2 drop-shadow-[0_24px_30px_rgb(10_27_48/0.18)]"
        />
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-(--shadow-card)">
          <Icon name="pound" className="size-4 text-sky-brand" />
          Rentals from {formatGBP(stats.fromRental)}/month
        </span>
        {stats.fromDebit !== undefined && (
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-heading shadow-(--shadow-card) ring-1 ring-line">
            <Icon name="card" className="size-4 text-blue-brand" />
            Debit cards from {stats.fromDebit}%
          </span>
        )}
      </div>
    </div>
  )
}

/** Four headline figures shown along the bottom of the hero. */
export function HeroStats({ tabs }: { tabs: CatalogueTab[] }) {
  const s = catalogueStats(tabs)
  const items = [
    { value: `${formatGBP(s.fromRental)}`, label: 'Monthly rental from' },
    ...(s.fromDebit !== undefined ? [{ value: `${s.fromDebit}%`, label: 'Debit card rates from' }] : []),
    { value: `${s.shortestContract} months`, label: 'Contracts from' },
    s.noSetupFee ? { value: '£0', label: 'Set-up on selected plans' } : { value: 'Free', label: 'No-obligation quote' },
  ]
  return (
    <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
      {items.map((i, idx) => (
        <div
          key={i.label}
          className={`py-6 sm:py-8 ${idx % 2 ? 'pl-5 sm:pl-8' : 'pr-5'} lg:px-8 lg:first:pl-0 ${idx > 0 ? 'lg:border-l lg:border-line' : ''} ${idx % 2 ? 'border-l border-line' : ''} ${idx > 1 ? 'border-t border-line lg:border-t-0' : ''}`}
        >
          <dt className="text-[0.8125rem] text-muted">{i.label}</dt>
          <dd
            data-count={/^\d+ months$/.test(i.value) ? '' : undefined}
            className="mt-2 text-[1.75rem] leading-none font-[560] tracking-[-0.03em] text-heading tabular-nums sm:text-[2.25rem]"
          >
            {i.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** "Which card machine is right for you?" — jumps to the matching product in the catalogue. */
export function MachineChooser() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {machineChooser.map((c) => {
        const from = fromPriceFor(c.target.terminal ? { terminal: c.target.terminal } : { tab: c.target.tab })
        return (
          <li key={c.id} className="reveal-scale">
            <a
              href="#machines"
              onClick={(e) => {
                e.preventDefault()
                showInCatalogue(c.target)
              }}
              className="group card-glow lift flex h-full flex-col rounded-(--radius-panel) bg-card p-3 ring-1 ring-line transition-shadow duration-300 hover:shadow-(--shadow-lift) hover:ring-sky-brand/40"
            >
              <ArtPanel variant={c.art} size="sm" />
              <span className="flex flex-1 flex-col px-3 pt-5 pb-3">
                <span className="text-xs font-semibold tracking-[0.16em] text-blue-brand uppercase">For {c.need.toLowerCase()}</span>
                <span className="mt-2 block text-lg font-semibold text-heading">{c.recommendation}</span>
                <span className="mt-2 block flex-1 text-sm leading-relaxed text-muted">{c.text}</span>
                <span className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                  <span className="text-muted">
                    {from === 0 ? (
                      <strong className="font-semibold text-heading">No monthly fee option</strong>
                    ) : (
                      <>
                        From <strong className="font-semibold text-heading">{formatGBP(from ?? 0)}/month</strong>
                      </>
                    )}
                  </span>
                  <span className="grid size-8 place-items-center rounded-full bg-surface text-heading transition-colors group-hover:bg-sky-brand group-hover:text-navy-900">
                    <Icon name="arrow" className="icon-nudge size-4" />
                  </span>
                </span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
