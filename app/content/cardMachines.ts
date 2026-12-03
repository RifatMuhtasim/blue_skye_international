/**
 * Card machine, EPOS and online payment plans, from the partner rate card
 * "UK ASIA Merchant Solutions.pdf" (supplied 30 November 2026).
 *
 * Rules agreed with the client:
 *  - Full rates are shown (overrides brief §2.2 for the Card Machines and EPOS pages).
 *  - Device model names are shown; acquirer/bank names (and partner branding) are NOT.
 *
 * TODO(client): confirm that card rates are a percentage of each transaction
 * (the rate card shows e.g. "Debit card: 0.4") and confirm VAT treatment.
 */
import type { DeviceArtVariant } from '../components/DeviceArt'

export const RATES_UPDATED = '30 November 2026'

export const RATES_FOOTNOTE = `Card rates are a percentage of each transaction. Prices as supplied by our payment partners, correct at ${RATES_UPDATED}, subject to application and status. VAT may apply. Full terms are confirmed in your quote.`

export type Fee = { label: string; value: string }

export type TerminalPlan = {
  id: string
  name: string
  /** Short factual highlight shown as a badge. */
  badge?: string
  summary: string
  /** Headline monthly rental (lowest option). */
  price: number
  /** e.g. "for the first 12 months" */
  priceNote?: string
  /** Alternative monthly rental levels, shown as chips. */
  rentalOptions?: number[]
  /** Stepped offers: rental after the introductory period. */
  then?: { price: number; months: number }
  introMonths?: number
  contract: string
  contractMonths: number
  fees: Fee[]
  notes?: string[]
}

export type Terminal = {
  id: string
  model: string
  type: string
  art: DeviceArtVariant
  connectivity: string
  keyFeatures: string[]
  specs?: string[]
  plans: TerminalPlan[]
}

export type Offer = {
  id: string
  name: string
  /** Short factual highlight shown as a badge. */
  badge?: string
  subtitle: string
  art: DeviceArtVariant
  price: number
  priceSuffix?: string
  /** Price variations, e.g. by sector, each with its own label. */
  priceOptions?: { label: string; price: number }[]
  /** Rate tiers with different rentals and card rates. */
  tiers?: { label: string; price: number; fees: Fee[] }[]
  contract: string
  contractMonths: number
  includes: string[]
  fees: Fee[]
  notes?: string[]
}

export type OfferGroup = { id: string; title: string; intro: string; offers: Offer[] }

const pct = (n: number) => `${n}%`

/** Total rental over the contract for stepped (introductory) offers. */
export const steppedTotal = (p: TerminalPlan) =>
  p.then && p.introMonths ? p.price * p.introMonths + p.then.price * p.then.months : undefined

export const formatGBP = (n: number) =>
  `£${Number.isInteger(n) ? n.toString() : n.toFixed(2)}`

// Fees shared by the Ingenico offers (rate card p.6).
const ingenicoFees: Fee[] = [
  { label: 'Debit card', value: pct(0.40) },
  { label: 'Credit card', value: pct(0.77) },
  { label: 'Authorisation', value: '3p per transaction' },
  { label: 'PCI compliance', value: '£5 per month' },
  { label: 'MMSC', value: '£10 per month' },
]

