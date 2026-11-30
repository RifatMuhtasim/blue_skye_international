import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Faq, Service } from '../content/services'
import { serviceNoun, servicePath } from '../content/services'
import { site } from '../content/site'
import { stock, type StockImage as StockImageData } from '../content/stockImages'
import type { TeamMember } from '../content/team'
import { testimonials } from '../content/testimonials'
import type { Crumb } from '../lib/schema'
import { Breadcrumbs } from './Breadcrumbs'
import { Icon, type IconKey } from './Icon'
import { LocalImage, StockImage } from './Images'
import { Placeholder } from './Placeholder'

export const Arrow = ({ className = 'size-4' }: { className?: string }) => <Icon name="arrow" data-arrow className={className} />

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  align = 'left',
  tone = 'light',
  action,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  action?: ReactNode
}) {
  const dark = tone === 'dark'
  if (align === 'center') {
    return (
      <div className="mx-auto max-w-3xl text-center">
        {eyebrow && <p className={dark ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
        <h2 id={id} className={`display-md mt-5 ${dark ? 'text-white' : ''}`}>
          {title}
        </h2>
        {intro && <p className={`mx-auto mt-5 max-w-2xl text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>{intro}</p>}
      </div>
    )
  }
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        {eyebrow && <p className={dark ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
        <h2 id={id} className={`display-md mt-5 ${dark ? 'text-white' : ''}`}>
          {title}
        </h2>
      </div>
      {(intro || action) && (
        <div className="lg:col-span-5 lg:pb-2">
          {intro && <p className={`text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>{intro}</p>}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  )
}

/** Dark hero used on inner pages, with breadcrumb and optional image. */
export function PageHero({
  title,
  intro,
  crumbs,
  image,
  children,
}: {
  title: ReactNode
  intro: ReactNode
  crumbs: Crumb[]
  image?: StockImageData
  children?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80rem_40rem_at_100%_0%,rgb(31_94_168/0.45),transparent_60%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className={`container-page grid items-center gap-12 py-14 sm:py-20 ${image ? 'lg:grid-cols-12 lg:py-24' : 'lg:py-28'}`}>
        <div className={image ? 'lg:col-span-6' : 'max-w-4xl'}>
          <Breadcrumbs crumbs={crumbs} tone="dark" />
          <h1 className="display-lg mt-8 text-white">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{intro}</p>
          {children && <div className="mt-10 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
        {image && (
          <div className="lg:col-span-6 lg:pl-6">
            <div className="relative overflow-hidden rounded-(--radius-card) ring-1 ring-white/10">
              <StockImage image={image} aspect={4 / 3} sizes="(min-width: 1024px) 38rem, 100vw" priority maxWidth={1080} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-navy/40 via-transparent to-transparent" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export function ServiceCard({ service, index, headingLevel = 'h3' }: { service: Service; index?: number; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <article className="reveal group relative flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-(--radius-card) bg-surface-2">
        <StockImage
          image={service.image}
          aspect={4 / 3}
          sizes="(min-width: 1280px) 20rem, (min-width: 640px) 50vw, 100vw"
          maxWidth={768}
          className="transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-white/95 text-navy shadow-sm backdrop-blur">
          <Icon name={service.icon} className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        {index !== undefined && <p className="font-display text-lg text-blue-brand italic">{String(index + 1).padStart(2, '0')}</p>}
        <H className="mt-1 text-xl font-semibold">
          <Link to={servicePath(service.slug)} className="after:absolute after:inset-0 after:content-['']">
            {service.shortName}
          </Link>
        </H>
        <p className="mt-2.5 flex-1 leading-relaxed text-muted">{service.summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 border-t border-line pt-4 text-sm font-semibold text-navy transition-colors group-hover:text-blue-brand">
          Explore {serviceNoun(service)} <Arrow />
        </span>
      </div>
    </article>
  )
}

const reasons: { title: string; text: string }[] = [
  {
    title: 'Competitive rates',
    text: 'Competitive rates from trusted suppliers, with the latest services — and every cost explained before you commit.',
  },
  {
    title: 'Friendly, real people',
    text: 'Speak to our UK team by phone or WhatsApp. No call centres and no scripts — just straightforward, honest help.',
  },
  {
    title: 'One partner for everything',
    text: 'Energy, payments, phones and more, all in one place. Fewer suppliers to chase and far less admin for you.',
  },
]

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="bg-surface py-24 sm:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-(--radius-card)">
            <StockImage image={stock.consultation} aspect={4 / 5} sizes="(min-width: 1024px) 32rem, 100vw" maxWidth={1080} />
          </div>
          <div className="absolute -right-4 -bottom-8 max-w-[17rem] rounded-(--radius-card) bg-navy p-6 text-white shadow-(--shadow-lift) sm:-right-10">
            <p className="font-display text-2xl leading-tight">“Speak to a real person, every time.”</p>
            <p className="mt-3 text-sm text-white/70">Our UK team · {site.hours.short}</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow">Why Blue Skye</p>
          <h2 id="why-heading" className="display-md mt-5">
            Friendly, honest and <em className="text-blue-brand">refreshingly simple</em>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            We keep things clear and personal, so you can spend less time on contracts and more time running your business.
          </p>
          <ol className="mt-12">
            {reasons.map((r, i) => (
              <li key={r.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-surface-2 py-7 last:border-b sm:grid-cols-[5rem_1fr]">
                <span className="font-display text-4xl leading-none text-blue-brand/70 italic" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{r.title}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

const audiences = [
  { title: 'Restaurants', text: 'Indian, Turkish, Italian, Chinese and more', image: stock.restaurants },
  { title: 'Takeaways', text: 'Busy counters, phone orders and deliveries', image: stock.takeaways },
  { title: 'Pizza & kebab shops', text: 'Ovens, grills and late-night hours', image: stock.pizzaKebab },
  { title: 'Supermarkets', text: 'Chillers, tills and convenience stores', image: stock.supermarkets },
  { title: 'All UK businesses', text: 'Offices, salons, workshops and shops', image: stock.allBusinesses },
]

export function WhoWeHelp() {
  return (
    <section aria-labelledby="who-heading" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="who-heading"
          eyebrow="Who we help"
          title={
            <>
              Made for the businesses that <em className="text-blue-brand">keep Britain fed</em>
            </>
          }
          intro="We know hospitality and retail inside out — and we help businesses of every kind across the United Kingdom."
        />
        <ul className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
          {audiences.map((a, i) => (
            <li
              key={a.title}
              className={`reveal group relative overflow-hidden rounded-(--radius-card) bg-navy ${i === audiences.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}
            >
              <div className={i === audiences.length - 1 ? 'aspect-[16/9] lg:aspect-[3/4.4]' : 'aspect-[3/4.4]'}>
                <StockImage
                  image={a.image}
                  aspect={3 / 4.4}
                  sizes="(min-width: 1024px) 16rem, 50vw"
                  maxWidth={768}
                  className="opacity-90 transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-2xl font-normal text-white">{a.title}</h3>
                <p className="mt-1 text-sm leading-snug text-white/80">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const steps = [
  { title: 'Tell us about your business', text: 'Fill in a short form, call us or send a WhatsApp message. A recent bill helps, but isn’t essential.' },
  { title: 'We find the right options', text: 'Our team compares trusted suppliers based on what your business actually needs.' },
  { title: 'We email your quote', text: 'You receive a clear, tailored quote by email. No pressure, no obligation — the choice is yours.' },
]

export function HowItWorks({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <section aria-labelledby="how-heading" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_0%_100%,rgb(31_94_168/0.4),transparent_60%)]" />
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-light">How it works</p>
            <H id="how-heading" className="display-md mt-5 font-display font-normal text-white">
              Your quote in <em className="text-sky-brand">three simple steps</em>
            </H>
          </div>
        </div>
        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="reveal border-t border-white/15 pt-8">
              <span className="font-display text-6xl leading-none text-sky-brand italic" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-white/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-surface py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title={
            <>
              Trusted by business owners <em className="text-blue-brand">across the UK</em>
            </>
          }
        />
        <ul className="mt-16 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i} className="reveal card relative flex flex-col p-8 sm:p-10" data-placeholder={t.placeholder ? 'client-content' : undefined}>
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-6xl leading-[0.6] text-blue-brand/40" aria-hidden="true">
                  “
                </span>
                {t.placeholder && <Placeholder>Sample</Placeholder>}
              </div>
              <blockquote className="mt-6 flex-1 font-display text-2xl leading-snug text-navy">
                <p>{t.quote}</p>
              </blockquote>
              <div className="mt-8 border-t border-line pt-5">
                <p className="font-semibold text-navy">{t.name}</p>
                <p className="text-sm text-muted">{t.business}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CtaBand({
  title = 'Prefer to talk it through?',
  text = 'Book a free phone or video consultation with our team at a time that suits you — Monday to Friday, 9am to 6pm.',
  primary = { to: '/contact/book-an-appointment', label: 'Book a consultation' },
  image = stock.about,
}: {
  title?: string
  text?: string
  primary?: { to: string; label: string }
  image?: StockImageData
}) {
  return (
    <section aria-label={title} className="py-20 sm:py-28">
      <div className="container-page">
        <div className="relative isolate grid overflow-hidden rounded-[1.5rem] bg-navy text-white lg:grid-cols-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_0%_0%,rgb(31_94_168/0.45),transparent_60%)]" />
          <div className="p-8 sm:p-12 lg:col-span-7 lg:p-16">
            <p className="eyebrow-light">Free consultation</p>
            <h2 className="display-md mt-5 text-white">{title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{text}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link to={primary.to} className="btn-light">
                {primary.label} <Arrow />
              </Link>
              <a href={`tel:${site.phone.tel}`} className="btn-outline-light">
                <Icon name="phone" className="size-4" /> {site.phone.display}
              </a>
            </div>
          </div>
          <div className="relative hidden lg:col-span-5 lg:block">
            <StockImage image={image} aspect={4 / 5} sizes="30rem" maxWidth={768} className="absolute inset-0" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy via-navy/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function FaqAccordion({ faqs, headingLevel = 'h3' }: { faqs: Faq[]; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <div className="border-t border-line">
      {faqs.map((f) => (
        <details key={f.question} className="group border-b border-line [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-6">
            <H className="text-lg font-semibold transition-colors group-hover:text-blue-brand">{f.question}</H>
            <span className="relative grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-line transition-colors group-open:bg-navy group-open:ring-navy">
              <span className="absolute h-px w-3.5 bg-navy group-open:bg-white" />
              <span className="absolute h-3.5 w-px bg-navy transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-3xl pb-7 leading-relaxed text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function TeamGrid({ team }: { team: TeamMember[] }) {
  return (
    <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((m) => (
        <li key={m.name} className="reveal">
          <div className="aspect-[4/5] overflow-hidden rounded-(--radius-card) bg-gradient-to-b from-surface to-surface-2">
            {m.photo ? (
              <LocalImage
                picture={m.photo}
                alt={`Portrait of ${m.name}, ${m.role} at Blue Skye International`}
                sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-5 p-6" data-placeholder="client-content">
                <span aria-hidden="true" className="grid size-28 place-items-center rounded-full bg-white font-display text-5xl text-blue-brand ring-1 ring-line">
                  {m.name.replace(/[^A-Z]/g, '').slice(0, 2)}
                </span>
                <Placeholder>Photo to be supplied</Placeholder>
              </div>
            )}
          </div>
          <h3 className="mt-5 font-display text-2xl font-normal">{m.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">{m.role}</p>
        </li>
      ))}
    </ul>
  )
}

export function CheckList({ items, className = '', tone = 'light' }: { items: string[]; className?: string; tone?: 'light' | 'dark' }) {
  return (
    <ul className={`space-y-3.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Icon
            name="check"
            className={`mt-0.5 size-5 shrink-0 ${tone === 'dark' ? 'text-sky-brand' : 'text-blue-brand'}`}
            strokeWidth={2}
          />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Thin outlined icon badge used in lists and cards. */
export function IconBadge({ name, tone = 'light' }: { name: IconKey; tone?: 'light' | 'dark' }) {
  return (
    <span
      className={`grid size-12 shrink-0 place-items-center rounded-full ring-1 ${
        tone === 'dark' ? 'text-sky-brand ring-white/20' : 'bg-white text-blue-brand ring-line'
      }`}
    >
      <Icon name={name} className="size-5" />
    </span>
  )
}
