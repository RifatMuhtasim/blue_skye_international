import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getGuideLink, guidePath, industryPath } from '../content/links'
import type { GuideSlug, IndustrySlug } from '../content/paths'
import type { Faq, Service } from '../content/services'
import { serviceNoun, servicePath } from '../content/services'
import { site } from '../content/site'
import { stock, type SiteImage } from '../content/stockImages'
import { testimonials } from '../content/testimonials'
import type { Crumb } from '../lib/schema'
import { Breadcrumbs } from './Breadcrumbs'
import { Icon } from './Icon'
import { StockImage } from './Images'

export const Arrow = ({ className = 'size-4' }: { className?: string }) => <Icon name="arrow" data-arrow className={className} />

/**
 * Section header. Left-aligned (default): a small label, then the title on the left and the intro
 * and an optional link on the right — stacked on small screens. `align="center"` centres it all.
 */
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
      <div className="reveal mx-auto max-w-3xl text-center">
        {eyebrow && <p className={dark ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
        <h2 id={id} className={`display-md reveal-blur ${eyebrow ? 'mt-6' : ''} ${dark ? 'text-white' : ''}`}>
          {title}
        </h2>
        {intro && <p className={`mx-auto mt-5 max-w-2xl text-[1.0625rem] leading-relaxed ${dark ? 'text-white/75' : 'text-ink'}`}>{intro}</p>}
        {action && <div className="mt-6">{action}</div>}
      </div>
    )
  }
  return (
    <div className="reveal">
      {eyebrow && <p className={dark ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
      <div className={`grid gap-6 lg:grid-cols-2 lg:gap-16 ${eyebrow ? 'mt-6' : ''}`}>
        <h2 id={id} className={`display-md reveal-blur ${dark ? 'text-white' : ''}`}>
          {title}
        </h2>
        {(intro || action) && (
          <div className="reveal lg:pt-1.5">
            {intro && <p className={`max-w-xl text-[1.0625rem] leading-relaxed ${dark ? 'text-white/75' : 'text-ink'}`}>{intro}</p>}
            {action && <div className={intro ? 'mt-6' : ''}>{action}</div>}
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Page hero: breadcrumb, title and intro on the left; a framed photo (or any custom `aside`) on the
 * right. Without either it is a compact title block. `footer` adds a full-width row underneath.
 */
export function PageHero({
  title,
  intro,
  crumbs,
  image,
  aside,
  label,
  children,
  footer,
}: {
  title: ReactNode
  intro: ReactNode
  crumbs: Crumb[]
  image?: SiteImage
  /** Custom right-hand column (e.g. a photo with a floating card, or drawn products). Overrides `image`. */
  aside?: ReactNode
  /** Small label above the title. */
  label?: ReactNode
  /** Buttons under the intro. */
  children?: ReactNode
  /** Full-width row at the foot of the hero (key facts, highlights). */
  footer?: ReactNode
}) {
  const right =
    aside ??
    (image && (
      <div className="enter relative overflow-hidden rounded-(--radius-card) ring-1 ring-white/10 [--enter:2]">
        <StockImage image={image} aspect={4 / 3} sizes="(min-width: 1024px) 47rem, 100vw" priority maxWidth={1080} className="enter-zoom" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-navy/40 via-transparent to-transparent" />
      </div>
    ))
  return (
    <section className="relative isolate overflow-clip border-b border-line">
      <div
        aria-hidden="true"
        className="glow-drift absolute inset-0 -z-20 bg-[radial-gradient(60rem_32rem_at_82%_-6%,rgb(0_118_206/0.26),transparent_65%),radial-gradient(90rem_46rem_at_70%_-20%,rgb(11_34_64/0.9),transparent_70%)]"
      />
      <div className={`container-page grid items-center gap-12 pt-14 sm:pt-20 lg:pt-24 ${footer ? 'pb-12' : 'pb-14 sm:pb-20 lg:pb-24'} ${right ? 'lg:grid-cols-12' : ''}`}>
        <div className={right ? 'lg:col-span-6' : 'max-w-3xl'}>
          <Breadcrumbs crumbs={crumbs} tone="dark" className="enter" />
          {label && <p className="eyebrow enter mt-8 [--enter:1]">{label}</p>}
          <h1 className={`display-lg enter [--enter:1] ${label ? 'mt-5' : 'mt-6'}`}>{title}</h1>
          <p className="enter mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-muted [--enter:2]">{intro}</p>
          {children && <div className="enter mt-8 flex flex-wrap gap-3 [--enter:3]">{children}</div>}
        </div>
        {right && <div className="relative lg:col-span-6 lg:pl-6">{right}</div>}
      </div>
      {footer && <div className="container-page enter pb-12 [--enter:4] lg:pb-14">{footer}</div>}
    </section>
  )
}

/** Row of onward links in hairline-divided columns: a short line of copy and a link under it. */
export function NextLinks({ items }: { items: { title: string; to: string; link: string }[] }) {
  return (
    <ul className={`grid gap-10 sm:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-line ${items.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map((item) => (
        <li key={item.to} className="reveal flex flex-col justify-between lg:px-6 lg:first:pl-0 lg:last:pr-0">
          <p className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.015em] text-heading">{item.title}</p>
          <Link to={item.to} className="link-arrow mt-6 self-start text-[0.875rem]">
            {item.link} <Arrow className="size-3.5" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ServiceCard({ service, index, headingLevel = 'h3' }: { service: Service; index?: number; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <article className="reveal-scale group relative flex flex-col">
      <div className="card-glow img-zoom relative aspect-[4/3] overflow-hidden rounded-(--radius-card) bg-card ring-1 ring-line">
        <StockImage
          image={service.image}
          aspect={4 / 3}
          sizes="(min-width: 1280px) 27rem, (min-width: 640px) 50vw, 100vw"
          maxWidth={768}
        />
        <span className="absolute top-4 left-4 grid size-10 place-items-center rounded-full bg-navy-900/75 text-sky-brand ring-1 ring-white/15 backdrop-blur">
          <Icon name={service.icon} className="icon-nudge size-4.5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <H className="text-[1.0625rem] font-semibold">
          <Link to={servicePath(service.slug)} className="after:absolute after:inset-0 after:content-['']">
            {service.shortName}
          </Link>
        </H>
        <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{service.summary}</p>
        <p className="mono-label mt-5 flex items-center justify-between gap-3">
          <span>
            {index !== undefined && `${String(index + 1).padStart(2, '0')} · `}
            {serviceNoun(service)}
          </span>
          <Arrow className="size-4 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-heading" />
        </p>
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
    text: 'Reach our team by phone or WhatsApp. Supported by our dedicated call centre in Bangladesh, we provide clear, honest and professional assistance.',
  },
  {
    title: 'One partner for everything',
    text: 'Energy, payments, phones and more, all in one place. Fewer suppliers to chase and far less admin for you.',
  },
]

/** Photo with a floating quote on the left; the three reasons to choose Blue Skye on the right. */
export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="border-t border-line py-24 sm:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="reveal-left relative lg:col-span-5">
          <div className="reveal-wipe img-zoom overflow-hidden rounded-(--radius-card) ring-1 ring-line">
            <StockImage image={stock.consultation} aspect={4 / 5} sizes="(min-width: 1024px) 35rem, 100vw" maxWidth={1080} />
          </div>
          <div className="reveal-scale absolute right-3 -bottom-8 max-w-[16rem] rounded-(--radius-card) bg-navy p-5 text-white shadow-(--shadow-lift) ring-1 ring-white/10 sm:-right-6 lg:-right-10">
            <p className="text-[1.125rem] leading-snug font-semibold tracking-[-0.02em]">“Speak to a real person, every time.”</p>
            <p className="mono-label mt-3 text-white/60">Our UK team · {site.hours.short}</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow reveal">Why Blue Skye</p>
          <h2 id="why-heading" className="display-md reveal-blur mt-6">
            Friendly, honest and <em>refreshingly simple</em>
          </h2>
          <p className="reveal mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink">
            We keep things clear and personal, so you can spend less time on contracts and more time running your business.
          </p>
          <ol className="mt-10 border-t border-line">
            {reasons.map((r, i) => (
              <li key={r.title} className="reveal-right grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line py-6 sm:grid-cols-[4.5rem_1fr]">
                <span className="mono-label pt-1" aria-hidden="true">
                  0.{i + 1}
                </span>
                <div>
                  <h3 className="text-[1.0625rem] font-semibold">{r.title}</h3>
                  <p className="mt-1.5 max-w-lg text-[0.9375rem] leading-relaxed text-muted">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

const audiences: { title: string; text: string; image: SiteImage; industry?: IndustrySlug }[] = [
  { title: 'Restaurants', text: 'Energy, card machines and EPOS for Indian, Turkish, Italian, Chinese and more', image: stock.restaurants, industry: 'restaurants' },
  { title: 'Takeaways', text: 'Phone lines, tills and card machines for collections and deliveries', image: stock.takeaways, industry: 'takeaways' },
  { title: 'Pizza & kebab shops', text: 'Gas and electricity contracts for ovens, grills and late-night hours', image: stock.pizzaKebab, industry: 'takeaways' },
  { title: 'Supermarkets', text: 'Electricity, EPOS and card payments for convenience stores too', image: stock.supermarkets, industry: 'convenience-stores' },
  { title: 'All UK businesses', text: 'Utilities and broadband for offices, salons, workshops and shops', image: stock.allBusinesses },
]

export function WhoWeHelp() {
  return (
    <section aria-labelledby="who-heading" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="who-heading"
          eyebrow="Who we help"
          title={
            <>
              Made for the businesses that <em>keep Britain fed</em>
            </>
          }
          intro="We know hospitality and retail inside out — and we help businesses of every kind across the United Kingdom."
        />
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-5">
          {audiences.map((a, i) => {
            const last = i === audiences.length - 1
            return (
              <li key={a.title} className={`reveal-scale group relative ${last ? 'col-span-2 lg:col-span-1' : ''}`}>
                <div className={`card-glow img-zoom relative overflow-hidden rounded-(--radius-card) bg-card ring-1 ring-line ${last ? 'aspect-[16/9] lg:aspect-[3/4.4]' : 'aspect-[3/4.4]'}`}>
                  <StockImage
                    image={a.image}
                    aspect={3 / 4.4}
                    sizes="(min-width: 1024px) 16rem, 50vw"
                    maxWidth={768}
                  />
                </div>
                <h3 className="mt-4 text-[0.9375rem] font-semibold">
                  {a.industry ? (
                    <Link to={industryPath(a.industry)} className="transition-colors group-hover:text-blue-brand after:absolute after:inset-0 after:content-['']">
                      {a.title}
                    </Link>
                  ) : (
                    a.title
                  )}
                </h3>
                <p className="mt-1 text-[0.875rem] leading-snug text-muted">{a.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Guide cards in hairline-divided cells: name, summary and a link that covers the cell. */
export function GuideCards({ slugs, headingLevel = 'h3' }: { slugs: readonly GuideSlug[]; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <ul className="grid gap-px overflow-clip rounded-(--radius-panel) bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-6">
      {slugs.map((slug, i) => {
        const g = getGuideLink(slug)
        // Three to a row; a final pair shares the last row on large screens.
        const wide = slugs.length % 3 === 2 && i >= slugs.length - 2
        return (
          <li key={slug} className={`reveal-scale group relative flex flex-col bg-page p-6 sm:p-8 ${wide ? 'lg:col-span-3' : 'lg:col-span-2'} ${slugs.length % 2 && i === slugs.length - 1 ? 'sm:max-lg:col-span-2' : ''}`}>
            <span className="grid size-10 place-items-center rounded-xl bg-surface text-blue-brand ring-1 ring-line">
              <Icon name="file" className="icon-nudge size-4.5" />
            </span>
            <H className="mt-6 text-[1.0625rem] font-semibold">
              <Link to={guidePath(slug)} className="after:absolute after:inset-0 after:content-['']">
                {g.name}
              </Link>
            </H>
            <p className="mt-2 max-w-lg flex-1 text-[0.9375rem] leading-relaxed text-muted">{g.summary}</p>
            <Arrow className="mt-5 size-4 text-muted transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-heading" />
          </li>
        )
      })}
    </ul>
  )
}

/** Process steps on a horizontal timeline (stacked on small screens). */
export function StepTimeline({ steps, headingLevel = 'h3' }: { steps: { title: string; text: string }[]; headingLevel?: 'h3' | 'h4' }) {
  const H = headingLevel
  return (
    <ol
      className={`relative mt-14 grid gap-10 [--step-top:5px] before:absolute before:inset-x-0 before:top-[5px] before:hidden before:h-px before:bg-line before:content-[''] md:gap-8 md:before:block ${
        steps.length > 3 ? 'md:grid-cols-4' : 'md:grid-cols-3'
      }`}
    >
      {steps.map((s, i) => (
        <li key={s.title} className="reveal step-line max-md:before:hidden">
          <span aria-hidden="true" className={`step-dot relative block size-[11px] rounded-full ring-4 ring-page ${i === 0 ? 'bg-sky-brand' : 'bg-line-strong'}`} />
          <p className="mono-label mt-6">Step {String(i + 1).padStart(2, '0')}</p>
          <H className="mt-2 text-[1.0625rem] font-semibold">{s.title}</H>
          <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

const steps = [
  { title: 'Tell us about your business', text: 'Fill in a short form, call us or send a WhatsApp message. A recent bill helps, but isn’t essential.' },
  { title: 'We find the right options', text: 'Our team compares trusted suppliers based on what your business actually needs.' },
  { title: 'We email your quote', text: 'You receive a clear, tailored quote by email. No pressure, no obligation — the choice is yours.' },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="how-heading"
          eyebrow="How it works"
          title={
            <>
              Your quote in <em>three simple steps</em>
            </>
          }
          intro="Tell us what you need. We do the comparing and the paperwork, and explain every option in plain English."
        />
        <StepTimeline steps={steps} />
      </div>
    </section>
  )
}

/* Quote cards alternate between three fills, like printed cards laid on the page. */
const quoteCards = [
  { card: 'bg-heading text-navy-900', meta: 'text-navy-900/70' },
  { card: 'bg-sky-brand text-navy-900', meta: 'text-navy-900/80' },
  { card: 'card-glow bg-card text-heading ring-1 ring-line', meta: 'text-muted' },
]

export function Testimonials() {
  // Hidden until the client supplies real, verifiable quotes: sample cards must never look like reviews.
  const quotes = testimonials.filter((t) => !t.placeholder)
  if (!quotes.length) return null
  return (
    <section aria-labelledby="testimonials-heading" className="border-t border-line py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title={
            <>
              Trusted by business owners <em>across the UK</em>
            </>
          }
        />
        <ul className="mt-14 grid gap-3 md:grid-cols-3">
          {quotes.map((t, i) => {
            const style = quoteCards[i % quoteCards.length]
            return (
              <li
                key={i}
                className={`reveal-scale lift flex min-h-[19rem] flex-col justify-between rounded-(--radius-card) p-7 sm:p-8 ${style.card}`}
              >
                <blockquote className="text-[1.3125rem] leading-snug font-medium tracking-[-0.02em]">
                  <p>“{t.quote}”</p>
                </blockquote>
                <div className="mt-10 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[0.875rem] font-semibold">{t.name}</p>
                    <p className={`text-[0.8125rem] ${style.meta}`}>{t.business}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** Call-to-action panel: copy and buttons on the left, a photo on the right (large screens). */
export function CtaBand({
  title = 'Prefer to talk it through?',
  text = 'Book a free phone or video consultation with our team at a time that suits you — Monday to Friday, 9am to 6pm.',
  primary = { to: '/contact/book-an-appointment', label: 'Book a consultation' },
  image = stock.call,
}: {
  title?: string
  text?: string
  primary?: { to: string; label: string }
  image?: SiteImage
}) {
  return (
    <section aria-label={title} className="py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal-scale relative isolate grid overflow-clip rounded-(--radius-panel) bg-navy text-white ring-1 ring-white/10 lg:grid-cols-12">
          <div aria-hidden="true" className="glow-drift absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_0%_0%,rgb(0_118_206/0.45),transparent_60%)]" />
          <div className="p-8 sm:p-12 lg:col-span-7 lg:p-16">
            <p className="eyebrow-light reveal">Free consultation</p>
            <h2 className="display-md reveal-blur mt-6 text-white">{title}</h2>
            <p className="reveal mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-white/75">{text}</p>
            <div className="reveal mt-9 flex flex-wrap gap-3">
              <Link to={primary.to} className="btn-light">
                {primary.label} <Arrow />
              </Link>
              <a href={`tel:${site.phone.tel}`} className="btn-outline-light">
                <Icon name="phone" className="size-4" /> {site.phone.display}
              </a>
            </div>
          </div>
          <div className="relative hidden lg:col-span-5 lg:block">
            <StockImage image={image} aspect={4 / 5} sizes="37rem" maxWidth={768} className="absolute inset-0" />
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
        <details key={f.question} className="reveal group border-b border-line [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5">
            <H className="text-[1rem] font-medium transition-colors group-hover:text-blue-brand">{f.question}</H>
            <span aria-hidden="true" className="relative grid size-6 shrink-0 place-items-center text-muted transition-colors group-hover:text-heading group-open:text-sky-brand">
              <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
              <span className="absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-[0.9375rem] leading-relaxed text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function CheckList({ items, className = '', tone = 'light' }: { items: string[]; className?: string; tone?: 'light' | 'dark' }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="reveal flex items-start gap-3 text-[0.9375rem]">
          <Icon name="check" className={`mt-0.5 size-4.5 shrink-0 ${tone === 'dark' ? 'text-sky-brand' : 'text-blue-brand'}`} strokeWidth={2} />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}