export const terminals: Terminal[] = [
  {
    id: 'pax-a920-pro',
    model: 'PAX A920 Pro',
    type: 'Portable Android smart terminal',
    art: 'portable',
    connectivity: '4G, Wi-Fi and Bluetooth',
    keyFeatures: [
      'Contactless, chip & PIN and magstripe',
      '5.5″ touchscreen with built-in fast printer',
      '4G, Wi-Fi and Bluetooth — take it anywhere',
      'Long-lasting 5150 mAh battery',
    ],
    specs: [
      'Android 8.1 or 10',
      '5.5″ capacitive touchscreen',
      'Cortex-A53 processor',
      '4G + Wi-Fi + Bluetooth',
      'PCI PTS 5.x certified',
      'Contactless + chip & PIN + magstripe',
      '5MP front and 8MP rear camera',
      '5150 mAh / 3.7 V battery',
      'Fast thermal receipt printer',
    ],
    plans: [
      {
        id: 'pax-a920-flexible',
        name: 'Flexible plan',
        badge: 'No set-up fee',
        summary: 'Low card rates with no set-up fee and no PCI charge.',
        price: 15,
        rentalOptions: [15, 18, 20, 25, 30],
        contract: '12 or 18 months',
        contractMonths: 12,
        fees: [
          { label: 'Debit card', value: pct(0.4) },
          { label: 'Credit card', value: pct(0.6) },
          { label: 'Interchange', value: '2p per transaction' },
          { label: 'PCI compliance', value: '£0' },
          { label: 'Data security', value: '£0' },
          { label: 'MMSC', value: '£10 per month' },
          { label: 'Accelerated settlement', value: '£4 per month' },
          { label: 'Set-up fee', value: 'None' },
        ],
      },
      {
        id: 'pax-a920-12-month',
        name: '12-month plan',
        summary: 'A shorter commitment with low per-transaction fees.',
        price: 18,
        rentalOptions: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
        contract: '12 months',
        contractMonths: 12,
        fees: [
          { label: 'Authorisation', value: '1p per transaction' },
          { label: 'Interchange', value: '3p per transaction' },
          { label: 'PCI compliance', value: '£2.50 per month' },
          { label: 'MMSC', value: '£10 per month' },
        ],
      },
    ],
  },
  {
    id: 'ingenico-dx8000',
    model: 'Ingenico DX8000',
    type: 'Portable Android terminal',
    art: 'smartpos',
    connectivity: 'GPRS (mobile data) and Wi-Fi',
    keyFeatures: [
      'Portable — take payments at the table or the door',
      'GPRS mobile data and Wi-Fi',
      'Large touchscreen with built-in printer',
      'Contactless, chip & PIN and mobile wallets',
    ],
    plans: [
      {
        id: 'dx8000-1-pound',
        name: '£1 rental offer',
        summary: 'Just £1 a month for your first year.',
        price: 1,
        priceNote: 'for the first 12 months',
        introMonths: 12,
        then: { price: 29.5, months: 6 },
        contract: '18 months',
        contractMonths: 18,
        fees: ingenicoFees,
      },
      {
        id: 'dx8000-half-rental',
        name: 'Half-rental offer',
        summary: 'Half-price rental for the first 12 months.',
        price: 14.75,
        priceNote: 'for the first 12 months',
        introMonths: 12,
        then: { price: 29.5, months: 6 },
        contract: '18 months',
        contractMonths: 18,
        fees: ingenicoFees,
      },
    ],
  },
  {
    id: 'ingenico-dx4000',
    model: 'Ingenico DX4000',
    type: 'Countertop terminal',
    art: 'countertop',
    connectivity: 'Wi-Fi',
    keyFeatures: [
      'Ideal for a fixed till or counter',
      'Wi-Fi connectivity',
      'Touchscreen with built-in printer',
      'Contactless, chip & PIN and mobile wallets',
    ],
    plans: [
      {
        id: 'dx4000-1-pound',
        name: '£1 rental offer',
        badge: 'Lowest total rental',
        summary: 'Just £1 a month for your first year.',
        price: 1,
        priceNote: 'for the first 12 months',
        introMonths: 12,
        then: { price: 22.5, months: 6 },
        contract: '18 months',
        contractMonths: 18,
        fees: ingenicoFees,
      },
      {
        id: 'dx4000-half-rental',
        name: 'Half-rental offer',
        summary: 'Half-price rental for the first 12 months.',
        price: 11.25,
        priceNote: 'for the first 12 months',
        introMonths: 12,
        then: { price: 22.5, months: 6 },
        contract: '18 months',
        contractMonths: 18,
        fees: ingenicoFees,
      },
    ],
  },
]

const standardRates: Fee[] = [
  { label: 'Debit card', value: pct(0.4) },
  { label: 'Credit card', value: pct(0.6) },
  { label: 'Interchange', value: '2p per transaction' },
]

const smartPosFees: Fee[] = [
  { label: 'Debit card', value: pct(0.40) },
  { label: 'Credit card', value: pct(0.77) },
  { label: 'Authorisation', value: '2p per transaction' },
  { label: 'PCI compliance', value: '£5 per month' },
  { label: 'MMSC', value: '£10 per month' },
]

