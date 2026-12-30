/**
 * Short details of every guide and industry page, for menus, cards and cross-links.
 * Kept apart from the full text so other pages don't have to load it.
 */
import type { GuideSlug, IndustrySlug } from './paths'

export type GuideLink = {
  slug: GuideSlug
  /** Short name for menus, cards and breadcrumbs. */
  name: string
  summary: string
  /** Service pages this guide supports: linked both ways. */
  services: string[]
}

export const guideLinks: GuideLink[] = [
  {
    slug: 'vat-on-business-energy',
    name: 'VAT on business energy',
    summary: 'How VAT works on business gas and electricity, including the temporary 0% rate on electricity, with a free checker for your own bill.',
    services: ['business-utilities', 'change-of-tenancy'],
  },
  {
    slug: 'card-machine-fees',
    name: 'Card machine fees',
    summary: 'Every charge on a UK card machine statement in plain English, with a calculator to work out your true monthly cost.',
    services: ['card-machines', 'epos-systems'],
  },
  {
    slug: 'deemed-rates-business-energy',
    name: 'Deemed energy rates',
    summary: 'Why you might be paying default energy prices without knowing it, and the steps to move to an agreed contract.',
    services: ['business-utilities', 'change-of-tenancy'],
  },
  {
    slug: 'pstn-switch-off',
    name: 'PSTN switch-off',
    summary: 'What the landline switch-off means for a small business, what to check on your premises and how to keep your number.',
    services: ['telephone-broadband', 'card-machines'],
  },
  {
    slug: 'opening-a-takeaway-checklist',
    name: 'Opening a takeaway',
    summary: 'The legal steps, utilities and equipment to arrange before opening day, in the order you need them.',
    services: ['change-of-tenancy', 'epos-systems', 'website-design'],
  },
]

export const industryLinks: { slug: IndustrySlug; name: string }[] = [
  { slug: 'restaurants', name: 'Restaurants' },
  { slug: 'takeaways', name: 'Takeaways' },
  { slug: 'convenience-stores', name: 'Convenience stores' },
]

export const guidePath = (slug: GuideSlug) => `/guides/${slug}`
export const industryPath = (slug: IndustrySlug) => `/industries/${slug}`
export const getGuideLink = (slug: GuideSlug) => guideLinks.find((g) => g.slug === slug)!
export const getIndustryLink = (slug: IndustrySlug) => industryLinks.find((i) => i.slug === slug)!
export const guidesForService = (slug: string) => guideLinks.filter((g) => g.services.includes(slug))