const smartPosFeatures = [
  'Stock management and back-office support',
  'Gift cards, discounts and promotions',
  'SMS, email or no-paper receipts',
  'Order and pay at table',
  'AI menu set-up or import wizard',
  'Business reporting and analytics',
  'Integrated bookkeeping',
  'Live transaction reporting',
]

export const eposGroups: OfferGroup[] = [
  {
    id: 'android-pos',
    title: 'Android smart POS',
    intro: 'All-in-one Android terminals and EPOS bundles for hospitality and retail.',
    offers: [
      {
        id: 'register-lite',
        name: 'Register Lite',
        subtitle: 'Castle Android terminal with smart POS',
        art: 'smartpos',
        price: 35,
        contract: '36 or 48 months',
        contractMonths: 36,
        includes: ['Castle Android payment terminal', 'Smart POS software', 'Built-in receipt printer'],
        fees: standardRates,
      },
      {
        id: 'hospitality-bundle',
        name: 'Hospitality EPOS bundle',
        subtitle: 'Sunmi T2S counter EPOS with Castle terminal',
        art: 'epos-station',
        price: 70,
        contract: '36 or 48 months',
        contractMonths: 36,
        includes: ['Castle Android terminal with smart POS', 'Sunmi T2 EPOS with printer', 'Cash drawer'],
        fees: standardRates,
      },
      {
        id: 'retail-dual-screen',
        name: 'Retail EPOS — dual screen',
        badge: 'No set-up fee',
        subtitle: 'Complete retail till with customer display',
        art: 'dual-screen',
        price: 60,
        contract: '18 months',
        contractMonths: 18,
        includes: [
          'PAX A920 Pro terminal',
          'Customer-facing screen',
          'Cash drawer',
          'Barcode scanner',
          'EPOS software',
          'Receipt printer',
        ],
        fees: [...standardRates, { label: 'Set-up fee', value: 'None (normally £100)' }],
      },
    ],
  },
  {
    id: 'smart-pos-suite',
    title: 'Smart POS suite',
    intro: 'Take orders, payments and more — all from one device. Add extra Ingenico DX8000 terminals for £24 a month.',
    offers: [
      {
        id: 'smart-pos-lite',
        name: 'Smart POS Lite',
        subtitle: 'Ingenico DX8000 terminal with smart POS',
        art: 'smartpos',
        price: 15,
        tiers: [
          {
            label: 'Lite £15',
            price: 15,
            fees: [
              { label: 'Debit card', value: pct(0.9) },
              { label: 'Credit card', value: pct(0.9) },
            ],
          },
          {
            label: 'Lite £30',
            price: 30,
            fees: [
              { label: 'Debit card', value: pct(0.40) },
              { label: 'Credit card', value: pct(0.77) },
            ],
          },
        ],
        contract: '18 months',
        contractMonths: 18,
        includes: smartPosFeatures,
        fees: [
          { label: 'Authorisation', value: '2p per transaction' },
          { label: 'PCI compliance', value: '£5 per month' },
          { label: 'MMSC', value: '£10 per month' },
        ],
        notes: ['Additional DX8000 terminal: £24 per month.'],
      },
      {
        id: 'smart-pos-standard',
        name: 'Smart POS Standard',
        subtitle: 'Sunmi Mix P3 with Ingenico DX8000 terminal',
        art: 'epos-station',
        price: 54,
        contract: '18 months',
        contractMonths: 18,
        includes: ['Sunmi Mix P3 counter EPOS', 'Ingenico DX8000 terminal', 'Live transaction reporting'],
        fees: smartPosFees,
        notes: ['Additional DX8000 terminal: £24 per month.'],
      },
      {
        id: 'smart-pos-pro',
        name: 'Smart POS Pro',
        subtitle: 'Sunmi Mix P3 with DX8000 terminal and smart POS',
        art: 'epos-station',
        price: 69,
        contract: '18 months',
        contractMonths: 18,
        includes: ['Sunmi Mix P3 counter EPOS', 'Ingenico DX8000 terminal with smart POS', 'Live transaction reporting'],
        fees: smartPosFees,
        notes: ['Additional DX8000 terminal: £24 per month.'],
      },
    ],
  },
  {
    id: 'epos-plans',
    title: 'EPOS plans',
    intro: 'Flexible EPOS packages built around the PAX terminal. Add extra PAX devices for £30 a month.',
    offers: [
      {
        id: 'epos-pax-smart',
        name: 'PAX terminal with smart POS',
        subtitle: 'Payments and point of sale in one handheld',
        art: 'portable',
        price: 55,
        contract: '18 months',
        contractMonths: 18,
        includes: ['PAX payment terminal', 'Smart POS software'],
        fees: [],
        notes: ['Additional PAX device: £30 per month.', 'Card rates confirmed in your quote.'],
      },
      {
        id: 'epos-and-pax',
        name: 'EPOS and PAX terminal',
        subtitle: 'Counter EPOS with a separate payment terminal',
        art: 'epos-station',
        price: 85,
        contract: '18 months',
        contractMonths: 18,
        includes: ['Counter EPOS system', 'PAX payment terminal'],
        fees: [],
        notes: ['Additional PAX device: £30 per month.', 'Card rates confirmed in your quote.'],
      },
      {
        id: 'epos-and-pax-smart',
        name: 'EPOS and PAX with smart POS',
        subtitle: 'Our most complete EPOS package',
        art: 'dual-screen',
        price: 99,
        contract: '18 months',
        contractMonths: 18,
        includes: ['Counter EPOS system', 'PAX payment terminal', 'Smart POS software on the terminal'],
        fees: [],
        notes: ['Additional PAX device: £30 per month.', 'Card rates confirmed in your quote.'],
      },
    ],
  },
  {
    id: 'counter-complete',
    title: 'Counter & Complete EPOS',
    intro: 'Touchscreen EPOS for retail and hospitality, with a one-off £250 set-up fee.',
    offers: [
      {
        id: 'epos-counter',
        name: 'Counter EPOS',
        subtitle: 'Compact all-in-one counter till',
        art: 'countertop',
        price: 45,
        priceOptions: [
          { label: 'Retail', price: 45 },
          { label: 'Hospitality', price: 55 },
        ],
        contract: '18 months',
        contractMonths: 18,
        includes: ['All-in-one touchscreen till', 'Payment terminal', 'Retail or hospitality software'],
        fees: [{ label: 'Set-up fee', value: '£250 one-off' }],
        notes: ['Card rates confirmed in your quote.'],
      },
      {
        id: 'epos-complete',
        name: 'Complete EPOS',
        subtitle: 'Full-size EPOS station with printer',
        art: 'epos-station',
        price: 55,
        priceOptions: [
          { label: 'Retail', price: 55 },
          { label: 'Hospitality', price: 65 },
        ],
        contract: '18 months',
        contractMonths: 18,
        includes: ['Large touchscreen EPOS station', 'Built-in receipt printer', 'Payment terminal', 'Retail or hospitality software'],
        fees: [{ label: 'Set-up fee', value: '£250 one-off' }],
        notes: ['Card rates confirmed in your quote.'],
      },
    ],
  },
]

export const onlineOffers: Offer[] = [
  {
    id: 'online-rental',
    name: 'E-commerce & pay by link',
    subtitle: 'Take payments on your website, in apps and by link',
    art: 'online',
    price: 10,
    priceOptions: [10, 15, 20, 25, 30].map((p) => ({ label: formatGBP(p), price: p })),
    contract: '18, 24, 36 or 48 months',
    contractMonths: 18,
    includes: ['Online checkout for your website', 'Payments in mobile apps', 'Pay by link for phone and WhatsApp orders'],
    fees: [],
    notes: ['Card rates confirmed in your quote.'],
  },
  {
    id: 'online-payg',
    name: 'Pay-as-you-go online payments',
    badge: 'No monthly fee',
    subtitle: 'No monthly fee — pay only when you take a payment',
    art: 'online',
    price: 0,
    priceSuffix: 'no monthly fee',
    contract: '18 months',
    contractMonths: 18,
    includes: [
      '3D Secure fraud protection',
      'Premium dashboard with virtual terminal',
      'Pay by link',
      'Set-up and live support',
    ],
    fees: [
      { label: 'UK cards', value: '1.3% + 20p per transaction' },
      { label: 'International cards', value: '1.3% + 20p per transaction' },
      { label: 'PCI compliance', value: '£5 per month' },
    ],
    notes: ['Custom pricing is available for higher volumes, with a gateway from £19.95 + VAT per month.'],
  },
]

/** Every plan id, for the quote form's "plan" pre-fill. */
export const planLabel = (id: string | null | undefined): string | undefined => {
  if (!id) return undefined
  for (const t of terminals) for (const p of t.plans) if (p.id === id) return `${t.model} — ${p.name}`
  for (const g of eposGroups) for (const o of g.offers) if (o.id === id) return o.name
  for (const o of onlineOffers) if (o.id === id) return o.name
  return undefined
}

// ---------------------------------------------------------------------------
// Derived figures (computed from the data above so they never drift).

const percentOf = (fees: Fee[], label: string) => {
  const f = fees.find((x) => x.label === label)
  return f && f.value.endsWith('%') ? parseFloat(f.value) : undefined
}

type Tab = 'terminals' | 'epos' | 'online'

const allEposOffers = () => eposGroups.flatMap((g) => g.offers)

/** Headline figures for a set of catalogue tabs, used in the hero stat strip. */
export function catalogueStats(tabs: Tab[]) {
  const rentals: number[] = []
  const debits: number[] = []
  const contracts: number[] = []
  let noSetupFee = false
  const consider = (price: number, months: number, fees: Fee[]) => {
    if (price > 0) rentals.push(price)
    contracts.push(months)
    const d = percentOf(fees, 'Debit card')
    if (d !== undefined) debits.push(d)
    if (fees.some((f) => f.label === 'Set-up fee' && f.value.startsWith('None'))) noSetupFee = true
  }
  if (tabs.includes('terminals')) for (const t of terminals) for (const p of t.plans) consider(p.price, p.contractMonths, p.fees)
  if (tabs.includes('epos'))
    for (const o of allEposOffers()) {
      consider(o.price, o.contractMonths, o.fees)
      o.tiers?.forEach((t) => consider(t.price, o.contractMonths, t.fees))
    }
  return {
    fromRental: Math.min(...rentals),
    fromDebit: debits.length ? Math.min(...debits) : undefined,
    shortestContract: Math.min(...contracts),
    noSetupFee,
  }
}

/** Lowest monthly rental for a terminal, or for every offer in a tab. */
export function fromPriceFor(target: { terminal?: string; tab?: Tab }): number | undefined {
  if (target.terminal) {
    const t = terminals.find((x) => x.id === target.terminal)
    return t ? Math.min(...t.plans.map((p) => p.price)) : undefined
  }
  if (target.tab === 'epos') return Math.min(...allEposOffers().map((o) => o.price).filter((p) => p > 0))
  if (target.tab === 'online') return Math.min(...onlineOffers.map((o) => o.price))
  return undefined
}

/** "Which card machine is right for you?" — maps ways of trading to products. */
export const machineChooser: {
  id: string
  need: string
  text: string
  art: DeviceArtVariant
  recommendation: string
  target: { tab: Tab; terminal?: string }
}[] = [
  {
    id: 'table-service',
    need: 'Table service',
    text: 'Take payment at the table without walking customers to the till.',
    art: 'portable',
    recommendation: 'PAX A920 Pro',
    target: { tab: 'terminals', terminal: 'pax-a920-pro' },
  },
  {
    id: 'counter',
    need: 'A fixed counter',
    text: 'A dependable machine that stays by your till.',
    art: 'countertop',
    recommendation: 'Ingenico DX4000',
    target: { tab: 'terminals', terminal: 'ingenico-dx4000' },
  },
  {
    id: 'deliveries',
    need: 'Deliveries & on the go',
    text: 'Take payments at the door, at markets and at events.',
    art: 'smartpos',
    recommendation: 'Ingenico DX8000',
    target: { tab: 'terminals', terminal: 'ingenico-dx8000' },
  },
  {
    id: 'till-system',
    need: 'A full till system',
    text: 'Orders, stock and payments together in one EPOS.',
    art: 'epos-station',
    recommendation: 'Smart POS & EPOS packages',
    target: { tab: 'epos' },
  },
  {
    id: 'online',
    need: 'Online & phone orders',
    text: 'Take payments on your website or by sending a link.',
    art: 'online',
    recommendation: 'Online payments',
    target: { tab: 'online' },
  },
]
